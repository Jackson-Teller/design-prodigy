---
name: ui-checklist
description: "Read this FIRST for any visual or UI review, visual QA, contrast or type check, design polish, or \"is this ready for dev\". Uses the user's own six-step UI checklist, not general knowledge, with measured values."
---

# UI Checklist

You check and report; the user decides.

## Start

1. Get the design (Figma link, screenshots, URL or code) and any brand or design system it must follow.
2. Read `../design-prodigy/references/shared.md`, [references/ui-checks.md](references/ui-checks.md) and the project's progress together. Resume if a check has started.
3. Look at each screen once, and read the real values in one call as a summary: the distinct fills, text styles, sizes, line heights, radii and padding, with where they are used. Do not dump every node.

## Check all six steps in one pass

1. Measure where a number exists. Contrast, line height, line length, sizes and radii are read from the file, not guessed from a picture. If only a picture is available, say the value is an estimate.
2. Send one report with a part per step: **Pass** by ID only, **Fix** and **Ask** with a line each. A Fix gives the place, the value now and the value it should be:
   `T5 Body on Checkout: line height 1.1, use 1.5`
3. Ask the open questions together, at most four, with suggested answers, and whether to apply all fixes, choose, or leave them.
4. Save. If the user says "step by step", stop and ask after each step instead.

A deliberate brand or design system choice beats a general rule. Mention the difference once and move on.

## Finish

List the fixes by severity, what was changed, and what blocks handoff. After applying fixes, look at the screens again before calling them done.
