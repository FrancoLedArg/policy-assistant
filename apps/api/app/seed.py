"""Replace the index with the course's 10 policies.

Usage: python -m app.seed
"""

import asyncio
from pathlib import Path

from app.policies import parse_policy
from app.policy_index import rebuild_index

POLICIES_DIR = Path(__file__).parents[3] / "documentos"


async def main() -> None:
    policies = [parse_policy(p.read_text()) for p in sorted(POLICIES_DIR.glob("*.md"))]
    sections = await rebuild_index(policies)
    print(f"Índice listo: {len(policies)} políticas, {sections} secciones.")


if __name__ == "__main__":
    asyncio.run(main())
