"""eidoteka — the storage infrastructure of the Syneidos personal knowledge
system: the repository of eide (εἰδοθήκη). Casually: your teka.

Seed release: a facade over any backend signing the storage treaty
(κατὰ συνθήκην). The full multi-backend store lands with 0.1.0.
"""

from typing import Iterable, Optional, Union

from eidb import MemoryBackend
from syneidos import Axis, Edge, Eidos, TekaBackend

VERSION = "0.0.1"


class Teka:
    """One person's connected store of eide, served by any treaty-conforming backend."""

    def __init__(self, backend: Optional[TekaBackend] = None) -> None:
        backend = backend if backend is not None else MemoryBackend()
        if not isinstance(backend, TekaBackend):
            raise TypeError(
                "Teka backend must sign the storage treaty: "
                "put_eidos/get_eidos/put_edge/neighbors/eide"
            )
        self.backend = backend

    def add(self, id_or_eidos: Union[str, Eidos], label: Optional[str] = None) -> Eidos:
        """Add an eidos (or create one from id + label)."""
        e = id_or_eidos if isinstance(id_or_eidos, Eidos) else Eidos(id_or_eidos, label)
        self.backend.put_eidos(e)
        return e

    def get(self, id: str) -> Optional[Eidos]:
        return self.backend.get_eidos(id)

    def link(
        self,
        from_id: str,
        to_id: str,
        axis: Union[str, Axis],
        role: Optional[str] = None,
    ) -> Edge:
        """Link two eide along an axis."""
        edge = Edge(from_id, to_id, axis if isinstance(axis, Axis) else Axis(axis), role)
        self.backend.put_edge(edge)
        return edge

    def neighbors(self, id: str, axis: Optional[str] = None) -> Iterable[Edge]:
        """Edges touching ``id``, optionally filtered by axis name."""
        return self.backend.neighbors(id, axis)

    def eide(self) -> Iterable[Eidos]:
        """Iterate all eide in the store."""
        return self.backend.eide()


__all__ = ["VERSION", "Teka"]
