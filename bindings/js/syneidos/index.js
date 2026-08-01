/**
 * syneidos — core data model of the Syneidos personal knowledge system.
 * https://syneidos.org · seed release; the full engine lands with 0.1.0.
 */

export const VERSION = "0.0.1";

/** One-sentence definitions of the system vocabulary, machine-readable. */
export const VOCABULARY = Object.freeze({
  eidos: "An entity in its identity across all of its versions, variants, and instances — the thing itself, not one of its appearances.",
  node: "One mechanical atom of an eidos's representation in the stored graph.",
  syntext: "The markdown-compatible notation the graph is written in: plain readable files first, database second.",
  eidoscope: "The navigation and rendering instrument — one viewer for every kind of eidos.",
  eidb: "The eide database: storage backends beyond plain text.",
  eidoteka: "The repository of eide — one person's whole connected store.",
});

/** Axis orientation, per the syntext orientation test:
 *  axial = directed, depth-navigable, per-axis DAG; lateral = non-orientable, never a navigation axis. */
export const ORIENTATIONS = Object.freeze(["axial", "lateral"]);

/** An entity preserved in its identity across versions, variants, and instances. */
export class Eidos {
  /** @param {string} id @param {string} [label] @param {object} [meta] */
  constructor(id, label, meta) {
    assertId(id, "Eidos.id");
    this.id = id;
    this.label = label ?? null;
    this.meta = meta ?? {};
  }
}

/** One mechanical atom of an eidos's representation. */
export class Node {
  /** @param {string} id @param {string} eidos id of the eidos this node belongs to @param {string} [kind] @param {*} [payload] */
  constructor(id, eidos, kind, payload) {
    assertId(id, "Node.id");
    assertId(eidos, "Node.eidos");
    this.id = id;
    this.eidos = eidos;
    this.kind = kind ?? "text";
    this.payload = payload ?? null;
  }
}

/** A typed relation kind. Axial axes are directed and depth-navigable; lateral ones never navigate. */
export class Axis {
  /** @param {string} name @param {"axial"|"lateral"} [orientation] */
  constructor(name, orientation = "axial") {
    assertId(name, "Axis.name");
    if (!ORIENTATIONS.includes(orientation))
      throw new RangeError(`Axis.orientation must be one of ${ORIENTATIONS.join(", ")}; got "${orientation}"`);
    this.name = name;
    this.orientation = orientation;
  }
}

/** A typed, directed edge between two eide (or nodes) along an axis. */
export class Edge {
  /** @param {string} from @param {string} to @param {Axis|string} axis @param {string} [role] */
  constructor(from, to, axis, role) {
    assertId(from, "Edge.from");
    assertId(to, "Edge.to");
    this.from = from;
    this.to = to;
    this.axis = typeof axis === "string" ? new Axis(axis) : axis;
    this.role = role ?? null;
  }
}

/** A hub for an n-ary relation: one situation, one edge per participant. */
export class Situation {
  /** @param {string} id @param {{role: string, id: string}[]} [participants] */
  constructor(id, participants = []) {
    assertId(id, "Situation.id");
    this.id = id;
    this.participants = participants;
  }
  /** @param {string} role @param {string} id */
  add(role, id) {
    assertId(id, `Situation participant "${role}"`);
    this.participants.push({ role, id });
    return this;
  }
}

/**
 * The storage-backend treaty (κατὰ συνθήκην): every eidoteka backend implements
 * this shape. Checked structurally — any object with these methods qualifies.
 * @param {*} obj
 * @returns {boolean}
 */
export function isBackend(obj) {
  return (
    obj != null &&
    typeof obj.putEidos === "function" &&
    typeof obj.getEidos === "function" &&
    typeof obj.putEdge === "function" &&
    typeof obj.neighbors === "function" &&
    typeof obj.eide === "function"
  );
}

function assertId(value, what) {
  if (typeof value !== "string" || value.length === 0)
    throw new TypeError(`${what} must be a non-empty string`);
}
