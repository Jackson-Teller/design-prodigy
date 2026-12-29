---
name: ui-design
description: "Read this FIRST, before writing or drawing any interface. The user wants to be asked about every design decision (direction, colour, type, layout, shape, icons, content, states) before anything is created, so designing straight away is wrong even when the request looks complete. Use whenever the user asks for a UI design, a screen, page, web app, website, dashboard, landing page or component to be designed or redesigned, or a visual direction or style, in Figma, HTML or code (for phone apps use mobile-app-ui instead) - for example \"I want a UI design for...\", \"design a landing page\", \"make this page look better\"."
---

# UI Design

The user makes the decisions. You bring good options, recommend one, and build exactly what was chosen.

For a phone app, use the `design-prodigy:mobile-app-ui` sub-skill instead.

## 1. Collect what is already decided

Read progress and `decisions.md` (`../design-prodigy/references/progress.md`), the research, the Figma file with its styles, variables and attached libraries, and any references the user gave. Read `../design-prodigy/references/working-style.md`.

Do not ask about something these already answer. Show it as "Already decided" and let the user object.

## 2. Ask, one decision at a time

Use the question tool if there is one. Each question has two to four real options, the recommended one first with a reason from this project, and room for the user's own answer. Later options depend on earlier answers, so do not send them all at once.

| # | Decision | Settle |
|---|---|---|
| 1 | Goal | What this screen must make happen, for whom |
| 2 | Scope | Which screens and states, which platform and widths, Figma or code |
| 3 | Content | Real copy and data, or what stands in for them |
| 4 | References | Products or sites whose feel is right, and what to avoid |
| 5 | Direction | Two or three different ideas, a sentence each on what makes them different |
| 6 | Layout | Structure of the key screen: what comes first, second, third |
| 7 | Colour | Ground, neutrals, primary, accent, meaning colours; light, dark or both |
| 8 | Type | Typeface, sizes, weights |
| 9 | Shape and space | Corner radius, density, how areas are separated |
| 10 | Buttons and fields | Order, sizes, states |
| 11 | Icons and images | Icon library, photo or illustration style, source |
| 12 | Motion | None, small feedback, or a signature moment |

- Save each answer in `decisions.md` straight away.
- For 5 and 6, show rather than describe when you can: a quick sketch in Figma or a simple text layout.
- For a small job, such as one component in an existing system, ask only what is truly open.
- "You decide" means take the recommendation, mark it as a default, and go on.
- If an answer conflicts with an earlier one or harms usability, say so once, suggest a way out, and follow the user's choice.

## 3. Confirm

Show the full list of decisions in a short table and ask for a go.

## 4. Create

1. Build the key screen first, from the decisions only. In Figma, load `figma:figma-use` and `figma:figma-generate-design`; if Figma is not connected, say so and offer code.
2. Look at the result as an image and fix what is off before showing it.
3. Show it and ask: keep, change, or go back to a decision? Build the other screens after a yes.
4. If something new must be decided while building, ask. Do not slip it in.
5. Draw the states that belong to the scope: empty, loading, error, success, long content.

## 5. Check

Go through `../ui-checklist/references/ui-checks.md` silently and fix clear mistakes. Report what is left, then offer the UX checklist. Offer organizing the file, and do it only if the user says yes.
