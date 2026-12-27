---
name: ux-research
description: "Read this FIRST for any UX or user research. Plans and does the research: goals, secondary research, competitive analysis, screeners, interview guides, surveys, card sorts, usability and A/B test plans, analysis of real transcripts and data, and a findings report added to the project and its Figma file. Use whenever the user asks for UX research, user research, competitor analysis, personas, interview or survey questions, a research plan, or wants to know what users need before designing."
---

# UX Research

Do the research, not just a plan for it. Save as you go, following `../design-prodigy/references/progress.md`.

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

If there is a Figma file, add a "Research" page and lay out the findings with the kit from the `design-prodigy:organize` sub-skill: a header, a Title per group, a Documentation page for the summary, and Sticky Notes for findings (Reference), open questions (Question) and what to do (Decision). Touch only this page; organizing the rest of the file needs its own request.

Finish by showing the answer and the open questions, then ask whether to move on to UI design.
