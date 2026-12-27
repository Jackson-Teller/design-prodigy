---
name: ux-checklist
description: "Read this FIRST for any UX or usability review; do not review from general knowledge. The user has their own six-step UX checklist and wants to be asked at each step. Inspects the screens, then reports what passes and what to fix. Use whenever the user asks for a UX checklist, UX review, UX audit, usability or heuristic check, a flow review, or asks \"is this good UX\" about a Figma file, screenshot, HTML file, website or app."
---

# UX Checklist

Do the checking yourself and use the user for what only they know. Handing them a list of boxes to tick is not the job.

## Start

1. Get the design: a Figma link, screenshots, a URL or code. If none is given, ask for it.
2. Read progress (`../design-prodigy/references/progress.md`) and resume if a check has started.
3. Look at every screen in scope, as images and as structure. Write down the main flow in one line per screen.
4. Read [references/ux-checks.md](references/ux-checks.md).

## For each of the six steps

1. Check every item in the step against the actual screens. Result: **Pass**, **Fix**, **Ask** or **Test** (only real users can answer), or **N/A**.
2. Show the step like this. List passes by ID only.

   ```
   Step 3 of 6: Home screen
   Pass: H1, H4
   Fix:
   - H5 Navigation is hidden behind a menu on desktop (Home). Show the four main links.
   Ask: H2, because I don't know the brand's trust signals
   ```
3. Every Fix names the screen, the problem and a concrete change. "Improve hierarchy" is not a fix.
4. Ask the step's open questions together, with suggested answers, and ask what to do with the fixes: apply now, save for later, or leave as it is.
5. Save the results, then go to the next step. Wait for the answer first; the user wants to be asked at each step.

If the user says "run it all", do the six steps without stopping and ask everything at the end.

## Applying fixes

Follow `../design-prodigy/references/working-style.md`: work in a copy beside the original, change only what was agreed, and look at the result again before marking it fixed.

## Finish

List the fixes by severity (critical, serious, minor), the items that need testing with people, and what was changed. Offer the UI checklist next.
