from fastapi import FastAPI

from app.routers import answers, health

app = FastAPI(title="NovaMart policy assistant")
app.include_router(answers.router)
app.include_router(health.router)
