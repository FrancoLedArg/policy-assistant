"""Replace the index with the course's 10 policies.

Usage: python -m app.scripts.seed
"""

import asyncio

from app.clients.policy_index import rebuild_index
from app.services.policies import read_policies


async def main() -> None:
    policies = read_policies()
    sections = await rebuild_index(policies)
    print(f"Índice listo: {len(policies)} políticas, {sections} secciones.")


if __name__ == "__main__":
    asyncio.run(main())
