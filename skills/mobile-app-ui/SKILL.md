---
name: mobile-app-ui
description: "Read this FIRST before designing or drawing any phone app screen. Designs mobile app UI with the user, decision by decision, from patterns studied in the owner's own library of about 45 real apps (Linear, Revolut, Wise, N26, Fuse, Nike, Threads, Gemini and more). Use whenever the user asks for a mobile app, iOS or Android app, app screen, onboarding, home screen, tab bar, bottom sheet, paywall, checkout or settings on a phone, a redesign of one, or mobile app inspiration, in Figma or code - for example \"design a habit tracker app\" or \"make the app home screen better\"."
---

# Mobile App UI

Design phone screens that feel like a real, finished app. The user decides; you bring options that come from real apps, recommend one, and build what was chosen.

Read first:
- `../design-prodigy/references/progress.md`: where answers are saved, and how to resume
- `../design-prodigy/references/working-style.md`: the owner's taste
- [references/patterns.md](references/patterns.md): what the apps in the library do, screen by screen
- [references/sizes.md](references/sizes.md): real measurements, and the defaults to use

Read when needed:
- [references/directions.md](references/directions.md): before offering a visual direction
- [references/library.md](references/library.md): where to find every app in the owner's Figma files

## The library and the owner's taste do not always agree

Many apps in the library use pill buttons, shadows, glass bars and tall buttons. The owner has turned most of these down in their own work. So:

- Use the library for structure, flow, content order and ideas.
- Use the working style for finish: flat, no outlines or shadows, compact sizes, no default pills.
- If a chosen reference depends on something the owner avoids, ask once, and say which app it comes from.

## 1. Collect what is decided

Look at the brief, research, existing screens, wireframes, styles and attached libraries. Show what is already decided and do not ask about it again.

## 2. Ask, one decision at a time

Use the question tool if there is one. Give two to four options, the recommended one first, with a reason from this project. Name the app an option comes from, so the user can picture it.

| # | Decision | What to settle |
|---|---|---|
| 1 | Main job | The one thing people open the app to do, how often, and in what situation |
| 2 | Scope | iOS, Android or both; which screens; Figma or code |
| 3 | Content | Real words and data, or what stands in for them |
| 4 | Navigation | Tab bar, floating bar, one main screen with sheets, or a prompt field (patterns, "Navigation") |
| 5 | Home | What the first view leads with (patterns, "Home") |
| 6 | Direction | Two or three really different ideas (directions) |
| 7 | Colour | Ground, one accent and its job, meaning colours, light or dark |
| 8 | Type | Typeface, and whether titles or numbers carry the character |
| 9 | Shape and density | Corner radius, how groups are separated, how much per screen |
| 10 | Images and icons | Photos, illustration, icon library |
| 11 | Signature | The one moment people remember, or none |

For 5 and 6, open the matching apps in the library and look at them before you write the options. If the files cannot be opened, say so and work from the pattern notes.

For a single screen in an existing app, ask only what is open. "You decide" means take the recommendation and mark it as a default.

## 3. Confirm, then build

1. Show the decisions in a short table and ask for a go.
2. Build the key screen first, at 390 x 844 unless the file uses another size. In Figma, load `figma:figma-use` and `figma:figma-generate-design`.
3. Look at it as an image at real size. Fix what is wrong, then show it.
4. After a yes, build the rest of the flow, not loose screens: each screen follows from a tap on the one before.
5. Draw the states listed in patterns under "States". Real apps have them; mock-ups usually forget them.

## 4. Check before showing

- One main action per screen, within reach of the thumb
- The purpose is clear in the first second: a title, a figure or a photo leads
- Status bar and home indicator areas are free; nothing important sits under a floating bar
- Lists end with enough space to scroll clear of the bar and the button
- With the keyboard open, the field and its button are both visible
- Long names, large numbers, zero items and larger text still fit
- Tap areas are at least 44 px, even where the visible shape is smaller
- Text contrast is 4.5:1, also on photos and tinted buttons
- It does not look like a kit: no filler cards, no fact shown twice, no decoration without a job

Then offer the `design-prodigy:ux-checklist`.
