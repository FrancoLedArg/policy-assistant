import asyncio

import pytest
from langchain_core.embeddings import DeterministicFakeEmbedding
from langchain_core.vectorstores import InMemoryVectorStore

from app.services import answering


class HangingIndex(InMemoryVectorStore):
    async def asimilarity_search(self, *args, **kwargs):
        await asyncio.sleep(5)


def test_search_that_never_answers_is_abandoned(monkeypatch):
    monkeypatch.setattr(answering, "TIMEOUT_SECONDS", 0.01)
    index = HangingIndex(DeterministicFakeEmbedding(size=8))

    with pytest.raises(TimeoutError):
        asyncio.run(answering.find_sections(index, "¿Puede cambiarlo?"))
