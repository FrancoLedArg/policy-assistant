from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_la_api_responde():
    response = client.get("/estado")

    assert response.status_code == 200
    assert response.json() == {"estado": "ok"}
