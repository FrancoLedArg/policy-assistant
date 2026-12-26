from fastapi import FastAPI
from pydantic import BaseModel

from app import answers

app = FastAPI(title="NovaMart policy assistant")
app.include_router(answers.router)


class Health(BaseModel):
    status: str


@app.get("/health")
async def read_health() -> Health:
    return Health(status="ok")
