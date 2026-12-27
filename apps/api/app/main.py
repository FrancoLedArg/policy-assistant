from fastapi import FastAPI

from app.routers import answers, health, policies

app = FastAPI(title="NovaMart policy assistant")
app.include_router(answers.router)
app.include_router(health.router)
app.include_router(policies.router)
