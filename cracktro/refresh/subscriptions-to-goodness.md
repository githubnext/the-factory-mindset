---
name: cracktro-refresh-subscriptions-to-goodness
description: Recheck the one measured count (gh-aw workflows on a daily schedule) on the "Daily small PRs overtake one giant PR." slide.
---

# Refresh "Daily small PRs overtake one giant PR."

The month chart (one giant PR block and a daily small-PR tile stack, both decaying at the same rate) is **illustrative**, labelled on stage; nothing
in it is measured. The one measured value is the count of gh-aw workflows with a daily schedule, shared with
`#week-of-daily-runs`.

## Measured value

| Value | Source | Population | Window | Snapshot |
|---|---|---|---|---|
| 144 workflows | `github/gh-aw` `.github/workflows/*.md` whose front matter schedule starts with `daily` | one repository's workflow fleet | point in time | 2026-11-17 (pinned gh-aw cracktro data @030f5fb) |

A 15 Dec 2026 re-measure found 146 (not material; the stage keeps the snapshot so it agrees with `#week-of-daily-runs`).

## Update and validate

Recount with `cracktro/refresh/week-of-daily-runs.md` (its helper prints `workflows`). If the count changes, update
`N_DOTS` (the marks), the `144` label, source line, evidence `note` and notes in `cracktro/deck/subscriptions-to-goodness.js`, and
Summary, Captions and Reading in `cracktro/slides/subscriptions-to-goodness.md` together, keeping both slides in step.

```sh
node --check cracktro/deck/subscriptions-to-goodness.js
node .agents/skills/cracktro/card/finish.mjs subscriptions-to-goodness --shared --story cracktro/refresh/subscriptions-to-goodness.md
```

## Story

