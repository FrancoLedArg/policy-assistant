import json

import pytest
from fastapi.testclient import TestClient

from app import answers
from app.main import app

client = TestClient(app)


def test_answer_is_streamed_in_pieces_and_then_marked_as_done(monkeypatch):
    async def fake_answer(question: str):
        yield "Sí, "
        yield "puede."

    monkeypatch.setattr(answers, "generate_answer", fake_answer)

    response = client.post("/answers", json={"question": "¿Puede devolverlo?"})

    assert response.status_code == 200
    assert response.headers["content-type"].startswith("text/event-stream")
    events = [
        dict(line.split(": ", 1) for line in block.splitlines())
        for block in response.text.strip().split("\n\n")
    ]
    assert [event["event"] for event in events] == ["delta", "delta", "done"]
    assert [json.loads(event["data"])["text"] for event in events[:-1]] == [
        "Sí, ",
        "puede.",
    ]


def test_answer_stream_forbids_proxies_from_transforming_it():
    response = client.post("/answers", json={"question": "¿Puede devolverlo?"})

    assert "no-transform" in response.headers["cache-control"]


@pytest.mark.parametrize("question", ["", "   ", "a" * 501])
def test_invalid_question_is_rejected(question):
    response = client.post("/answers", json={"question": question})

    assert response.status_code == 422
