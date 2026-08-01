# eidoscope

The navigation and rendering instrument of the **[Syneidos](https://syneidos.org)** personal knowledge system: one viewer for every kind of *eidos* (εἶδος + σκοπεῖν — the same Greek pieces as *kaleidoscope*, minus the καλός).

This seed release (0.0.x) ships the smallest possible eidoscope — a text-mode `outline()` that renders an eide neighborhood from any [eidoteka](https://www.npmjs.com/package/eidoteka) store or treaty backend. The full 3D instrument lands with 0.1.0. *A surgeon's scope, not an astronomer's: it has working channels.*

```js
import { Teka } from "eidoteka";
import { outline } from "eidoscope";

const teka = new Teka();
teka.add("plato", "Plato");
teka.add("theory-of-forms", "Theory of Forms");
teka.link("plato", "theory-of-forms", "authored");

console.log(outline(teka, "plato"));
// ◉ Plato (plato)
//   ─authored→
//   ○ Theory of Forms (theory-of-forms)
```

Development: [github.com/syneidos/syneidos](https://github.com/syneidos/syneidos)

## License

Licensed under either of [Apache License, Version 2.0](LICENSE-APACHE) or [MIT license](LICENSE-MIT) at your option.
