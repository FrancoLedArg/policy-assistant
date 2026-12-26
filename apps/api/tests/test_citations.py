import pytest

from app.services.citations import UnverifiedAnswerError, check_answer

RECEIVED = ["[RET-001 § Cambios]", "[RET-001 § Requisitos]"]


@pytest.mark.parametrize(
    "answer",
    [
        "Sí, en cualquier tienda [RET-001 § Cambios].",
        "Con el ticket [RET-001 § Requisitos] y a tiempo [RET-001 § Cambios].\n",
        "No tengo esa información.",
    ],
)
def test_verifiable_answer_is_accepted(answer):
    check_answer(answer, RECEIVED)


@pytest.mark.parametrize(
    "answer",
    [
        "",
        "Sí, puede.",
        "Sí [RET-001 § Sección inventada].",
        "Sí [RET-001 § Cambios] y también [WAR-001 § Cobertura].",
        "Sí [RET-001].",
        "Sí [RET-001 § Cambios] (WAR-001 § Inventada).",
        "Sí [RET-001 § Cambios] [WAR-001 § Inventada",
        "No tengo esa información. [RET-001 § Cambios]",
        "No tengo esa información",
    ],
    ids=[
        "empty",
        "no citation",
        "made-up section",
        "one citation the model never received",
        "citation without section",
        "second citation without brackets",
        "second citation left open",
        "no information with a citation",
        "no information, not the exact sentence",
    ],
)
def test_unverifiable_answer_is_rejected(answer):
    with pytest.raises(UnverifiedAnswerError):
        check_answer(answer, RECEIVED)
