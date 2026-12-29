# Saving progress

Keep one folder per project in the user's working folder: `design-prodigy/<project-name>/`. If the working folder is the user's home folder, use `Documents/design-prodigy/<project-name>/`. Never save projects inside the plugin's own repository, because that is public. If the project folder exists, read `progress.md` in it before doing anything and do not repeat finished work.

| File | Holds |
|---|---|
| `progress.md` | Project, Figma link, current stage and step, what is done, what is next, open questions |
| `research.md` | Research plan, sources, findings |
| `decisions.md` | Every design decision: the question, the answer, the date, who chose (user or default) |
| `ux-checklist.md`, `ui-checklist.md` | One line per check ID: result and note |

Update the file right after each step or answer, not at the end; a session can stop at any time.

If there is no file access (for example a chat on claude.ai), keep the same content in a document or file the user can download, and tell them to bring it to the next session.

`progress.md` template:

```markdown
# <Project>
- Figma: <link or none>
- Stage: research | ui-design | ux-checklist | ui-checklist | organize
- Step: <e.g. UX step 3 of 6>
- Updated: <date>

## Done
## Next
## Open questions
```
