from fastapi import APIRouter

from app.schemas.health import Health

router = APIRouter(tags=["health"])


@router.get("/health")
async def read_health() -> Health:
    return Health(status="ok")
