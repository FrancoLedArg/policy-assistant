"""The RAG index: one row per policy section, stored in Neon with pgvector."""

import asyncio
from collections.abc import AsyncIterator, Iterable
from contextlib import asynccontextmanager
from typing import Annotated

from fastapi import Depends
from langchain_core.documents import Document
from langchain_core.vectorstores import VectorStore
from langchain_postgres import Column, PGEngine, PGVectorStore
from sqlalchemy import make_url

from app.clients.gemini import TIMEOUT_SECONDS, VECTOR_SIZE, get_embeddings
from app.config import get_settings
from app.services.policies import Policy, Section

TABLE = "policy_sections"
ID_COLUMN = "citation"
METADATA_COLUMNS = ["doc_id", "policy_title", "heading"]


def to_document(section: Section) -> Document:
    return Document(
        id=section.citation,
        page_content=f"{section.policy_title}\n{section.heading}\n{section.text}",
        metadata={
            "doc_id": section.doc_id,
            "policy_title": section.policy_title,
            "heading": section.heading,
        },
    )


@asynccontextmanager
async def _connect(*, pooled: bool) -> AsyncIterator[PGEngine]:
    url = make_url(get_settings().database_url.get_secret_value())
    # Neon asks for the direct host, without `-pooler`, to change the schema.
    host = url.host if pooled else url.host.replace("-pooler", "")
    engine = PGEngine.from_connection_string(
        url.set(drivername="postgresql+psycopg", host=host),
        pool_pre_ping=True,  # Neon drops idle connections when it scales to zero.
    )
    try:
        yield engine
    finally:
        await engine.close()


async def _open_table(engine: PGEngine) -> PGVectorStore:
    # The default metric is cosine distance, so vectors don't need normalizing.
    return await PGVectorStore.create(
        engine,
        table_name=TABLE,
        embedding_service=get_embeddings(),
        id_column=ID_COLUMN,
        metadata_columns=METADATA_COLUMNS,
    )


@asynccontextmanager
async def get_policy_index() -> AsyncIterator[VectorStore]:
    async with _connect(pooled=True) as engine:
        yield await _open_table(engine)


PolicyIndexDep = Annotated[VectorStore, Depends(get_policy_index, scope="lifespan")]


async def rebuild_index(policies: Iterable[Policy]) -> int:
    """Replace the whole index with these policies and return the section count."""
    documents = [to_document(s) for policy in policies for s in policy.sections]
    texts = [document.page_content for document in documents]
    # Embed first: if Gemini fails, the current index stays in place.
    async with asyncio.timeout(TIMEOUT_SECONDS):
        embeddings = await get_embeddings().aembed_documents(texts)
    async with _connect(pooled=False) as engine:
        await engine.ainit_vectorstore_table(
            table_name=TABLE,
            vector_size=VECTOR_SIZE,
            id_column=Column(ID_COLUMN, "TEXT", nullable=False),
            metadata_columns=[
                Column(name, "TEXT", nullable=False) for name in METADATA_COLUMNS
            ],
            store_metadata=False,
            overwrite_existing=True,
        )
        index = await _open_table(engine)
        await index.aadd_embeddings(
            texts,
            embeddings,
            metadatas=[document.metadata for document in documents],
            ids=[document.id for document in documents],
        )
    return len(documents)
