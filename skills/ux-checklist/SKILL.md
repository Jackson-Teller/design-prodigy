---
name: ux-checklist
description: "Read this FIRST for any UX review, UX audit, usability check or flow review of a Figma file, screenshot, website or app. Uses the user's own six-step UX checklist, not general knowledge, and asks them what only they know."
---

# UX Checklist

Do the checking yourself and use the user for what only they know. Handing them a list of boxes to tick is not the job.

## Start

1. Get the design: a Figma link, screenshots, a URL or code. If none is given, ask for it.
2. Read `../design-prodigy/references/shared.md`, [references/ux-checks.md](references/ux-checks.md) and the project's progress together. Resume if a check has started.
3. Look at each screen in scope once. For more than about eight screens, agree the main flow and check that.

## Check all six steps in one pass

1. Check every item against the actual screens. Result: **Pass**, **Fix**, **Ask** or **Test** (only real users can answer), or **N/A**.
2. Send one report with a part per step, like this. List passes by ID only and leave out N/A.

   ```
   Step 3 of 6: Home screen
   Pass: H1, H4
   Fix:
   - H5 Navigation is hidden behind a menu on desktop (Home). Show the four main links.
   Ask: H2, because I don't know the brand's trust signals
   ```
3. Every Fix names the screen, the problem and a concrete change. "Improve hierarchy" is not a fix.
4. After the report, ask the open questions together, the most important four at most, with suggested answers, and what to do with the fixes: apply all, choose, or leave.
5. Save the results.

If the user says "step by step", stop and ask after each step instead.

## Applying fixes

Work in a copy beside the original, change only what was agreed, and look at the result again before marking it fixed.

## Finish

Order the fixes by severity (critical, serious, minor). Name what needs testing with people and what was changed. Offer the UI checklist next.
