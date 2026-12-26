import logging
from collections.abc import AsyncIterable

from fastapi import APIRouter, Depends, Response
from fastapi.sse import EventSourceResponse, ServerSentEvent

from app.clients.gemini import ChatModelDep
from app.clients.policy_index import PolicyIndexDep
from app.schemas.answers import AnswerDelta, QuestionRequest
from app.services.answering import generate_answer
from app.services.citations import UnverifiedAnswerError

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/answers", tags=["answers"])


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
