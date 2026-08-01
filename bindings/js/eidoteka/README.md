# eidoteka

The storage infrastructure of the **[Syneidos](https://syneidos.org)** personal knowledge system — the repository of *eide* (εἰδοθήκη, on the pattern of βιβλιοθήκη). Casually: *your teka*.

This seed release (0.0.x) ships `Teka` — the store facade over any backend that signs the storage treaty defined in [syneidos](https://www.npmjs.com/package/syneidos) (κατὰ συνθήκην, "by convention"). It defaults to [eidb](https://www.npmjs.com/package/eidb)'s `MemoryBackend`; the full multi-backend store — syntext files, databases, media, documents — lands with 0.1.0.

```js
import { Teka } from "eidoteka";

const teka = new Teka();
teka.add("plato", "Plato");
teka.add("theory-of-forms", "Theory of Forms");
teka.link("plato", "theory-of-forms", "authored");
teka.neighbors("plato"); // → [Edge plato →(authored)→ theory-of-forms]
```

Development: [github.com/syneidos/syneidos](https://github.com/syneidos/syneidos) · [eidoteka.org](https://eidoteka.org)

## License

Licensed under either of [Apache License, Version 2.0](LICENSE-APACHE) or [MIT license](LICENSE-MIT) at your option.
