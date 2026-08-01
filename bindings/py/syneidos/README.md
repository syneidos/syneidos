# syneidos

Core data model of the **[Syneidos](https://syneidos.org)** personal knowledge system — *"the one who knows with you."*

This seed release (0.0.x) ships the system's vocabulary as working types: `Eidos` (an entity in its identity across versions, variants, and instances), `Node`, typed directed `Edge`s along `Axis`es (axial or lateral, per the syntext orientation test), n-ary `Situation` hubs, and the `TekaBackend` protocol — the storage-backend treaty that [eidb](https://pypi.org/project/eidb/) implements and [eidoteka](https://pypi.org/project/eidoteka/) orchestrates. The full engine (Rust core) lands with 0.1.0.

```python
from syneidos import Eidos, Edge, Axis

plato = Eidos("plato", "Plato")
forms = Eidos("theory-of-forms", "Theory of Forms")
authored = Edge(plato.id, forms.id, Axis("authored"))
```

Development: [github.com/syneidos/syneidos](https://github.com/syneidos/syneidos) · Say it *sin-EYE-dos* or *sin-AY-dos* — both are right.

## License

Licensed under either of [Apache License, Version 2.0](LICENSE-APACHE) or [MIT license](LICENSE-MIT) at your option.
