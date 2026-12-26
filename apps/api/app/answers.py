import asyncio
from collections.abc import AsyncIterable
from typing import Annotated

from fastapi import APIRouter, Depends, Response
from fastapi.sse import EventSourceResponse, ServerSentEvent
from pydantic import BaseModel, StringConstraints

router = APIRouter(prefix="/answers", tags=["answers"])

PLACEHOLDER_ANSWER = (
    "Esta es una respuesta fija de prueba. "
    "Todavía no consulta las políticas de NovaMart."
)


class QuestionRequest(BaseModel):
    question: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=500)
    ]


class AnswerDelta(BaseModel):
    text: str


async def generate_answer(question: str) -> AsyncIterable[str]:
    """Yield the answer in pieces. The RAG will replace this placeholder."""
    for word in PLACEHOLDER_ANSWER.split(" "):
        yield f"{word} "
        await asyncio.sleep(0.1)


async def forbid_transform(response: Response) -> None:
    """Keep proxies from compressing the stream.

    Next.js gzips proxied responses, which holds every event back until the end.
    This is a dependency because FastAPI sends the headers before the endpoint runs.
    """
    response.headers["Cache-Control"] = "no-transform"


@router.post(
    "",
    response_class=EventSourceResponse,
    dependencies=[Depends(forbid_transform)],
)
async def stream_answer(request: QuestionRequest) -> AsyncIterable[ServerSentEvent]:
    async for text in generate_answer(request.question):
        yield ServerSentEvent(data=AnswerDelta(text=text), event="delta")
    yield ServerSentEvent(raw_data="[DONE]", event="done")
