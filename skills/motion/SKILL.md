---
name: motion
description: "Read this FIRST, before making anything move: animation, micro-interaction, hover or press feedback, page or screen transition, scroll effect, loader, animated number, chart or logo, Lottie, GIF, explainer or product film, in Figma, HTML or code. Holds the user's own motion taste, and picks the right tool from 14 animation libraries, so it is needed even when the request looks complete or says \"you decide\"."
---

# Motion

Motion explains what changed, where something came from, or what to look at. If a movement does none of these, leave it out and say so.

First read `../design-prodigy/references/shared.md`, for an ongoing project its `progress.md` and `decisions.md`, and what the project already uses to animate. Keep that library unless it cannot do the job.

## Pick the kind, then read one file

| The user wants | Kind | Read |
|---|---|---|
| Feedback, transitions, menus, lists, scroll, numbers, text | Interface | [references/interface.md](references/interface.md) |
| Product film, explainer, animated header, GIF or MP4 | Film | [references/film.md](references/film.md) |
| Lottie, drawn scenes, draggable canvas, 3D | Graphics | [references/graphics.md](references/graphics.md) |
| Any of these in Figma | Figma | The Figma part below, and film.md for a film |

To choose or compare libraries, read [references/tools.md](references/tools.md).

## Ask in one round

One question tool call, only for what is open. Recommended option first, with a short reason.

1. What should people notice or understand?
2. Where does it live: Figma, web code, or a file to post? Frame ratio and length for a film
3. What starts it: load, scroll, tap, hover, data? Does it loop?
4. Character: calm (default), lively, or cinematic

"You decide" means take the recommendations, mark them as defaults and build.

**A recording or link as reference**: list what appears, moves and leaves, in order. Rebuild those beats and that ending on the user's design. Add no extra controls, labels or states; offer extras in one line.

## Values

| Movement | Time | Easing |
|---|---|---|
| Press, hover, toggle | 100 to 160 ms | ease-out |
| Menu, tooltip, tab | 150 to 220 ms | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Sheet, dialog, page change | 250 to 400 ms | the same curve |
| Leaving | about 70% of the entry | ease-in, or the same curve |
| Items after each other | 30 to 60 ms apart, 400 ms in total | |
| Film shot | 2 to 4 s, with the text still for 1 s or more | ease in and out |

- Springs only for things a hand moves: drag, sheets, toggles. Bounce 0 to 0.2.
- Move 8 to 24 px. Start scale at 0.96 or above, never 0.
- Animate transform and opacity. Width, height, top and blur cost frames.

## Taste

- One thing moves at a time, or one group as a single wave. A cluster of small windows moving together was rejected.
- The design must look finished when paused. Motion never hides weak layout.
- No glows, floating blobs, drifting gradients, parallax on everything, mascots or confetti by default.
- Do not fade in every section on scroll. One signature moment per page.
- Content is readable without waiting, and things done many times a day barely move.

## Figma

- Load `figma:figma-use` and `figma:figma-use-motion` before writing keyframes. For click-through prototypes use prototype interactions instead.
- Build one playable frame, not a row of state frames. Work beside the original.
- Check with `export_video`, then look at stills. It renders 3D transforms flat: check those from the keyframes and ask the user to press play.
- Handing over to developers: `figma:figma-implement-motion`.

## Check before showing

1. Look at stills at the start, each change and the end. For web work that can be seeked, `scripts/render-film.mjs` makes a contact sheet (usage in film.md).
2. Nothing jumps at the loop point, overlaps, or is cut off. Text is readable at the real size.
3. Interrupt it: click twice, reverse halfway, scroll back. It must not queue or jump.
4. Reduced motion: no travel, zoom or autoplay; the end state or a short fade remains. Anything that moves by itself for over 5 s has a pause.
5. Nothing flashes more than three times a second.
6. It stops and cleans up when it leaves the page.

Say what was checked and what was not. Motion judged only from stills is not proven smooth: ask the user to play it.
