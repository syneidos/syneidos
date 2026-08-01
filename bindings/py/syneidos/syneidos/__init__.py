"""syneidos — core data model of the Syneidos personal knowledge system.

https://syneidos.org · seed release; the full engine lands with 0.1.0.
"""

from dataclasses import dataclass, field
from typing import Any, Iterable, Literal, Optional, Protocol, runtime_checkable

VERSION = "0.0.2"

#: One-sentence definitions of the system vocabulary, machine-readable.
VOCABULARY: dict[str, str] = {
    "eidos": (
        "An entity in its identity across all of its versions, variants, and "
        "instances — the thing itself, not one of its appearances."
    ),
    "node": "One mechanical atom of an eidos's representation in the stored graph.",
    "syntext": (
        "The markdown-compatible notation the graph is written in: "
        "plain readable files first, database second."
    ),
    "eidoscope": "The navigation and rendering instrument — one viewer for every kind of eidos.",
    "eidoteka": (
        "The repository of eide — one person's whole connected store: "
        "ground truth, long-term storage, quick cache, and queries."
    ),
}

#: Axis orientation, per the syntext orientation test: axial = directed,
#: depth-navigable, per-axis DAG; lateral = non-orientable, never a navigation axis.
Orientation = Literal["axial", "lateral"]


def _assert_id(value: str, what: str) -> None:
    if not isinstance(value, str) or not value:
        raise TypeError(f"{what} must be a non-empty string")


@dataclass
class Eidos:
    """An entity preserved in its identity across versions, variants, and instances."""

    id: str
    label: Optional[str] = None
    meta: dict[str, Any] = field(default_factory=dict)

    def __post_init__(self) -> None:
        _assert_id(self.id, "Eidos.id")


@dataclass
class Node:
    """One mechanical atom of an eidos's representation."""

    id: str
    eidos: str
    kind: str = "text"
    payload: Any = None

    def __post_init__(self) -> None:
        _assert_id(self.id, "Node.id")
        _assert_id(self.eidos, "Node.eidos")


@dataclass
class Axis:
    """A typed relation kind. Axial axes are directed and depth-navigable."""

    name: str
    orientation: Orientation = "axial"

    def __post_init__(self) -> None:
        _assert_id(self.name, "Axis.name")
        if self.orientation not in ("axial", "lateral"):
            raise ValueError(
                f'Axis.orientation must be "axial" or "lateral"; got {self.orientation!r}'
            )


@dataclass
class Edge:
    """A typed, directed edge between two eide (or nodes) along an axis."""

    from_id: str
    to_id: str
    axis: Axis
    role: Optional[str] = None

    def __post_init__(self) -> None:
        _assert_id(self.from_id, "Edge.from_id")
        _assert_id(self.to_id, "Edge.to_id")
        if isinstance(self.axis, str):  # convenience: Edge("a", "b", "authored")
            self.axis = Axis(self.axis)


@dataclass
class Situation:
    """A hub for an n-ary relation: one situation, one edge per participant."""

    id: str
    participants: list[tuple[str, str]] = field(default_factory=list)

    def __post_init__(self) -> None:
        _assert_id(self.id, "Situation.id")

    def add(self, role: str, id: str) -> "Situation":
        _assert_id(id, f'Situation participant "{role}"')
        self.participants.append((role, id))
        return self


@runtime_checkable
class TekaBackend(Protocol):
    """The storage-backend treaty (κατὰ συνθήκην): every eidoteka backend
    implements this shape. Structural — any conforming object qualifies."""

    def put_eidos(self, eidos: Eidos) -> None: ...
    def get_eidos(self, id: str) -> Optional[Eidos]: ...
    def put_edge(self, edge: Edge) -> None: ...
    def neighbors(self, id: str, axis: Optional[str] = None) -> Iterable[Edge]: ...
    def eide(self) -> Iterable[Eidos]: ...


__all__ = [
    "VERSION",
    "VOCABULARY",
    "Orientation",
    "Eidos",
    "Node",
    "Axis",
    "Edge",
    "Situation",
    "TekaBackend",
]
