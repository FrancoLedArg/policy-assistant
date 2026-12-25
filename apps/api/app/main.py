from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Asistente de políticas de NovaMart")


class Estado(BaseModel):
    estado: str


@app.get("/estado")
async def leer_estado() -> Estado:
    return Estado(estado="ok")
