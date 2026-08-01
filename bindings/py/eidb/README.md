# eidb

The eide database of the **[Syneidos](https://syneidos.org)** personal knowledge system.

This seed release (0.0.x) ships `MemoryBackend` — an in-memory reference implementation of the eidoteka storage treaty defined in [syneidos](https://pypi.org/project/syneidos/) (`syneidos.TekaBackend`): `put_eidos / get_eidos / put_edge / neighbors / eide`. Any object with that shape can serve an [eidoteka](https://pypi.org/project/eidoteka/). The real storage engine (Rust core) lands with 0.1.0.

```python
from syneidos import Eidos, Edge
from eidb import MemoryBackend

db = MemoryBackend()
db.put_eidos(Eidos("plato", "Plato"))
db.put_eidos(Eidos("theory-of-forms", "Theory of Forms"))
db.put_edge(Edge("plato", "theory-of-forms", "authored"))
db.neighbors("plato")  # → [Edge plato →(authored)→ theory-of-forms]
```

Development: [github.com/syneidos/syneidos](https://github.com/syneidos/syneidos)

## License

Licensed under either of [Apache License, Version 2.0](LICENSE-APACHE) or [MIT license](LICENSE-MIT) at your option.
