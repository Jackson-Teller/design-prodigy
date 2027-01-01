# Lottie, drawn scenes, canvas and 3D

Give every canvas a fixed size, so the page does not jump, and a text alternative: `role="img"` with `aria-label`, or `aria-hidden="true"` if it is decoration.

## Lottie

```js
import { DotLottie } from "@lottiefiles/dotlottie-web"

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
const player = new DotLottie({
  canvas: document.querySelector("#done"),
  src: "/done.lottie",
  autoplay: !reduced,
  loop: false,
  renderConfig: { autoResize: true },
})
if (reduced) player.addEventListener("load", () => player.setFrame(player.totalFrames - 1))
// when the view goes away: player.destroy()
```

- Size the canvas in CSS. Playback pauses off screen by itself.
- The WASM file comes from a public CDN. For strict security rules or offline use, host it and call `DotLottie.setWasmUrl(url)` first.
- Many or heavy animations: `DotLottieWorker`, same options.
- React: `DotLottieReact` from `@lottiefiles/dotlottie-react`, and it cleans up itself.
- Recolour through the file's themes or slots: `getSlotIds()`, `setColorSlot()`.
- Check the licence of any file from a library, and that its style fits the brand. Stock Lottie art often looks generic: prefer the product's own icon or screen.

## two.js: a drawn scene

```js
import Two from "two.js"

const two = new Two({ fitted: true, type: Two.Types.svg }).appendTo(document.querySelector("#scene"))
const line = two.makePath(40, 160, 140, 60, 240, 160, 340, 60, true)
line.noFill()
line.stroke = "#111111"
line.linewidth = 3

window.seek = (seconds) => {
  line.ending = Math.min(seconds / 1.2, 1)
  two.update()
}

if (matchMedia("(prefers-reduced-motion: reduce)").matches) window.seek(2)
else {
  const start = performance.now()
  const tick = (now) => {
    const seconds = Math.max(0, now - start) / 1000
    window.seek(seconds)
    if (seconds < 1.2) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
// when the view goes away: two.dispose()
```

Rotation is in radians, and x and y are the centre of a shape. Create shapes once, then change them. Use canvas or WebGL above a few hundred shapes.

## Konva: things people drag

```js
import Konva from "konva"

const stage = new Konva.Stage({ container: "board", width: 600, height: 400 })
const layer = new Konva.Layer()
stage.add(layer)

const card = new Konva.Rect({ x: 40, y: 40, width: 120, height: 80, cornerRadius: 8, fill: "#E7E5E0", draggable: true })
layer.add(card)

const grid = 40
card.on("dragend", () => {
  card.to({
    x: Math.round(card.x() / grid) * grid,
    y: Math.round(card.y() / grid) * grid,
    duration: 0.16,
    easing: Konva.Easings.EaseOut,
  })
})
// when the view goes away: stage.destroy()
```

Offer a keyboard way to do the same, such as arrow keys or a Move menu. In React use `react-konva`.

## 3D

Only when depth is the idea.

- Card tilt or flip, a screen at an angle: CSS `perspective` on the parent, `rotateX` and `rotateY` on the child, moved by whatever the project uses.
- Real models and light: Three.js, loaded only when it is about to be seen. Keep a flat picture for when WebGL is missing.
- LUME writes 3D scenes as HTML tags, a good idea but not usable now: on 2027-01-02 a fresh install of 0.3.0-alpha.46 did not build, because its `classy-solid` 0.4.4 no longer fits. Check for a newer release before suggesting it.
