---
name: ui-design
description: "Read this FIRST, before writing or drawing any website, web app, page, dashboard or component, new or redesigned, in Figma, HTML or code. Holds the user's own taste rules and design questions, so it is needed even when the request looks complete or says \"you decide\". For phone apps use mobile-app-ui."
---

# UI Design

The user decides. Bring good options, recommend one, and build exactly what was chosen.

First read `../design-prodigy/references/shared.md`, for an ongoing project its `progress.md` and `decisions.md`, and the names of the styles and libraries in the Figma file. What these answer is "Already decided"; list it in a line and do not ask again.

## Ask in three rounds

One question tool call per round. Each question has two to four options, the recommended one first with a short reason from this project.

1. **Basics**: goal and audience; scope (screens, widths, Figma or code); content (real, or what stands in); references and what to avoid
2. **Idea**: direction (two or three different ideas); layout of the key screen; colour; type
3. **Finish**: shape and density; icons and images; buttons and fields; motion

- Skip what is decided, and skip a round with nothing open. One component needs one round at most.
- Describe directions and layouts in a sentence each. Sketch them only if the user cannot choose from words.
- "You decide" means take every recommendation left and mark it as a default.
- If the user wants one question at a time, do that.

## Create

1. Show the decisions in a short table. Build after a yes; if the user already said "you decide" or "go", build now.
2. Build the key screen. In Figma also load `figma:figma-generate-design`.
3. Check it: contrast 4.5:1, one main action, even spacing, long and missing content fits. Fix, then show it and ask: keep or change?
4. After a yes, build the other screens and the states in scope (empty, loading, error, success) together.

If motion was chosen, read `design-prodigy:motion` before building it.

End by offering the UX checklist in one line.
