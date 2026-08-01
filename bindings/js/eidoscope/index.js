/**
 * eidoscope — the navigation and rendering instrument of the Syneidos
 * personal knowledge system: one viewer for every kind of eidos.
 * Seed release: a text-mode eidoscope. The 3D instrument lands with 0.1.0.
 *
 * A surgeon's scope, not an astronomer's: it has working channels.
 */

export const VERSION = "0.0.1";

/**
 * Render the neighborhood of an eidos as a text outline — the smallest
 * possible eidoscope. Works with any store exposing `get(id)`/`getEidos(id)`
 * and `neighbors(id)` (an eidoteka Teka, or any treaty backend directly).
 *
 * @param {object} store  a Teka or treaty-conforming backend
 * @param {string} rootId the eidos to look at
 * @param {number} [depth] how far to follow edges (default 2)
 * @returns {string} the outline
 */
export function outline(store, rootId, depth = 2) {
  const get = (id) => (store.get ? store.get(id) : store.getEidos(id));
  const lines = [];
  const seen = new Set();

  const walk = (id, level) => {
    const e = get(id);
    const label = e && e.label ? `${e.label} (${id})` : id;
    lines.push(`${"  ".repeat(level)}${level === 0 ? "◉" : "○"} ${label}`);
    if (level >= depth || seen.has(id)) return;
    seen.add(id);
    for (const edge of store.neighbors(id)) {
      const outgoing = edge.from === id;
      const other = outgoing ? edge.to : edge.from;
      const arrow = outgoing ? `─${edge.axis.name}→` : `←${edge.axis.name}─`;
      lines.push(`${"  ".repeat(level + 1)}${arrow}`);
      walk(other, level + 1);
    }
  };

  walk(rootId, 0);
  return lines.join("\n");
}

/** One-line description of an eidos. @param {import("syneidos").Eidos} eidos */
export function describe(eidos) {
  const label = eidos.label ?? eidos.id;
  const meta = Object.keys(eidos.meta ?? {}).length
    ? ` · ${Object.entries(eidos.meta).map(([k, v]) => `${k}: ${v}`).join(", ")}`
    : "";
  return `${label} [eidos ${eidos.id}]${meta}`;
}
