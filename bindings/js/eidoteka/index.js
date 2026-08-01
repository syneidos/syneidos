/**
 * eidoteka — the storage backend of the Syneidos personal knowledge
 * system: the repository of eide (εἰδοθήκη). Casually: your teka.
 *
 * Eidoteka manages everything storage: the ground truth, long-term
 * persistence, quick caching and indexes, and the query traffic between
 * stores and instruments. Any backend that signs the storage treaty
 * (κατὰ συνθήκην) can serve it. The full multi-backend store lands with 0.1.0.
 */

import { Eidos, Edge, isBackend } from "syneidos";

export const VERSION = "0.0.1";

/** In-memory reference backend. Any object with this shape signs the treaty. */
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

/** One person's connected store of eide, served by any treaty-conforming backend. */
export class Teka {
  /** @param {object} [backend] any object passing syneidos.isBackend(); defaults to MemoryBackend */
  constructor(backend = new MemoryBackend()) {
    if (!isBackend(backend))
      throw new TypeError(
        "Teka backend must sign the storage treaty: putEidos/getEidos/putEdge/neighbors/eide"
      );
    this.backend = backend;
  }

  /** Add an eidos (or create one from id + label). @returns {Eidos} */
  add(idOrEidos, label) {
    const e = idOrEidos instanceof Eidos ? idOrEidos : new Eidos(idOrEidos, label);
    this.backend.putEidos(e);
    return e;
  }

  /** @param {string} id */
  get(id) {
    return this.backend.getEidos(id);
  }

  /** Link two eide along an axis. @returns {Edge} */
  link(from, to, axis, role) {
    const edge = new Edge(from, to, axis, role);
    this.backend.putEdge(edge);
    return edge;
  }

  /** Edges touching `id`, optionally filtered by axis name. */
  neighbors(id, axis) {
    return this.backend.neighbors(id, axis);
  }

  /** Iterate all eide in the store. */
  eide() {
    return this.backend.eide();
  }
}
