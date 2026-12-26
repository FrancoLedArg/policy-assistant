import json
from contextlib import contextmanager

import pytest
from fastapi.testclient import TestClient
from langchain_core.embeddings import DeterministicFakeEmbedding
from langchain_core.language_models import GenericFakeChatModel
from langchain_core.vectorstores import InMemoryVectorStore

from app.clients.gemini import get_chat_model
from app.clients.policy_index import get_policy_index, to_document
from app.main import app
from app.services.policies import Section

SECTION = Section("RET-001", "Devoluciones", "Cambios", "Se puede en cualquier tienda.")


@contextmanager
def client_whose_model_says(answer: str):
    index = InMemoryVectorStore(DeterministicFakeEmbedding(size=8))
    index.add_documents([to_document(SECTION)])
    app.dependency_overrides = {
        get_policy_index: lambda: index,
        get_chat_model: lambda: GenericFakeChatModel(messages=iter([answer])),
    }
    try:
        with TestClient(app) as client:
            yield client
    finally:
        app.dependency_overrides = {}


def ask(client: TestClient, question: str = "¿Puede cambiarlo?"):
    response = client.post("/answers", json={"question": question})
    events = [
        dict(line.split(": ", 1) for line in block.splitlines())
        for block in response.text.strip().split("\n\n")
    ]
    return response, events


def test_answer_is_streamed_in_pieces_and_then_marked_as_done():
    answer = "Sí, en cualquier tienda [RET-001 § Cambios]."
    with client_whose_model_says(answer) as client:
        response, events = ask(client)

    assert response.status_code == 200
    assert response.headers["content-type"].startswith("text/event-stream")
    *deltas, last = events
    assert last["event"] == "done"
    assert len(deltas) > 1
    assert {event["event"] for event in deltas} == {"delta"}
    assert "".join(json.loads(event["data"])["text"] for event in deltas) == answer


def test_answer_with_a_made_up_citation_ends_as_rejected():
    with client_whose_model_says("Sí [RET-001 § Inventada].") as client:
        _, events = ask(client)

    assert events[-1]["event"] == "rejected"
    assert "done" not in {event["event"] for event in events}


def test_answer_stream_forbids_proxies_from_transforming_it():
    with client_whose_model_says("No tengo esa información.") as client:
        response, _ = ask(client)

    assert "no-transform" in response.headers["cache-control"]


@pytest.mark.parametrize("question", ["", "   ", "a" * 501])
def test_invalid_question_is_rejected(question):
    with client_whose_model_says("No tengo esa información.") as client:
        response = client.post("/answers", json={"question": question})

    assert response.status_code == 422
