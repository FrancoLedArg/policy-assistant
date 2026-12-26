from pathlib import Path

import pytest

from app.services.policies import InvalidPolicyError, parse_policy

COURSE_POLICIES = Path(__file__).parents[3] / "documentos"

POLICY = """---
doc_id: ESC-001
title: Matriz de escalamiento
version: 2.6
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
        POLICY.replace("## ", ""),
    ],
    ids=["no front matter", "no doc_id", "no sections"],
)
def test_malformed_policy_is_rejected(markdown):
    with pytest.raises(InvalidPolicyError):
        parse_policy(markdown)


def test_course_policies_have_forty_sections_with_unique_citations():
    policies = [parse_policy(path.read_text()) for path in COURSE_POLICIES.glob("*.md")]
    citations = [section.citation for p in policies for section in p.sections]

    assert len(policies) == 10
    assert len(citations) == len(set(citations)) == 40
