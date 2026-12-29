---
name: ux-research
description: "Read this FIRST for any UX or user research: competitor analysis, personas, interview or survey questions, card sorts, usability test plans, analysis of transcripts or data, or finding out what users need. Does the research and writes the findings."
---

# UX Research

Do the research, not just a plan for it. Follow `../design-prodigy/references/shared.md`.

## 1. Agree the goal

Ask only what you cannot find out, in one round: the product and its users, the decision this research must support, what exists already (data, interviews, a Figma file), and the deadline. Use the question tool with suggested answers if there is one.

## 2. Choose methods

Read [references/research-checklist.md](references/research-checklist.md). Choose methods with its table, say why in a line each, and let the user confirm.

What you can and cannot do yourself:

| You do it now | You prepare it, real people must take part |
|---|---|
| Secondary research with web search | Interviews: screener, invitation, discussion guide |
| Competitive analysis | Surveys: questions, logic, sample size |
| Heuristic review of competitors | Card sorting and tree tests: cards, tree, tasks |
| Analysis of transcripts, survey exports, analytics | Usability tests: tasks, script, note sheet; A/B tests: hypothesis, metric, sample size |

Never simulate participants or write quotes nobody said. A persona without interviews behind it is labelled "Assumption, not tested".

## 3. Do the work

- Agree the depth first if it is open: quick (about 5 sources, 3 competitors) is the default; deep only when asked.
- Work through the planning checks first, then the checks for each chosen method. Skip methods that were not chosen.
- Give every fact a source link and date. Prefer primary sources, and note where sources disagree.
- Competitive analysis: a matrix of direct and indirect competitors against the features that matter to the goal, then what each does well, does badly, and what gap that leaves.

## 4. Summarise

Write `research.md` in this order:

1. **Answer**: what the research says about the decision, in three sentences or fewer
2. **Findings**: each with evidence, confidence (high, medium, low) and severity (critical, serious, minor)
3. **Users**: needs, goals, fears, context
4. **What this means for the design**
5. **Not known yet**, and how to find out
6. **Sources**
7. **Checklist**: result per check ID

## 5. Add it to the file

If there is a Figma file, add a "Research" page with the kit in `../organize/references/kit.md`: a header, one Documentation page for the summary, and Sticky Notes for the main findings (Reference), open questions (Question) and what to do (Decision). Build it in one or two calls. Touch only this page; organizing the rest of the file needs its own request.

Finish by showing the answer and the open questions, then ask whether to move on to UI design.
