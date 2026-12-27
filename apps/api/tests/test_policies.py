from datetime import date

import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.services.policies import InvalidPolicyError, parse_policy, read_policies

POLICY = """---
doc_id: ESC-001
title: Matriz de escalamiento
version: 2.10
effective_date: 2026-07-15
owner: Operaciones de Tiendas
---

# Matriz de escalamiento

Escalá cuando ninguna política cubre la pregunta.

## Cómo escalar
Abrí un ticket.

## Tiempos
- En el día.
"""


def test_policy_is_split_into_citable_sections():
    policy = parse_policy(POLICY)

    assert (policy.doc_id, policy.title) == ("ESC-001", "Matriz de escalamiento")
    assert [section.citation for section in policy.sections] == [
        "[ESC-001 § Cómo escalar]",
        "[ESC-001 § Tiempos]",
    ]
    assert policy.sections[1].text == "- En el día."


def test_front_matter_describes_the_policy():
    policy = parse_policy(POLICY)

    assert policy.version == "2.10"
    assert policy.effective_date == date(2026, 7, 15)
    assert policy.owner == "Operaciones de Tiendas"


def test_text_before_the_first_heading_belongs_to_the_first_section():
    first, _ = parse_policy(POLICY).sections

    assert first.text == (
        "Escalá cuando ninguna política cubre la pregunta.\n\nAbrí un ticket."
    )


@pytest.mark.parametrize(
    "markdown",
    [
        "Un texto cualquiera.",
        POLICY.replace("doc_id: ESC-001\n", ""),
        POLICY.replace("2026-07-15", "15 de julio"),
        POLICY.replace("## ", ""),
    ],
    ids=["no front matter", "no doc_id", "invalid date", "no sections"],
)
def test_malformed_policy_is_rejected(markdown):
    with pytest.raises(InvalidPolicyError):
        parse_policy(markdown)


def test_course_policies_have_forty_sections_with_unique_citations():
    policies = read_policies()
    citations = [section.citation for p in policies for section in p.sections]

    assert len(policies) == 10
    assert len(citations) == len(set(citations)) == 40


def test_policies_are_listed_with_their_sections():
    response = TestClient(app).get("/policies")

    assert response.status_code == 200
    policies = {policy["doc_id"]: policy for policy in response.json()}
    assert list(policies) == sorted(policies)
    returns = policies["RET-001"]
    assert returns["version"] == "2.4"
    assert returns["effective_date"] == "2026-06-01"
    assert returns["sections"][0]["heading"] == "Plazo estándar de devolución"
    assert "30 días corridos" in returns["sections"][0]["text"]
