from typing import Annotated

from fastapi import Depends
from langchain_core.language_models import BaseChatModel
from langchain_google_genai import (
    ChatGoogleGenerativeAI,
    GoogleGenerativeAIEmbeddings,
)

from app.config import get_settings

CHAT_MODEL = "gemini-3.1-flash-lite"
EMBEDDING_MODEL = "gemini-embedding-001"
VECTOR_SIZE = 768
TIMEOUT_SECONDS = 20


def get_chat_model() -> BaseChatModel:
    return ChatGoogleGenerativeAI(
        model=CHAT_MODEL,
        api_key=get_settings().gemini_api_key,
        timeout=TIMEOUT_SECONDS,
        max_retries=2,
    )


ChatModelDep = Annotated[BaseChatModel, Depends(get_chat_model, scope="lifespan")]


def get_embeddings() -> GoogleGenerativeAIEmbeddings:
    return GoogleGenerativeAIEmbeddings(
        model=EMBEDDING_MODEL,
        api_key=get_settings().gemini_api_key,
        output_dimensionality=VECTOR_SIZE,
    )
