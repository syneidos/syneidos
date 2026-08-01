"""eidb — the eide database of the Syneidos personal knowledge system.

Seed release: an in-memory reference backend implementing the eidoteka
storage treaty (κατὰ συνθήκην). The real storage engine lands with 0.1.0.
"""

from typing import Iterable, Optional

from syneidos import Edge, Eidos

VERSION = "0.0.1"


class MemoryBackend:
    """In-memory reference backend. Any object with this shape signs the treaty
    (see ``syneidos.TekaBackend``)."""

    def __init__(self) -> None:
        self._eide: dict[str, Eidos] = {}
        self._edges: list[Edge] = []

    def put_eidos(self, eidos: Eidos) -> None:
        self._eide[eidos.id] = eidos

    def get_eidos(self, id: str) -> Optional[Eidos]:
        return self._eide.get(id)

    def put_edge(self, edge: Edge) -> None:
        self._edges.append(edge)

    def neighbors(self, id: str, axis: Optional[str] = None) -> Iterable[Edge]:
        """Edges touching ``id``, optionally filtered by axis name."""
        return [
            e
            for e in self._edges
            if (e.from_id == id or e.to_id == id)
            and (axis is None or e.axis.name == axis)
        ]

    def eide(self) -> Iterable[Eidos]:
        return self._eide.values()


__all__ = ["VERSION", "MemoryBackend"]
