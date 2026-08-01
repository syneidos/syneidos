/**
 * eidoteka — the storage infrastructure of the Syneidos personal knowledge
 * system: the repository of eide (εἰδοθήκη). Casually: your teka.
 * Seed release: a facade over any backend signing the storage treaty
 * (κατὰ συνθήκην). The full multi-backend store lands with 0.1.0.
 */

import { Eidos, Edge, isBackend } from "syneidos";
import { MemoryBackend } from "eidb";

export const VERSION = "0.0.1";

/** One person's connected store of eide, served by any treaty-conforming backend. */
export class Teka {
  /** @param {object} [backend] any object passing syneidos.isBackend(); defaults to eidb's MemoryBackend */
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
