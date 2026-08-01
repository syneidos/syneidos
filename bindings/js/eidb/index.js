/**
 * eidb — the eide database of the Syneidos personal knowledge system.
 * Seed release: an in-memory reference backend implementing the eidoteka
 * storage treaty (κατὰ συνθήκην). The real storage engine lands with 0.1.0.
 */

export const VERSION = "0.0.1";

/** In-memory reference backend. Any backend with this shape signs the treaty. */
export class MemoryBackend {
  constructor() {
    /** @type {Map<string, import("syneidos").Eidos>} */
    this._eide = new Map();
    /** @type {import("syneidos").Edge[]} */
    this._edges = [];
  }

  /** @param {import("syneidos").Eidos} eidos */
  putEidos(eidos) {
    this._eide.set(eidos.id, eidos);
  }

  /** @param {string} id @returns {import("syneidos").Eidos | undefined} */
  getEidos(id) {
    return this._eide.get(id);
  }

  /** @param {import("syneidos").Edge} edge */
  putEdge(edge) {
    this._edges.push(edge);
  }

  /** Edges touching `id`, optionally filtered by axis name.
   * @param {string} id @param {string} [axis] @returns {import("syneidos").Edge[]} */
  neighbors(id, axis) {
    return this._edges.filter(
      (e) =>
        (e.from === id || e.to === id) &&
        (axis === undefined || e.axis.name === axis)
    );
  }

  /** @returns {IterableIterator<import("syneidos").Eidos>} */
  eide() {
    return this._eide.values();
  }
}
