"""eidoscope — the navigation and rendering instrument of the Syneidos
personal knowledge system: one viewer for every kind of eidos.

Seed release: a text-mode eidoscope. The 3D instrument lands with 0.1.0.
A surgeon's scope, not an astronomer's: it has working channels.
"""

from typing import Any, Optional

from syneidos import Eidos

VERSION = "0.0.1"


def outline(store: Any, root_id: str, depth: int = 2) -> str:
    """Render the neighborhood of an eidos as a text outline — the smallest
    possible eidoscope. Works with any store exposing ``get``/``get_eidos``
    and ``neighbors`` (an eidoteka ``Teka``, or any treaty backend directly).
    """
    get = getattr(store, "get", None) or store.get_eidos
    lines: list[str] = []
    seen: set[str] = set()

    def walk(id: str, level: int) -> None:
        e: Optional[Eidos] = get(id)
        label = f"{e.label} ({id})" if e is not None and e.label else id
        bullet = "◉" if level == 0 else "○"
        lines.append(f"{'  ' * level}{bullet} {label}")
        if level >= depth or id in seen:
            return
        seen.add(id)
        for edge in store.neighbors(id):
            outgoing = edge.from_id == id
            other = edge.to_id if outgoing else edge.from_id
            arrow = f"─{edge.axis.name}→" if outgoing else f"←{edge.axis.name}─"
            lines.append(f"{'  ' * (level + 1)}{arrow}")
            walk(other, level + 1)

    walk(root_id, 0)
    return "\n".join(lines)


def describe(eidos: Eidos) -> str:
    """One-line description of an eidos."""
    label = eidos.label or eidos.id
    meta = (
        " · " + ", ".join(f"{k}: {v}" for k, v in eidos.meta.items())
        if eidos.meta
        else ""
    )
    return f"{label} [eidos {eidos.id}]{meta}"


__all__ = ["VERSION", "outline", "describe"]
