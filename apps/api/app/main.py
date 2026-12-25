from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="NovaMart policy assistant")


class Health(BaseModel):
    status: str


@app.get("/health")
async def read_health() -> Health:
    return Health(status="ok")
