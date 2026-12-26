import pytest

from app.scripts.evaluation import Case, load_cases, passes

ANSWERABLE = Case(
    id="responde-03",
    pregunta="¿Qué descuento tiene?",
    no_sabe=False,
    doc_esperado="EMP-001",
    debe_decir=r"\b5 ?%",
)
UNANSWERABLE = Case(id="no-sabe-01", pregunta="¿Cuántas vacaciones?", no_sabe=True)


@pytest.mark.parametrize(
    ("case", "answer", "expected"),
    [
        (ANSWERABLE, "Un 5% [EMP-001 § Cuánto].", True),
        (ANSWERABLE, "Un 5% [PRC-001 § Ajustes] [EMP-001 § Cuánto].", True),
        (ANSWERABLE, "Un 5% [PRC-001 § Ajustes].", False),
        (ANSWERABLE, "Un 15% [EMP-001 § Cuánto].", False),
        (ANSWERABLE, "No tengo esa información.", False),
        (UNANSWERABLE, "No tengo esa información.", True),
        (UNANSWERABLE, "Tiene 14 días [EMP-001 § Cuánto].", False),
    ],
)
def test_case_passes_only_under_the_course_rules(case, answer, expected):
    assert passes(case, answer) is expected


def test_required_text_ignores_case():
    case = ANSWERABLE.model_copy(update={"debe_decir": "estados unidos"})

    assert passes(case, "Solo en Estados Unidos [EMP-001 § Cuánto].")


def test_course_evaluation_has_nineteen_cases():
    cases = load_cases()

    assert len(cases) == 19
    assert sum(case.no_sabe for case in cases) == 3
