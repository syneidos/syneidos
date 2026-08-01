# syneidos

Core data model of the **[Syneidos](https://syneidos.org)** personal knowledge system — *"the one who knows with you."*

This seed release (0.0.x) ships the system's vocabulary as working types: `Eidos` (an entity in its identity across versions, variants, and instances), `Node`, typed directed `Edge`s along `Axis`es (axial or lateral, per the syntext orientation test), n-ary `Situation` hubs, and `isBackend()` — the structural check for the storage-backend treaty that [eidb](https://www.npmjs.com/package/eidb) implements and [eidoteka](https://www.npmjs.com/package/eidoteka) orchestrates. The full engine (Rust core) lands with 0.1.0.

```js
import { Eidos, Edge, Axis } from "syneidos";

const plato = new Eidos("plato", "Plato");
const forms = new Eidos("theory-of-forms", "Theory of Forms");
const authored = new Edge(plato.id, forms.id, new Axis("authored"));
```

Development: [github.com/syneidos/syneidos](https://github.com/syneidos/syneidos) · Say it *sin-EYE-dos* or *sin-AY-dos* — both are right.

## License

Licensed under either of [Apache License, Version 2.0](LICENSE-APACHE) or [MIT license](LICENSE-MIT) at your option.
