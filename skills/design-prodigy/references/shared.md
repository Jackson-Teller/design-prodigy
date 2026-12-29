# Shared rules

## Spend few tokens
Every turn re-sends the whole chat, and images are large. So:
- Ask in rounds, up to four related questions at once. Never ask what the files already answer.
- Read files in one parallel batch, only the ones this task needs, once each.
- Pictures: one per screen, at normal size, when it is finished; one more after a visual fix. Never a whole board or page.
- Build related screens in one call. Fix only the broken part; do not rebuild.
- Read Figma structure as names, IDs and counts first, then details of the few nodes that matter.
- Keep replies short: result, open questions, next step. Do not repeat the brief or list what went well.
- No subagents unless the user asks.
- When a stage is done, save, then suggest a new chat with "continue <project>". A fresh chat costs far less than a long one.

## Progress
Folder: `design-prodigy/<project>/` in the working folder; from the home folder use `Documents/design-prodigy/<project>/`. Never inside this plugin's repository, which is public.
- `progress.md`: Figma link, stage, step, done, next, open questions. At most 30 lines. Read it first, and do not repeat finished work.
- `decisions.md`: one line per decision, marked user or default.
- `research.md`, `ux-checklist.md`, `ui-checklist.md`: results.

**A single screen or a quick one-off needs no project folder**: do not look for one or make one. Use it when the work has several stages or screens, or the user says "continue".

Save once per round of answers and once per finished step. Without file access, give the user the content to keep.

## Taste
The project's brand, system or a direct answer wins over these.
- Flat: separate with fill and space, not outlines, shadows or glows. Thin row dividers in tables, menus and settings lists are fine.
- Neutral ground, one accent with a job. No decorative gradients. No monospaced fonts.
- Radius from what exists; no default pill buttons. Mobile: buttons 44, title 24, body 15.
- Charts thin, labelled, plain, and not like controls. Real content or a named image slot.
- Variations are different ideas, not recolours or moved headings. Borrow a reference's feel, not its layout.
- Labels are 1 to 3 everyday words. Each fact once per screen.

## Figma
- Load `figma:figma-use` before writing. Use attached libraries and icons; no look-alikes.
- Plain frames; new components only when asked. New versions go beside the original.
- When fixing a design, keep the flow and every word; list wording problems separately.
- Leave trash, archive and AI attempts alone.
