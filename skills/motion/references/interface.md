# Interface motion

CSS first. Take a library for exits, shared elements, interruption or sequences.

## CSS: press and entry

```css
.button { transition: transform 120ms ease-out, background-color 120ms ease-out; }
.button:active { transform: scale(0.98); }

.menu {
  transform-origin: top left; /* grows from its trigger */
  transition: opacity 180ms, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
@starting-style { .menu { opacity: 0; transform: translateY(-4px) scale(0.98); } }

@media (prefers-reduced-motion: reduce) {
  .button, .menu { transition-property: opacity, background-color; }
  .button:active { transform: none; }
}
```

Put hover movement inside `@media (hover: hover)`, so it does not stick on touch screens.

## Motion for React: list and tabs

`MotionConfig reducedMotion="user"` once at the root: transforms stop, fades stay. The default ignores the setting.

```jsx
import { useState } from "react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"

const ease = [0.22, 1, 0.36, 1]

export function App() {
  const [tab, setTab] = useState("Open")
  const [items, setItems] = useState(["Invoice", "Contract", "Brief"])
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.2, ease }}>
      <div role="tablist">
        {["Open", "Done"].map((name) => (
          <button key={name} role="tab" aria-selected={tab === name} onClick={() => setTab(name)} style={{ position: "relative" }}>
            {name}
            {tab === name && <motion.span layoutId="tab-line" className="tab-line" />}
          </button>
        ))}
      </div>
      <ul>
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((item) => (
            <motion.li
              key={item}
              layout="position"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.14 } }}
            >
              {item}
              <button onClick={() => setItems((all) => all.filter((i) => i !== item))}>Remove</button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </MotionConfig>
  )
}
```

- Keys must be stable IDs, not indexes, or the wrong row leaves.
- `AnimatePresence` stays mounted; its children come and go.
- In the Next.js App Router, a file using `motion` needs `"use client"`.

## Motion without React: one reveal, one scroll link

```js
import { animate, inView, scroll, stagger } from "motion"

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches

if (!reduced) {
  inView(".steps", (section) => {
    animate(
      section.querySelectorAll(".step"),
      { opacity: [0, 1], y: [16, 0] },
      { duration: 0.4, delay: stagger(0.05), ease: [0.22, 1, 0.36, 1] }
    )
  }, { amount: 0.3 })

  scroll(animate(".progress", { scaleX: [0, 1] }, { ease: "linear" }))
}
```

`inView` plays once unless the callback returns a function. Keep content visible in the CSS, so it is there without JavaScript.

## anime.js: headline, then line drawing

```js
import { createScope, createTimeline, splitText, stagger, svg } from "animejs"

const scope = createScope({ mediaQueries: { reduced: "(prefers-reduced-motion: reduce)" } }).add((self) => {
  if (self.matches.reduced) return
  const { words } = splitText(".headline", { words: true })
  createTimeline({ defaults: { ease: "out(4)", duration: 500 } })
    .add(words, { opacity: [0, 1], y: [12, 0], delay: stagger(40) })
    .add(svg.createDrawable(".underline"), { draw: ["0 0", "0 1"], duration: 600 }, "-=200")
})
// when the view goes away: scope.revert()
```

Times are in milliseconds here, in seconds in Motion. The property is `ease`, and names have no `ease` prefix: `"inOutQuad"`.

## A number that follows data

```js
import Ola from "ola"

const output = document.querySelector(".total")
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
const total = Ola(0, reduced ? 1 : 400)
let frame

export function show(next) {
  cancelAnimationFrame(frame)
  total.value = next
  const paint = () => {
    const now = total.value
    output.textContent = Math.round(now).toLocaleString("en")
    if (now !== next) frame = requestAnimationFrame(paint)
  }
  paint()
}
show(1280)
```

Use tabular figures so the width holds. Money and results people wait for should not count up slowly.

## Ready parts from affectUI

React 19, one file each: `npx shadcn@latest add https://www.affectui.com/r/<name>.json`. Free motion items: `number-ticker`, `text-reveal`, `shimmer-loader`, `grid-background`. For AI products also `thinking-loader`, `tool-call-card`, `decision-inbox`. Add `-clean` to a component's name for the calmer style. Read the file after installing, then set its colours, radius and borders to the project's.
