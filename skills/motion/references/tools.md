# Which tool

Use the first line that fits. One library per project; never add a second for one effect.

1. Hover, press, one simple entry: **CSS**, no library.
2. React, Vue or plain web interface: **Motion**.
3. A timeline of many parts, split text, line drawing or shape morph: **anime.js**.
4. A finished animation from After Effects or LottieFiles: **dotLottie**.
5. A film rendered from code: **HTML + anime.js + render-film.mjs**; **Motion Canvas** with a voice-over; **Manim** for maths.
6. Hundreds of drawn shapes: **two.js**. Objects people drag and edit: **Konva**.

All 14 are MIT licensed. Versions were read on 2027-01-02: check the current version and its docs before relying on an API not shown in these files.

| Library | npm | Version | Good for | Limits |
|---|---|---|---|---|
| [Motion](https://github.com/motiondivision/motion) | `motion` | 15.1 | Enter and exit, layout changes, gestures, springs, scroll | Was Framer Motion: import from `motion/react`. Motion+ is paid |
| [anime.js](https://github.com/juliangarnier/anime) | `animejs` | 5.1 | Timelines, stagger, split text, SVG drawing and morphing, drag | v3 code (`anime({...})`, `easing:`) does not work |
| [affectUI](https://github.com/flohoeller/affectui) | shadcn registry | | Ready React 19 parts for AI products: loaders, tool calls, approvals, number ticker, text reveal | Has its own look, with pills and borders: restyle to the project. Items marked Pro are paid |
| [dotLottie](https://github.com/LottieFiles/dotlottie-web) | `@lottiefiles/dotlottie-web`, `-react`, `-vue`, `-svelte` | 0.86 | Playing `.lottie` and `.json`, themes, state machines, worker | Loads a WASM file, from a CDN unless self-hosted |
| [lottie-web](https://github.com/airbnb/lottie-web) | `lottie-web` | 5.13 | Lottie as SVG in the page, or expressions | Last commit 2024. New work: dotLottie |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | `@motion-canvas/*` | 3.17 | Explainers in TypeScript, timed to a voice-over, with an editor | Rendering starts from a button in its editor |
| [Manim](https://github.com/ManimCommunity/manim) | Python `manim` | 0.22 | Maths, graphs, formulas as video | Needs Python 3.11+; formulas need LaTeX. Looks like a lecture, not a product |
| [two.js](https://github.com/jonobr1/two.js) | `two.js` | 0.8 | Generative 2D drawing in SVG, canvas or WebGL | No timeline; drive it by time or with anime.js |
| [Konva](https://github.com/konvajs/konva) | `konva`, `react-konva` | 10.14 | Editors, whiteboards, seat maps, annotation | Canvas: text is invisible to screen readers |
| [LUME](https://github.com/lume/lume) | `lume` | 0.3 alpha | 3D scenes written as HTML tags | Alpha, and a fresh install did not build when tested. Use CSS `perspective` or Three.js |
| [gifenc](https://github.com/mattdesl/gifenc) | `gifenc` | 1.0 | Writing GIF files in Node or the browser | No dithering: flat colour looks good, photos and gradients band |
| [ola](https://github.com/franciscop/ola) | `ola` | 1.2 | One number that follows a changing target | Nothing else |
| [Shifty](https://github.com/jeremyckahn/shifty) | `shifty` | 3.0 | A tween with promises, for building your own tool | Motion and anime.js cover it: only if the project has it |
| [TweenJS](https://github.com/CreateJS/TweenJS) | `tweenjs` | 1.0 | Old CreateJS and Adobe Animate projects | Last commit 2021. Never for new work |
