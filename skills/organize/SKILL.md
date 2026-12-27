---
name: organize
description: Organizes a Figma file with the owner's Organize kit - page order, cover, readme, section headers, titles, statuses, sticky notes, documentation and an archive. Use when the user asks to organize, tidy, clean up or structure a Figma file, add a cover, headers or statuses, or mentions the Organize kit or plugin. Do not reorganize a file unless asked.
---

# Organize

Kit file: https://www.figma.com/design/ZtqIIQLalTKFem6oegpNkA/Organize

Run this only on request. Moving things in someone's file is disruptive, so nothing is deleted and the plan is agreed first.

## 1. Look

Needs the Figma connection. Load `figma:figma-use`. Read [references/kit.md](references/kit.md) for component keys, properties and known problems. List pages, top-level frames, sizes, positions and overlaps, and look at screenshots of crowded pages.

## 2. Plan and ask

Show the plan and get a yes:

- Page order. Default: Cover, Overview, Research, Inspiration, Wireframes, Design, Components, Archive. Keep the user's page names where they work, and add no empty pages.
- What goes to which page and into which group
- What goes to Archive
- Status per page: Idea, Exploring, In Progress, Paused, Done or Shipped. Ask; do not guess.
- Cover details: project name, one-line description, type, version, timeline

## 3. Do it

1. Save a version of the file first if the tool allows it. Otherwise ask the user to add one in Figma's version history.
2. Create and order pages, then move whole frames. Never change what is inside them.
3. Each page gets one Large Design Section Header at the top with title, status, version and date. Each group gets a Title. Small headers go above single screens.
4. Lay groups out in rows with even gaps: about 200 px between frames and 400 px between groups. Nothing overlaps.
5. Use Sticky Notes for decisions, questions and to-dos that already exist, and Documentation for longer notes. Do not invent decisions.
6. Old versions, strays and duplicates go to Archive, still labelled. Delete nothing.
7. Moving a main component to another page keeps its instances linked. Do not copy and delete it.

## 4. Check

Count the frames before and after; the numbers must match. Look at a screenshot of each changed page for overlaps, cut-off text and wrong theme colours. Save progress (`../design-prodigy/references/progress.md`) and tell the user what moved, in a short list.