```json story
{
  "id": "subscriptions-to-goodness",
  "workflows": [
    "gh-aw-daily-workflows"
  ],
  "status": "measured",
  "intent": {
    "source": "inferred",
    "provenance": [
      "cracktro/refresh/week-of-daily-runs.md",
      "github/gh-aw docs/src/content/docs/reference/schedule-syntax.md @030f5fb"
    ],
    "problem": "Once agents run on a schedule, teams are tempted to ship one giant agent PR that fixes everything once.",
    "outcome": "They instead give each chore a scheduled workflow that ships one small, reviewable PR a day.",
    "mechanism": "A gh-aw workflow with schedule: daily runs every day on its own and proposes a small change through a pull request.",
    "beneficiaries": "Maintainers and reviewers who absorb agent output.",
    "success": [
      "Viewers can say why a steady stream of small daily PRs beats one big PR even though every PR decays, and that gh-aw already runs 144 daily schedules."
    ],
    "questions": [
      "What do I ship on the timetable?",
      "Does anyone actually run that many daily workflows?"
    ],
    "evolution": [
      {
        "when": "2026-12-21",
        "change": "Remade: two stacked takeaways and an unsourced 'many' became a decay bar vs unit stack plus the measured 144."
      },
      {
        "when": "2026-12-21",
        "change": "Round 2: one idea. Every PR now decays at the same rate (old tiles fade too), the stack plateaus instead of compounding forever, and 144 became a subordinate anchor labelled schedules, not merged PRs."
      },
      {
        "when": "2026-12-30",
        "change": "Thirty dashed bars became one melting block, callouts were cut to four, and the month now shrinks and dims so the measured 144 has the last frame to itself."
      }
    ]
  },
  "evidence": [
    {
      "id": "sched",
      "level": "mechanism",
      "claim": "A daily schedule converts to a scattered cron, so each daily workflow runs every day on its own.",
      "source": "github/gh-aw docs/src/content/docs/reference/schedule-syntax.md L12-L15 @030f5fb"
    },
    {
      "id": "count",
      "level": "activity",
      "claim": "144 gh-aw workflows run on a daily schedule.",
      "value": "144 workflows",
      "source": "gh-aw .github/workflows front matter (gh-aw cracktro #week-of-daily-runs data)",
      "window": "point in time",
      "snapshot": "2026-11-17",
      "uncertainty": "a 15 Dec 2026 re-measure finds 146; counts schedules, not merged pull requests; not every daily workflow opens a pull request every day"
    }
  ],
  "narrative": {
    "patterns": [
      "accumulation",
      "trade-off"
    ],
    "thesis": "Every PR decays; a daily schedule keeps refilling, so small daily PRs overtake one giant PR and hold steady. gh-aw runs 144 daily schedules.",
    "structure": "reversal",
    "techniques": [
      "juxtaposition",
      "specificity"
    ],
    "limits": [
      "The month chart is illustrative: decay rate (e^(-age/7)), one-off size (16 small PRs) and the day-nine crossover are not measured.",
      "The crossover depends on the chosen size: under the same decay a giant PR worth 30, 60 or 100 small PRs is overtaken on day 13, 17 or 20; cumulative value breaks even on day 22 in the drawn case.",
      "The count is workflows with a daily schedule, not pull requests merged.",
      "One repository's fleet."
    ],
    "beats": [
      {
        "assertion": "A giant PR lands big on day one, then its value melts.",
        "evidence": [
          "sched"
        ],
        "visual": "one tall orange block on day one whose top edge sinks with the days, Melts toward zero"
      },
      {
        "assertion": "Small daily PRs decay at the same rate, but the schedule refills them, so they overtake and hold steady.",
        "evidence": [
          "sched"
        ],
        "visual": "blue stack gains one full tile a day while older tiles thin and fade; Day 9: overtaken; Small daily PRs hold steady"
      },
      {
        "assertion": "gh-aw already runs 144 daily schedules.",
        "evidence": [
          "count"
        ],
        "visual": "the month shrinks and dims; a very large 144 over 144 small plateau marks (one per daily schedule), labelled schedules, not merged PRs, with Show evidence"
      }
    ]
  },
  "concepts": [
    {
      "stars": 9,
      "name": "Same decay, one refill: melting spike vs plateau stack",
      "metaphor": "none",
      "mechanics": "One orange block (one giant PR) melts day by day while a blue stack in front gains a full tile and thins its older tiles by the same decay; they cross on day nine and the stack plateaus; then the month dims and 144 plateau marks count the real fleet.",
      "selected": true,
      "rationale": "Beats the round-1 compounding stack because the encoding is fair (both lanes decay identically), so the plateau is an honest result rather than an assumption; keeps one idea by demoting 144 to a labelled anchor in the same tile glyph; beats the doorstep and leaky tanks because the tap/funnel image is already used by #the-steady-factory.",
      "scores": {
        "intent": 3,
        "mapping": 3,
        "evidence": 3,
        "surprise": 2,
        "comprehension": 3,
        "originality": 2,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "unit-chart",
          "area-chart",
          "big-number"
        ],
        "composition": "superposed",
        "animation": "playhead",
        "scores": {
          "perception": 3,
          "accuracy": 3,
          "memorability": 2,
          "accessibility": 3,
          "originality": 2,
          "performance": 3
        }
      }
    },
    {
      "stars": 5,
      "name": "Two lanes on a calendar",
      "metaphor": "none",
      "mechanics": "One-off decay bars above five rows of daily tiles, with a text peak naming many daily workflows.",
      "scores": {
        "intent": 2,
        "mapping": 2,
        "evidence": 1,
        "surprise": 1,
        "comprehension": 2,
        "originality": 1,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "unit-chart",
          "bar-chart"
        ],
        "composition": "juxtaposed",
        "animation": "playhead",
        "scores": {
          "perception": 2,
          "accuracy": 2,
          "memorability": 1,
          "accessibility": 2,
          "originality": 1,
          "performance": 3
        }
      }
    },
    {
      "stars": 11,
      "name": "Two leaky tanks",
      "metaphor": "a bucket dumped once into a leaky tank vs a tap dripping into an identical leaky tank",
      "mechanics": "Same holes leak both tanks; the dumped tank drains empty, the tapped tank settles at a steady level.",
      "scores": {
        "intent": 3,
        "mapping": 3,
        "evidence": 1,
        "surprise": 2,
        "comprehension": 3,
        "originality": 1,
        "feasibility": 2
      },
      "visual": {
        "techniques": [
          "illustration"
        ],
        "composition": "juxtaposed",
        "animation": "staged-transition",
        "scores": {
          "perception": 3,
          "accuracy": 2,
          "memorability": 2,
          "accessibility": 2,
          "originality": 1,
          "performance": 2
        }
      }
    },
    {
      "stars": 9,
      "name": "Decay bar vs compounding stack, plus 144 dots",
      "metaphor": "none",
      "mechanics": "Per day, a shrinking pink bar sits beside a green stack that gains one tile; the two cross; then 144 measured dots fill a grid.",
      "scores": {
        "intent": 3,
        "mapping": 2,
        "evidence": 3,
        "surprise": 2,
        "comprehension": 3,
        "originality": 2,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "unit-chart",
          "bar-chart",
          "big-number"
        ],
        "composition": "juxtaposed",
        "animation": "playhead",
        "scores": {
          "perception": 3,
          "accuracy": 3,
          "memorability": 2,
          "accessibility": 3,
          "originality": 2,
          "performance": 3
        }
      }
    },
    {
      "stars": 11,
      "name": "Subscription box doorstep",
      "metaphor": "daily delivery boxes piling on a doorstep vs one giant crate rotting",
      "mechanics": "A giant crate arrives once and crumbles while small boxes land every morning and stack into a wall, 144 doorsteps zooming out.",
      "scores": {
        "intent": 2,
        "mapping": 2,
        "evidence": 1,
        "surprise": 3,
        "comprehension": 2,
        "originality": 3,
        "feasibility": 1
      },
      "visual": {
        "techniques": [
          "illustration",
          "unit-chart"
        ],
        "composition": "single",
        "animation": "staged-transition",
        "scores": {
          "perception": 2,
          "accuracy": 1,
          "memorability": 3,
          "accessibility": 2,
          "originality": 3,
          "performance": 1
        }
      }
    }
  ],
  "metaphor": {
    "world": "none"
  },
  "layout": "custom: same-decay melting block vs plateau unit stack; the month then dims beside a large measured count",
  "interaction": "none",
  "band": {
    "id": "steady",
    "role": "Answer #freight-not-race-cars (what ships on the timetable) before #eat-the-toil says what subscriptions buy people."
  },
  "spatial": {
    "candidate": false,
    "reason": "The crossover between the spike and the plateau is a height comparison at the same date. Depth would hide one series behind the other."
  },
  "visualization": {
    "engines": { "considered": ["dynamics", "plot"], "reason": "Stock with decay and refill is a dynamics question, but one closed-form decay rule applied to every PR is sufficient. Its values are drawn as a time chart so spike and plateau share one scale." },
    "takeaway": "Every PR decays; a daily schedule keeps refilling, so small daily PRs overtake one giant PR and hold steady.",
    "audience": "Universe developers and engineering leaders who know PRs and Actions, not gh-aw internals.",
    "data": "Illustrative month (labelled, one decay rule for every PR) plus one measured anchor: 144 daily schedules, snapshot 2026-11-17.",
    "intent": [
      "temporal",
      "comparison"
    ],
    "patterns": [
      "contrast",
      "accumulation"
    ],
    "inventory": "#the-steady-factory uses two funnels (burst vs drip tap), so tanks/taps were rejected; #week-of-daily-runs uses a midnight tower that scatters into an hourly skyline. This slide is the only same-decay spike-vs-plateau chart."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": {
      "intent": 3,
      "mechanism": 2,
      "grounding": 2,
      "significance": 2,
      "metaphor": 2,
      "delight": 2,
      "visual": 3,
      "originality": 2,
      "honesty": 3,
      "coherence": 3
    },
    "tests": {
      "removal": "Without the shared decay rule the chart would assume small PRs never age; fading old tiles make the plateau an honest consequence.",
      "substitution": "A 144-dot grid beside the month read as a second idea; a one-line ribbon labelled schedules, not merged PRs, anchors without competing.",
      "causality": "No impact claimed; the month is illustrative and the count is activity only.",
      "diversity": "Calendar lanes, decay-vs-stack chart and doorstep illustration are three different compositions.",
      "encoding": "Length on a shared baseline for value still paying off; each small PR's tile height and opacity shrink by the same e^(-age/7) as the giant bar; one ribbon tile per daily schedule."
    }
  },
  "reconsider": [
    "The daily-workflow count changes materially.",
    "A measured PR-merge series per scheduled workflow becomes available to replace the illustrative month."
  ]
}
```
