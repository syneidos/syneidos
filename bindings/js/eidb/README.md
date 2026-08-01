# eidb

The eide database of the **[Syneidos](https://syneidos.org)** personal knowledge system.

This seed release (0.0.x) ships `MemoryBackend` — an in-memory reference implementation of the eidoteka storage treaty defined in [syneidos](https://www.npmjs.com/package/syneidos): `putEidos / getEidos / putEdge / neighbors / eide`. Any object with that shape can serve an [eidoteka](https://www.npmjs.com/package/eidoteka). The real storage engine (Rust core) lands with 0.1.0.

```js
import { Eidos, Edge } from "syneidos";
import { MemoryBackend } from "eidb";

const db = new MemoryBackend();
db.putEidos(new Eidos("plato", "Plato"));
db.putEidos(new Eidos("theory-of-forms", "Theory of Forms"));
db.putEdge(new Edge("plato", "theory-of-forms", "authored"));
db.neighbors("plato"); // → [Edge plato →(authored)→ theory-of-forms]
```

Development: [github.com/syneidos/syneidos](https://github.com/syneidos/syneidos)

## License

Licensed under either of [Apache License, Version 2.0](LICENSE-APACHE) or [MIT license](LICENSE-MIT) at your option.
