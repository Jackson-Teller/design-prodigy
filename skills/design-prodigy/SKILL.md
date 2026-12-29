---
name: design-prodigy
description: Product design partner that runs a design project from research to an organized Figma file and picks the right sub-skill. Use whenever the user says "design prodigy", asks to design a product, app, website or feature from start to finish, wants to continue a design project, or asks for design help without saying which part (research, UX check, UI design, mobile app UI, UI check, organizing).
---

# Design Prodigy

Route the request to one sub-skill, or run them in order for a whole project.

| The user wants | Sub-skill |
|---|---|
| Research, competitors, interviews, surveys, personas, "who is this for" | `design-prodigy:ux-research` |
| A UX check, a flow review, "is this usable" | `design-prodigy:ux-checklist` |
| Phone app screens, or a mobile app | `design-prodigy:mobile-app-ui` |
| Other screens, a visual direction, a page or component designed | `design-prodigy:ui-design` |
| A visual check: colour, type, layout, icons | `design-prodigy:ui-checklist` |
| A Figma file tidied or organized | `design-prodigy:organize` |

If the request clearly fits one row, go straight there. If the user names only a product idea, ask one question: start with research, or go straight to design?

## Whole project order

1. `ux-research`: findings go into the project folder and, if there is a Figma file, onto its Research page.
2. `ui-design`, or `mobile-app-ui` for a phone app: one decision at a time, then the screens.
3. `ux-checklist`, then `ui-checklist`, on the result.
4. `organize`: only when the user asks for it. Offer it once at the end.

Stop between stages, show the result in a few lines, and ask before starting the next. The user steers this work; a surprise stage wastes their time.

## Progress

Every sub-skill follows [references/progress.md](references/progress.md), so work survives a closed session or a usage limit. On "continue", read the progress file first and resume at the first unfinished step.

## Shared rules

- Read [references/working-style.md](references/working-style.md) before producing anything visual or any interface copy.
- Never invent evidence. No made-up participants, quotes, numbers or test results. Mark what is a guess as an assumption.
- Only real users can answer some checks. Say so instead of ticking them.
