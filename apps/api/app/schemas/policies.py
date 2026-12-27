from datetime import date

from pydantic import BaseModel


class SectionRead(BaseModel):
    heading: str
    text: str


class PolicyRead(BaseModel):
    doc_id: str
    title: str
    version: str
    effective_date: date
    owner: str
    sections: list[SectionRead]
