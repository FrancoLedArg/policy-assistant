import asyncio

import pytest
from langchain_core.embeddings import DeterministicFakeEmbedding
from langchain_core.vectorstores import InMemoryVectorStore

from app import rag
from app.rag import UnverifiedAnswerError, check_answer

RECEIVED = ["[RET-001 § Cambios]", "[RET-001 § Requisitos]"]


@pytest.mark.parametrize(
    "answer",
    [
        "Sí, en cualquier tienda [RET-001 § Cambios].",
        "Con el ticket [RET-001 § Requisitos] y a tiempo [RET-001 § Cambios].\n",
        "No tengo esa información.",
    ],
)
def test_verifiable_answer_is_accepted(answer):
    check_answer(answer, RECEIVED)


@pytest.mark.parametrize(
    "answer",
    [
        "",
        "Sí, puede.",
        "Sí [RET-001 § Sección inventada].",
        "Sí [RET-001 § Cambios] y también [WAR-001 § Cobertura].",
        "Sí [RET-001].",
        "No tengo esa información. [RET-001 § Cambios]",
        "No tengo esa información",
    ],
    ids=[
        "empty",
        "no citation",
        "made-up section",
        "one citation the model never received",
        "citation without section",
        "no information with a citation",
        "no information, not the exact sentence",
    ],
)
def test_unverifiable_answer_is_rejected(answer):
    with pytest.raises(UnverifiedAnswerError):
        check_answer(answer, RECEIVED)


class HangingIndex(InMemoryVectorStore):
    async def asimilarity_search(self, *args, **kwargs):
        await asyncio.sleep(5)


def test_search_that_never_answers_is_abandoned(monkeypatch):
    monkeypatch.setattr(rag, "TIMEOUT_SECONDS", 0.01)
    index = HangingIndex(DeterministicFakeEmbedding(size=8))

    with pytest.raises(TimeoutError):
        asyncio.run(rag.find_sections(index, "¿Puede cambiarlo?"))
