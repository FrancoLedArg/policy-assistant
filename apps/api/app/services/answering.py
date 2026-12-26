"""Answer a question with the policies: find, build the prompt, generate, check."""

import asyncio
from collections.abc import AsyncIterator

from langchain_core.documents import Document
from langchain_core.language_models import BaseChatModel
from langchain_core.messages import BaseMessage
from langchain_core.vectorstores import VectorStore

from app.clients.gemini import TIMEOUT_SECONDS
from app.services.citations import check_answer
from app.services.prompt import build_messages

SECTIONS_PER_QUESTION = 4


class EmptyIndexError(Exception):
    """There are no policies to search, so no answer would mean anything."""


async def find_sections(index: VectorStore, question: str) -> list[Document]:
    # The embeddings client ignores its own timeout option, so the limit goes here.
    async with asyncio.timeout(TIMEOUT_SECONDS):
        sections = await index.asimilarity_search(question, k=SECTIONS_PER_QUESTION)
    if not sections:
        raise EmptyIndexError("Run `pnpm --filter api seed` to load the policies")
    return sections


async def stream_text(
    model: BaseChatModel, messages: list[BaseMessage]
) -> AsyncIterator[str]:
    async for chunk in model.astream(messages):
        if chunk.text:
            yield chunk.text


async def generate_answer(
    question: str, index: VectorStore, model: BaseChatModel
) -> AsyncIterator[str]:
    """Yield the answer in pieces, then raise UnverifiedAnswerError if it fails."""
    sections = await find_sections(index, question)
    pieces = []
    async for text in stream_text(model, build_messages(question, sections)):
        pieces.append(text)
        yield text
    check_answer("".join(pieces), [section.id for section in sections])
