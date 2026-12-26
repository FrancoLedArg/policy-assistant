"""Run the course's 19 questions through the same function the web uses.

Usage: python -m app.scripts.evaluation
"""

import asyncio
import re
from pathlib import Path

import httpx2
import yaml
from langchain_core.exceptions import ModelError
from langchain_google_genai.embeddings import GoogleGenerativeAIError
from pydantic import BaseModel

from app.clients.gemini import get_chat_model
from app.clients.policy_index import get_policy_index
from app.services.answering import generate_answer
from app.services.citations import NO_INFORMATION, UnverifiedAnswerError

CASES_FILE = Path(__file__).parents[4] / "evaluacion" / "preguntas.yaml"
# The free Gemini plan limits requests per minute.
SECONDS_BETWEEN_QUESTIONS = 4
# Gemini gave no answer. The case fails, but the evaluation goes on.
REQUEST_ERRORS = (TimeoutError, httpx2.HTTPError, GoogleGenerativeAIError, ModelError)


class Case(BaseModel):
    """One question, with the field names of the course's file."""

    id: str
    pregunta: str
    no_sabe: bool
    doc_esperado: str | None = None
    debe_decir: str | None = None


def load_cases() -> list[Case]:
    return [Case(**case) for case in yaml.safe_load(CASES_FILE.read_text())]


def passes(case: Case, answer: str) -> bool:
    if case.no_sabe:
        return answer.strip() == NO_INFORMATION
    if f"[{case.doc_esperado} § " not in answer:
        return False
    return case.debe_decir is None or bool(
        re.search(case.debe_decir, answer, flags=re.IGNORECASE)
    )


async def main() -> None:
    cases = load_cases()
    model = get_chat_model()
    passed = 0
    async with get_policy_index() as index:
        for number, case in enumerate(cases):
            if number:
                await asyncio.sleep(SECONDS_BETWEEN_QUESTIONS)
            answer, problem = "", None
            try:
                async for text in generate_answer(case.pregunta, index, model):
                    answer += text
            except UnverifiedAnswerError as error:
                problem = f"Rechazada por la revisión: {error}"
            except REQUEST_ERRORS as error:
                problem = f"Sin respuesta: {type(error).__name__}"

            ok = problem is None and passes(case, answer)
            passed += ok
            print(f"\n{'PASA ' if ok else 'FALLA'} {case.id}: {case.pregunta}")
            print(f"  {answer.strip()}")
            if problem:
                print(f"  {problem}")
    print(f"\nResultado: {passed} de {len(cases)}")


if __name__ == "__main__":
    asyncio.run(main())
