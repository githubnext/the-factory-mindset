---
name: cracktro-refresh-eat-the-toil
description: Story dossier and refresh plan for the "Developers get 17% creative time. Agents eating chores could double it." slide; snapshot of an external survey, nothing to recompute from gh-aw.
---

# Refresh "Developers get 17% creative time. Agents eating chores could double it."

Snapshot, not live. Every number is quoted from one external study, not measured from gh-aw: Kumar, Goel, Zimmermann,
Houck, Ashok and Bansal, *Time Warp: The Gap Between Developers' Ideal vs Actual Workweeks in an AI-Driven Era*, ICSE
SEIP 2025, <https://arxiv.org/abs/2502.15287>. Population: 484 Microsoft developers in India and the US. Window: survey
fielded June to July 2024. Baseline: the same developers' self-reported actual week versus the ideal week they described.

To refresh, reopen the paper (cite the arXiv version you read) and recheck:

1. Actual workweek shares: coding about 11%, architecting and design about 6% (sum about 17%).
2. Ideal workweek shares: coding about 20%, architecting and design about 15% (sum about 35%).
3. Table IV open-answer counts for tasks to automate: documentation 82, environment setup and maintenance 66, writing and
   maintaining tests 60, task tracking and backlog 47, security and compliance 40, incident and customer issue
   management 38; also communication 33, deployment 26, code review 25, infrastructure monitoring 23.

Update `cracktro/deck/eat-the-toil.js` (`ACTUAL`, `IDEAL`, the Show the math steps) and the slide's Reading if any value
moves. The agent eating three tiles per chore is an illustrative projection (labelled on stage); it is not refreshed.

## Story

