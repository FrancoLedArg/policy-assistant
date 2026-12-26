import re
from dataclasses import dataclass

import yaml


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
    sections: list[Section]


def parse_policy(markdown: str) -> Policy:
    """Read the front matter and split the body by its `##` headings."""
    match = re.fullmatch(r"---\n(.*?)\n---\n(.*)", markdown, flags=re.DOTALL)
    if not match:
        raise InvalidPolicyError("The policy has no front matter")
    try:
        metadata = yaml.safe_load(match[1])
        doc_id, title = metadata["doc_id"], metadata["title"]
    except (yaml.YAMLError, KeyError, TypeError) as error:
        raise InvalidPolicyError("The front matter needs doc_id and title") from error

    intro, *blocks = re.split(r"^## ", match[2], flags=re.MULTILINE)
    if not blocks:
        raise InvalidPolicyError("The policy has no `##` sections")

    sections = []
    for block in blocks:
        heading, _, text = block.partition("\n")
        sections.append(Section(doc_id, title, heading.strip(), text.strip()))

    # Some policies open with text before any `##`: ESC-001 keeps its whole table
    # there. It joins the first section so it can be found and cited.
    intro = re.sub(r"^# .*$", "", intro, flags=re.MULTILINE).strip()
    if intro:
        first = sections[0]
        sections[0] = Section(
            doc_id, title, first.heading, f"{intro}\n\n{first.text}".strip()
        )

    return Policy(doc_id, title, sections)
