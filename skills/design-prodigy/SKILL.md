---
name: design-prodigy
description: Design partner that runs a whole design project and picks the right part. Use when the user says "design prodigy", wants a product designed from start to finish, or continues a design project.
---

# Design Prodigy

Send the request to one sub-skill:

| The user wants | Sub-skill |
|---|---|
| Research, competitors, interviews, surveys, personas | `design-prodigy:ux-research` |
| A UX or flow review | `design-prodigy:ux-checklist` |
| Phone app screens | `design-prodigy:mobile-app-ui` |
| Any other screen, page, component or visual style | `design-prodigy:ui-design` |
| Anything that moves: interface motion, Lottie, GIF, film | `design-prodigy:motion` |
| A visual check: colour, type, layout, icons | `design-prodigy:ui-checklist` |
| A Figma file organized | `design-prodigy:organize` |

On "continue", read the project's `progress.md` (rules in [references/shared.md](references/shared.md)) and load only the sub-skill it names.

A whole project runs in this order: research, design, UX check, UI check. Organizing happens only on request. Stop between stages, show the result in a few lines and ask before the next one. If the user gives only an idea, ask whether to start with research or design.

Never invent participants, quotes, numbers or test results. Mark guesses as assumptions.
