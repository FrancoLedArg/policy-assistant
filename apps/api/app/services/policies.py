import re
from dataclasses import dataclass
from datetime import date
from pathlib import Path

import yaml

POLICIES_DIR = Path(__file__).parents[4] / "documentos"


class InvalidPolicyError(ValueError):
    """The Markdown doesn't have the format every policy must follow."""


@dataclass(frozen=True)
class Section:
    doc_id: str
    policy_title: str
    heading: str
    text: str

    @property
    def citation(self) -> str:
        return f"[{self.doc_id} § {self.heading}]"


@dataclass(frozen=True)
class Policy:
    doc_id: str
    title: str
    version: str
    effective_date: date
    owner: str
    sections: list[Section]


def parse_policy(markdown: str) -> Policy:
    """Read the front matter and split the body by its `##` headings."""
    match = re.fullmatch(r"---\n(.*?)\n---\n(.*)", markdown, flags=re.DOTALL)
    if not match:
        raise InvalidPolicyError("The policy has no front matter")
    try:
        # BaseLoader keeps every value as text, so version 2.10 doesn't become 2.1.
        metadata = yaml.load(match[1], Loader=yaml.BaseLoader)
        doc_id, title = metadata["doc_id"], metadata["title"]
        version, owner = metadata["version"], metadata["owner"]
        effective_date = date.fromisoformat(metadata["effective_date"])
    except (yaml.YAMLError, KeyError, TypeError, ValueError) as error:
        raise InvalidPolicyError(
            "The front matter needs doc_id, title, version, effective_date and owner"
        ) from error

    intro, *blocks = re.split(r"^## ", match[2], flags=re.MULTILINE)
    if not blocks:
        raise InvalidPolicyError("The policy has no `##` sections")

    # Some policies open with text before any `##`: ESC-001 keeps its whole table
    # there. It joins the first section so it can be found and cited.
    intro = re.sub(r"^# .*$", "", intro, flags=re.MULTILINE).strip()
    sections = []
    for block in blocks:
        heading, _, text = block.partition("\n")
        text = f"{intro}\n\n{text.strip()}".strip()
        sections.append(Section(doc_id, title, heading.strip(), text))
        intro = ""

    return Policy(doc_id, title, version, effective_date, owner, sections)


def read_policies() -> list[Policy]:
    """Read the course's policies, the same files the index is built from."""
    policies = [parse_policy(path.read_text()) for path in POLICIES_DIR.glob("*.md")]
    return sorted(policies, key=lambda policy: policy.doc_id)
