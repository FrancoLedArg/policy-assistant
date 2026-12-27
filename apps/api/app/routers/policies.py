from fastapi import APIRouter

from app.schemas.policies import PolicyRead
from app.services.policies import Policy, read_policies

router = APIRouter(prefix="/policies", tags=["policies"])


# A regular `def`: reading the files blocks, so FastAPI runs it in a thread.
@router.get("", response_model=list[PolicyRead])
def list_policies() -> list[Policy]:
    return read_policies()
