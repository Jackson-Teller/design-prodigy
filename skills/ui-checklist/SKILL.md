---
name: ui-checklist
description: "Read this FIRST for any visual or UI review; do not review from general knowledge. The user has their own six-step UI checklist and wants to be asked at each step. Measures colour, contrast, type, layout, style, icons and handoff in the actual file, then reports passes and concrete fixes. Use whenever the user asks for a UI checklist, to check or review the UI of a screen, visual QA, design polish, a contrast or typography check, or whether a design or screen is ready for dev, for a Figma file, screenshot, HTML file, website or app."
---

# UI Checklist

Same rhythm as the UX checklist: you check, you report, the user decides, step by step.

## Start

1. Get the design (Figma link, screenshots, URL or code) and any brand or design system it must follow.
2. Read progress (`../design-prodigy/references/progress.md`) and resume if a check has started.
3. Look at the screens as images, and read the real values: fills, text styles, sizes, line heights, radii, padding.
4. Read [references/ui-checks.md](references/ui-checks.md) and `../design-prodigy/references/working-style.md`.

## For each of the six steps

1. Measure where a number exists. Contrast, line height, line length, sizes and radii are read from the file, not guessed from a picture. If only a picture is available, say the value is an estimate.
2. Report **Pass** by ID only, and **Fix**, **Ask**, **N/A** with a line each. A Fix gives the place, the value now and the value it should be:
   `T5 Body on Checkout: line height 1.1, use 1.5`
3. Ask the open questions together, with suggested answers, and whether to apply the fixes now, save them, or leave them.
4. Save, wait for the answer, then go to the next step. On "run it all", ask everything at the end.

A deliberate brand or design system choice beats a general rule. Mention the difference once and move on.

## Finish

List the fixes by severity, what was changed, and what blocks handoff. After applying fixes, look at the screens again before calling them done.