```json story
{
  "id": "eat-the-toil",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["https://arxiv.org/abs/2502.15287 (Time Warp, ICSE SEIP 2025)", "The Factory Mindset.pptx"],
    "problem": "Developers spend most of their week on work other than coding and design, much of it chores they would hand off.",
    "outcome": "Viewers see that creative time is about 17% of the week today, and that agents eating the chores developers want automated could take it toward the roughly 35% they asked for.",
    "mechanism": "Scheduled agentic workflows take recurring chores such as docs, environment setup, tests, task tracking, security and incidents off developers' plates.",
    "beneficiaries": "Developers and engineering leaders deciding what to automate first.",
    "success": ["A viewer can sketch a small blue block in a grey week, eaten up to twice its width", "A viewer can say 17% is self-reported and the doubling is a projection"],
    "questions": ["What do the subscriptions buy the people in the factory?", "How much creative time do developers get today, and how much do they want?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Remade from a waffle plus six chore bars and two big numbers into a hero waffle; chore counts moved to Show the math; doubling labelled as a projection" }
    ]
  },
  "evidence": [
    { "id": "ev-actual", "level": "context", "claim": "In the self-reported actual workweek of 484 surveyed Microsoft developers, coding was about 11% and architecting and design about 6%.", "source": "https://arxiv.org/abs/2502.15287" },
    { "id": "ev-ideal", "level": "context", "claim": "In the ideal workweek the same developers described, coding was about 20% and architecting and design about 15%.", "source": "https://arxiv.org/abs/2502.15287" },
    { "id": "ev-chores", "level": "context", "claim": "Table IV: documentation (82), environment setup (66), tests (60), task tracking (47), security and compliance (40) and incidents (38) lead the open answers naming tasks to automate.", "source": "https://arxiv.org/abs/2502.15287" }
  ],
  "narrative": {
    "patterns": ["transformation", "unfinished"],
    "thesis": "Developers get about 17% creative time today; agents eating the chores they most want automated could take it toward the roughly 35% they asked for, and that is not a ceiling.",
    "structure": "aristotelian",
    "techniques": ["extended-metaphor", "specificity", "callback"],
    "limits": ["External study, not a gh-aw measurement", "Self-reported shares, rounded", "The eating is an illustrative projection: three tiles per chore is not a measured saving", "The survey counts who named each chore, not hours spent on it, so it cannot show that automating these chores frees 18% of the week."],
    "beats": [
      { "assertion": "Creative work is about 17% of a developer's week.", "visual": "A 5 by 20 waffle fills column by column; 17 tiles are blue; Actual week, self-reported, about 17%.", "evidence": ["ev-actual"] },
      { "assertion": "Agents eating the chores developers want automated could double it.", "visual": "A chomping agent eats eighteen grey tiles to a clean seven-column edge: Ideal week they asked for, about 35%, about 2x, labelled projection.", "evidence": ["ev-ideal", "ev-chores"] },
      { "assertion": "35% is what they asked for, not the limit.", "visual": "The agent stays parked facing the next column, outlined: more chores to eat.", "evidence": ["ev-chores"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Two stacked bars", "metaphor": "none",
      "mechanics": "Actual and ideal week as two 100% stacked bars with a bracket on the creative share",
      "scores": { "intent": 2, "mapping": 1, "evidence": 3, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["stacked-bar"], "composition": "juxtaposed", "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 7, "name": "Waffle plus chore menu", "metaphor": "chore menu checked off beside a week",
      "mechanics": "Waffle beside six chore bars and two big numbers, the previous build",
      "scores": { "intent": 3, "mapping": 2, "evidence": 3, "surprise": 2, "comprehension": 2, "originality": 2, "feasibility": 3 },
      "visual": { "techniques": ["unit-chart", "bar-chart", "big-number"], "composition": "juxtaposed", "animation": "playhead",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 2, "accessibility": 2, "originality": 2, "performance": 3 } }
    },
    {
      "stars": 11, "selected": true, "name": "Hero waffle, agent eats to double", "metaphor": "agent eating a week of chores",
      "mechanics": "One full-width waffle of the week fills column by column; a chomping agent eats grey chore tiles until the blue creative block doubles to a clean seven-column edge, then parks facing the next column",
      "rationale": "Width now encodes the share, so doubling reads as twice the width at thumbnail size; it beats the 7-star build on focus because the chore bars, which competed, move to Show the math, and the projection is labelled where it happens.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 3, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["unit-chart", "big-number", "illustration"], "composition": "single", "animation": "playhead",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    }
  ],
  "metaphor": {
    "world": "agent eating a week of chores",
    "mapping": [
      { "source": "one tile", "target": "one percent of a workweek" },
      { "source": "blue tiles", "target": "creative work: coding and design" },
      { "source": "grey tiles the agent eats", "target": "chores developers want automated" },
      { "source": "agent parked at the next column", "target": "more chores still to automate" }
    ],
    "mechanics": [
      "visualization: unit chart, one tile per percent, filled column by column so width is share",
      "animation: a chomping agent walks the grid and turns eaten tiles into reclaimed creative time",
      "revelation: the ideal-week edge and about 2x land only when the agent reaches seven columns"
    ]
  },
  "layout": "Measured chart that animates into evidence",
  "interaction": "Self-running, no presses; Show the math opens sources and chore counts.",
  "band": { "id": "steady", "role": "closes The Steady Factory: what the subscriptions buy the people" },
  "reconsider": ["Reopen if a newer version of the paper changes the shares or Table IV counts.", "Reopen if gh-aw measures time saved directly; then replace the projection with that measurement."],
  "spatial": {
    "candidate": false,
    "reason": "Each cell is one percent, so cells must stay equal in size and countable. A tilted grid would make near cells look larger than far ones."
  },
  "visualization": {
    "engines": { "considered": ["plot", "hierarchy"], "reason": "The question is what share of a week is creative time. A bar plot is accurate but passive, and a hierarchy would add levels the survey shares do not need. A 100-cell waffle keeps percentages countable while the agent eats cells." },
    "takeaway": "Developers get about 17% creative time; agents eating chores could double it toward the 35% they asked for.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions, not gh-aw internals.",
    "data": "Kumar et al. 2025 survey shares and Table IV counts (snapshot); the eating is an illustrative projection.",
    "intent": ["part-to-whole", "comparison"],
    "patterns": ["transformation"],
    "inventory": "#the-steady-factory uses two funnels, #subscriptions-to-goodness a bar stack and a 144 dot grid; a full-width percent waffle eaten by an agent differs from both."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 2, "grounding": 3, "significance": 3, "metaphor": 3, "delight": 3, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the waffle the doubling is just two numbers; the width makes it visible.",
      "substitution": "PASS: 17% and 35% and the chore counts are the cited survey's; nothing invented.",
      "causality": "PASS: the doubling is labelled a projection on stage, in notes and in Show the math; no causal saving is claimed as measured.",
      "diversity": "PASS: only percent waffle with an eating agent in the deck.",
      "encoding": "PASS: one tile per percent, column-major so width is share; reclaimed tiles visually distinct (lighter, checked) from measured creative tiles."
    }
  }
}
```
