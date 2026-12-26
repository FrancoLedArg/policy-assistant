import logging
from collections.abc import AsyncIterable
from typing import Annotated

from fastapi import APIRouter, Depends, Response
from fastapi.sse import EventSourceResponse, ServerSentEvent
from pydantic import BaseModel, StringConstraints

from app.policy_index import PolicyIndexDep
from app.rag import ChatModelDep, UnverifiedAnswerError, generate_answer

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/answers", tags=["answers"])


class QuestionRequest(BaseModel):
    question: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=500)
    ]


class AnswerDelta(BaseModel):
    text: str


async def forbid_transform(response: Response) -> None:
    """Keep proxies from compressing the stream.

    Next.js gzips proxied responses, which holds every event back until the end.
    This is a dependency because FastAPI sends the headers before the endpoint runs.
    """
    response.headers["Cache-Control"] = "no-transform"


@router.post(
    "",
    response_class=EventSourceResponse,
    dependencies=[Depends(forbid_transform)],
)
async def stream_answer(
    request: QuestionRequest, index: PolicyIndexDep, model: ChatModelDep
) -> AsyncIterable[ServerSentEvent]:
    try:
        async for text in generate_answer(request.question, index, model):
            yield ServerSentEvent(data=AnswerDelta(text=text), event="delta")
    except UnverifiedAnswerError as error:
        logger.warning("Rejected answer: %s", error)
        yield ServerSentEvent(raw_data="[REJECTED]", event="rejected")
    else:
        yield ServerSentEvent(raw_data="[DONE]", event="done")
