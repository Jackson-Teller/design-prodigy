---
name: mobile-app-ui
description: "Read this FIRST, before writing or drawing any phone app screen (iOS or Android): home, onboarding, paywall, checkout, settings, or a whole mobile app such as a tracker, in Figma, HTML or code. Holds the user's own taste rules and patterns from about 45 real apps, so it is needed even when the request looks complete or says \"you decide\"."
---

# Mobile App UI

Design phone screens that feel like a finished app. The user decides; bring options from real apps, recommend one, and build what was chosen.

## Read, in one batch

- `../design-prodigy/references/shared.md`, and for an ongoing project its `progress.md` and `decisions.md`
- Only the pattern files for the screens in scope:

| Screens | File |
|---|---|
| Home, navigation, charts, progress | [references/home.md](references/home.md) |
| Onboarding, sign-up, forms, paywall | [references/onboarding.md](references/onboarding.md) |
| Lists, settings, detail, sheets, search, maps | [references/browse.md](references/browse.md) |
| Checkout, payments, transfers | [references/money.md](references/money.md) |
| Posting, writing, AI chat | [references/create.md](references/create.md) |

[references/build.md](references/build.md) (sizes, states, checks) is needed to build: add it to this batch if the user already said "you decide" or "go", otherwise read it after the last round. Read [references/directions.md](references/directions.md) only when round 2 will ask about direction. Open [references/library.md](references/library.md) and the Figma library only if the user wants to see a reference.

## Ask in three rounds

One question tool call per round. Two to four options per question, the recommended one first with a short reason; name the app an option comes from.

1. **Basics**: the one thing people open the app to do; platform, screens, and Figma or code; content (real, or what stands in)
2. **Idea**: navigation; what the home screen leads with; direction; colour and light or dark
3. **Finish**: type; shape and density; images and icons; one signature moment, or none

- Skip what is decided or does not apply. A single screen in an existing app needs one round at most.
- "You decide" means take every recommendation left and mark it as a default.
- If the user wants one question at a time, do that.

The library uses many pills, shadows, glass bars and tall buttons. The owner avoids these: take structure and ideas from the library, finish from the taste rules.

## Build

1. Show the decisions in a short table. Build after a yes; if the user already said "you decide" or "go", build now.
2. Build the key screen at 390 x 844. In Figma also load `figma:figma-generate-design`.
3. Check it with the list in build.md, fix, then show it and ask: keep or change?
4. After a yes, build the rest of the flow and its states together. Each screen follows from a tap on the one before.

If a signature moment or other motion was chosen, read `design-prodigy:motion` before building it.

End by offering the UX checklist in one line.
