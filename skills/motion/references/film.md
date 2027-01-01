# Films, explainers and GIFs

## Story first

Write the shots as a table and show it before building, unless the user said "go": time, what is seen, the words on screen.

- One idea per shot, one chat, card or screen at a time, big type.
- Six shots at most for 20 s. Open on the result or the problem, not a logo. End on a still that works as the poster.
- Real product screens and the user's words. Invent no numbers or quotes.
- Words on screen at least 11 px at the size it is really shown: in a 960 px wide film shown at 530 px, that is 20 px.
- Move the camera or the object, not both. Cut, or carry one element into the next shot; no stacked fades.
- On a page: a video slot with a poster, a play button in the site's own button style, muted, no autoplay with reduced motion.

## Build it as a page that can be seeked

Every film page defines `seek(seconds)`, so each frame is exact and the same every time. Avoid timers, CSS transitions and unseeded random numbers.

```js
import { createTimeline, stagger } from "animejs"

const film = createTimeline({ autoplay: false, defaults: { ease: "inOut(3)", duration: 700 } })
  .add(".shot-1 .word", { opacity: [0, 1], y: [24, 0], delay: stagger(80) }, 0)
  .add(".shot-1", { opacity: 0, duration: 200 }, 2400)
  .add(".shot-2", { opacity: [0, 1], scale: [0.96, 1], ease: "out(3)" }, 2500)

window.duration = 5
window.seek = (seconds) => film.seek(seconds * 1000)
```

- To watch it live, call `film.play()` from the page, not when `?render` is in the address.
- CSS or Motion animations that run on the browser's own engine: `window.seek = (s) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = s * 1000 })`
- Opening the page from disk blocks module imports. Bundle first: `npx esbuild film.js --bundle --outfile=film.bundle.js`.

## Render

```
npm i gifenc
node <this skill>/scripts/render-film.mjs film.html --out out --sheet
node <this skill>/scripts/render-film.mjs film.html --out out --gif --fps 20 --width 960 --height 540
```

Needs Node 22+ and Chrome or Edge. Run it in the folder where gifenc is installed.

| Option | Does |
|---|---|
| `--sheet` | `sheet.png`, 12 stills with times. Do this first and look at it. `--times 0,1.5,3` picks the moments |
| `--gif` | `film.gif`. Use 20 or 25 fps: GIF time steps are 10 ms |
| `--mp4` | `film.mp4`. Needs ffmpeg: on the PATH, or `--ffmpeg <path>` (`npm i ffmpeg-static` brings one) |
| `--seconds`, `--scale 2`, `--reduced` | Length, double pixels, reduced motion on |

GIF: under 8 s, flat colours, 800 px wide or less, or the file gets huge. Otherwise MP4. Report the file size.

## Motion Canvas: timed to a voice-over

`npm init @motion-canvas@latest`, then `npm start` and open localhost:9000. Choose the FFmpeg exporter for a finished video.

```tsx
import {makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {all, createRef, easeOutCubic, waitFor, waitUntil} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const card = createRef<Rect>();
  const title = createRef<Txt>();
  view.fill('#FAFAF9');
  view.add(
    <Rect ref={card} width={720} height={360} radius={24} fill={'#FFFFFF'} opacity={0} y={24}>
      <Txt ref={title} text={'Order received'} fontFamily={'Inter'} fontSize={56} fill={'#111111'} />
    </Rect>,
  );
  yield* all(card().opacity(1, 0.5), card().y(0, 0.5, easeOutCubic));
  yield* waitUntil('packed'); // drag this event onto the spoken word in the editor
  yield* title().text('Packed', 0.4);
  yield* waitFor(1);
});
```

`yield*` waits for an animation; `all` runs several together. The user presses Render in the editor; say so.

## Manim: maths and graphs

```python
from manim import *

class Growth(Scene):
    def construct(self):
        self.camera.background_color = "#FAFAF9"
        axes = Axes(x_range=[0, 6], y_range=[0, 9], axis_config={"color": "#8A8A85"})
        curve = axes.plot(lambda x: 0.25 * x**2, color="#111111")
        self.play(Create(axes))
        self.play(Create(curve), run_time=2)
        self.wait()
```

`manim -ql growth.py Growth` for a draft, `-qh` for the final, `--format gif`, `-s` for only the last frame. Use `Text`, which needs no LaTeX; `MathTex` does. Ask before installing Python tools.
