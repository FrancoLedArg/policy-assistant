import re
from collections.abc import Collection

NO_INFORMATION = "No tengo esa información."


class UnverifiedAnswerError(Exception):
    """The finished answer can't be backed by the sections the model received."""


def check_answer(answer: str, received_citations: Collection[str]) -> None:
    """Every citation must be one the model received; no information cites nothing."""
    if answer.strip() == NO_INFORMATION:
        return
    citations = re.findall(r"\[[^\]]*\]", answer)
    if NO_INFORMATION in answer or not citations:
        raise UnverifiedAnswerError("The answer has no valid source")
    if answer.count("§") != len(citations):
        raise UnverifiedAnswerError("The answer cites something outside brackets")
    if unknown := set(citations) - set(received_citations):
        raise UnverifiedAnswerError(f"The model never received {sorted(unknown)}")
