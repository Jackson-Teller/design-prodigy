# Design Prodigy

A design partner for Claude. Ask for "design prodigy", or go straight to a part:

| Command | What it does |
|---|---|
| `/design-prodigy:design-prodigy` | Runs a whole project, or picks the right part |
| `/design-prodigy:ux-research` | Does the research and adds the findings to your file |
| `/design-prodigy:ux-checklist` | Checks the UX in six steps, then asks you what to fix |
| `/design-prodigy:ui-design` | Asks you the decisions in three short rounds, then creates the design |
| `/design-prodigy:mobile-app-ui` | Designs phone app screens with you, using patterns from about 45 real apps |
| `/design-prodigy:motion` | Makes things move: interface motion, Lottie, GIFs and short films, with the right tool from 14 libraries |
| `/design-prodigy:ui-checklist` | Checks the visual design in six steps |
| `/design-prodigy:organize` | Organizes a Figma file with the Organize kit |

## Install in Claude Code

```
/plugin marketplace add Jackson-Teller/design-prodigy
/plugin install design-prodigy@design-prodigy
```

Update later with `/plugin marketplace update design-prodigy`.

Figma work needs the Figma plugin and a Figma account that can open the Organize library.

Projects are saved in `design-prodigy/<project>/` in your working folder, so you can close Claude and say "continue".

## Use fewer tokens

- Say "you decide" to skip the questions.
- Name the screen: "only the home screen".
- Start a new chat for each stage and say "continue <project>". Your answers are saved.
- Prefer one question or one step at a time? Say "one question at a time" or "step by step".

## Credits

The motion skill draws on the documentation of 14 open source libraries, listed with links in `skills/motion/references/tools.md`. None of their code is included.

The checklists cover the same topics as Supercharge Design's UX Research, UX and UI checklists (supercharge.design), reworded, with notes on how to check. For the originals, go to their site.
