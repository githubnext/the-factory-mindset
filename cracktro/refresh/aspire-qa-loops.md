---
name: cracktro-refresh-aspire-qa-loops
description: Verify the Value tab replay in one Aspire DevOps QA run against the generated pull request and run-pinned workflow.
---

# Refresh "The agent traced a 14 s call to slow query planning and cut it to 2 s."

This is a fixed case, not a rolling benchmark. Snapshot: 16 Dec 2026. Keep the run, pull request,
workflow revision and measurements together. Do not substitute the latest run or rerun the workload.

## Workflows mined

| Workflow file | Repo | Role in the slide | Signal mined |
|---|---|---|---|
| `.github/workflows/aspire-devops-qa.md` | `githubnext/gh-cao` | Scheduled dashboard QA | Matched first try and replay in the generated draft, then merge |

## Sources and queries

On 5 Dec 2026 (UTC), [run 47544624442](https://github.com/githubnext/gh-cao/actions/runs/47544624442)
started at 16:53, [githubnext/gh-cao#22229](https://github.com/githubnext/gh-cao/pull/22229) opened at
17:34 and merged at 18:01. Verify with read-only GitHub CLI calls:

```sh
gh api repos/githubnext/gh-cao/actions/runs/47544624442 --jq '{event,run_started_at,head_sha}'
gh api repos/githubnext/gh-cao/pulls/22229 --jq '{created_at,merged_at,html_url}'
gh api repos/githubnext/gh-cao/pulls/22229 --jq .body
```

Check the PR footer for `aspire-devops-qa` and the run link. At the run's `head_sha`, verify the
[half-hour schedule and open-PR gate](https://github.com/githubnext/gh-cao/blob/313aa847e0ee852643f41f9860ed96d703dba7f7/.github/workflows/aspire-devops-qa.md#L5-L12),
[browser, telemetry and restart instructions](https://github.com/githubnext/gh-cao/blob/313aa847e0ee852643f41f9860ed96d703dba7f7/.github/workflows/aspire-devops-qa.md#L169-L279)
and [local stack](https://github.com/githubnext/gh-cao/blob/313aa847e0ee852643f41f9860ed96d703dba7f7/docs/aspire.md#L6-L29).
The dashboard, Go server, collector and PostgreSQL are real; the GitHub API supplies synthetic data.
Azure is an example of where a client/server app could be hosted, not the environment of this run.
Four iterations is a workflow **limit**, not a count of attempts.

## Read the measurement

- Use the PR's **Before** and **After** ranges for the same four concurrent `/api/v1/query` calls
  on `#page-value`: 13.4–14.5 s each, then about 2.0–2.2 s each after restart. Do not sum the durations,
  infer a median or substitute the raw span durations. No failed API requests or error spans were reported.
- **Located by**: PostgreSQL child spans took 12.8–13.5 s. `EXPLAIN ANALYZE` separated planning from
  execution. **Telemetry**: planning one captured statement took 8,028 ms unbounded and 659 ms at
  inline depth 6. These are not the API timings.
- **Test** names the regression test. **Validation** says only Value was replayed. This is one
  agent-reported local measurement, not a production result or a full retest of every page.

## Update and validate

If the PR is edited, check that it still supports the comparison. Update `cracktro/deck/aspire-qa-loops.js`
(ranges, step descriptions, notes, Show evidence PR lines 7–9 and workflow lines 269–273), the matching
section of `cracktro/slides.md` (including Reading and Captions) and the Story below together. If the
paired replay can no longer be verified, retire the example rather than filling gaps with estimates.

```sh
node --check cracktro/deck/aspire-qa-loops.js
node .agents/skills/cracktro/scaffold.mjs --reading
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank cracktro/refresh/aspire-qa-loops.md
node .agents/skills/cracktro/refresh/evidence.mjs
node .agents/skills/cracktro/verify/slide.mjs aspire-qa-loops --diagnose --out .cracktro-work/aspire-qa-loops
```

If the evidence parser mistakes the `evidence` music key in `deck.js` for an excerpt, compare both
excerpts directly with the PR and pinned workflow. Check the first range stays visible through the
diagnosis and replay and that the source clears the navigation controls.

## Story

```json story
{
  "id": "aspire-qa-loops",
  "workflows": [
    "aspire-devops-qa"
  ],
  "status": "measured",
  "intent": {
    "source": "frontmatter",
    "provenance": [
      "githubnext/gh-cao@313aa847 .github/workflows/aspire-devops-qa.md:2-12,169-279"
    ],
    "problem": "An API call can succeed while the user waits fourteen seconds.",
    "outcome": "A reviewer gets a fix with a matched replay and a regression test.",
    "mechanism": "Inside GitHub's scheduled run, use a browser as a virtual user, trace the delay, fix it, restart and repeat the task.",
    "beneficiaries": "Dashboard users and maintainers reviewing a proposed fix.",
    "success": [
      "The same Value calls finish sooner on replay."
    ],
    "questions": [
      "What did the virtual user encounter?",
      "How did the agent check its fix before review?"
    ],
    "evolution": []
  },
  "evidence": [
    {
      "id": "loop",
      "level": "mechanism",
      "claim": "GitHub schedules QA unless another QA PR is open. The agent checks telemetry and repeats the task after restart.",
      "source": "githubnext/gh-cao@313aa847 .github/workflows/aspire-devops-qa.md:5-12,169-279 and docs/aspire.md:6-29"
    },
    {
      "id": "run",
      "level": "activity",
      "claim": "Scheduled QA produced a draft that merged with a regression test.",
      "source": "githubnext/gh-cao Actions run 47544624442 and PR #22229",
      "value": "16:53 start, 17:34 open, 18:01 merge UTC",
      "window": "5 Dec 2026",
      "snapshot": "16 Dec 2026"
    },
    {
      "id": "trace",
      "level": "outcome",
      "claim": "PostgreSQL child spans led to a planning bottleneck despite successful requests.",
      "source": "githubnext/gh-cao#22229 Located by and Telemetry",
      "value": "12.8–13.5 s child spans; planning 8,028 to 659 ms for one captured statement",
      "window": "5 Dec 2026",
      "snapshot": "16 Dec 2026"
    },
    {
      "id": "replay",
      "level": "outcome",
      "claim": "The same four concurrent calls finished sooner after restart.",
      "source": "githubnext/gh-cao#22229 Before, After and Validation",
      "value": "13.4–14.5 s to about 2.0–2.2 s per call",
      "window": "5 Dec 2026",
      "snapshot": "16 Dec 2026",
      "uncertainty": "One local run with synthetic data. Only Value was replayed."
    }
  ],
  "narrative": {
    "patterns": [
      "discovery",
      "transformation"
    ],
    "thesis": "Inside one QA run the agent traced a 14 s call to 7.9 s of planning for a query that ran in 8 ms, fixed it and replayed the same calls in about 2 s before review.",
    "structure": "recognition",
    "techniques": [
      "juxtaposition",
      "specificity",
      "callback"
    ],
    "limits": [
      "One local synthetic workload, not production.",
      "The PR reports ranges, not paired raw samples for every attempt."
    ],
    "beats": [
      {
        "assertion": "A virtual user found a 14-second wait without a failed call.",
        "evidence": [
          "loop",
          "replay"
        ],
        "visual": "One orange bar for a Value-tab call runs 13.4 s solid with a faint end to 14.5 s; below it the question: where did 14 s go?"
      },
      {
        "assertion": "The trace put the time in deciding how to run a query (planning), not in running it.",
        "evidence": [
          "trace"
        ],
        "visual": "A 7.9 s planning bar on the same scale ends in an invisible 8 ms hairline; a giant magnifier enlarges it 250 times into a black 8 ms block."
      },
      {
        "assertion": "The agent's fix, replayed on the same tab, cut each call from 14 s to 2 s before the draft went to review.",
        "evidence": [
          "run",
          "replay",
          "trace"
        ],
        "visual": "The call bar collapses to a green 2.0–2.2 s stub inside its dashed outline; the planning bar and magnifier stay faded as the state before the fix; draft PR #22229 is named."
      }
    ]
  },
  "concepts": [
    {
      "stars": 5,
      "name": "Timing table",
      "metaphor": "none",
      "mechanics": "Two rows compare API and planning times by attempt.",
      "scores": {
        "intent": 2,
        "mapping": 1,
        "evidence": 3,
        "surprise": 1,
        "comprehension": 2,
        "originality": 1,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "table"
        ],
        "composition": "single",
        "animation": "none",
        "scores": {
          "perception": 2,
          "accuracy": 3,
          "memorability": 1,
          "accessibility": 3,
          "originality": 1,
          "performance": 3
        }
      }
    },
    {
      "stars": 7,
      "name": "Nested feedback loops",
      "metaphor": "none",
      "mechanics": "The Value comparison sits inside the agent loop, itself inside GitHub's loop, as two big numerals.",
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
          "flow-diagram",
          "big-number"
        ],
        "composition": "nested",
        "animation": "progressive-reveal",
        "scores": {
          "perception": 2,
          "accuracy": 3,
          "memorability": 1,
          "accessibility": 3,
          "originality": 2,
          "performance": 3
        }
      }
    },
    {
      "stars": 11,
      "name": "Shrinking bars inside the loop",
      "metaphor": "none",
      "mechanics": "Four to-scale duration bars for the same calls sit inside the agent loop; after the fix they shrink to green stubs and leave dashed ghosts of the first try.",
      "scores": {
        "intent": 3,
        "mapping": 3,
        "evidence": 3,
        "surprise": 3,
        "comprehension": 3,
        "originality": 2,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "bar-chart",
          "big-number",
          "flow-diagram"
        ],
        "composition": "nested",
        "animation": "staged-transition",
        "scores": {
          "perception": 3,
          "accuracy": 3,
          "memorability": 3,
          "accessibility": 3,
          "originality": 2,
          "performance": 3
        }
      }
    },
    {
      "stars": 9,
      "name": "Zoom into the run",
      "metaphor": "none",
      "mechanics": "A start-to-merge timeline opens an interval plot of call durations.",
      "scores": {
        "intent": 2,
        "mapping": 2,
        "evidence": 3,
        "surprise": 3,
        "comprehension": 1,
        "originality": 2,
        "feasibility": 2
      },
      "visual": {
        "techniques": [
          "timeline",
          "interval-plot"
        ],
        "composition": "sequential",
        "animation": "semantic-zoom",
        "scores": {
          "perception": 2,
          "accuracy": 2,
          "memorability": 3,
          "accessibility": 2,
          "originality": 2,
          "performance": 2
        }
      }
    },
    {
      "stars": 11,
      "name": "Trace waterfall with a magnifier",
      "metaphor": "none",
      "mechanics": "An OpenTelemetry-style span waterfall: the call span opens into a PostgreSQL child span and an EXPLAIN lane where a 7.9 s planning bar dwarfs an 8 ms running sliver under a magnifying lens; the replay collapses the call to 2 s and planning to 659 ms, leaving dashed ghosts.",
      "scores": {
        "intent": 3,
        "mapping": 3,
        "evidence": 3,
        "surprise": 3,
        "comprehension": 3,
        "originality": 3,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "custom:trace-waterfall",
          "bar-chart",
          "big-number"
        ],
        "composition": "superposed",
        "animation": "staged-transition",
        "scores": {
          "perception": 3,
          "accuracy": 3,
          "memorability": 3,
          "accessibility": 3,
          "originality": 3,
          "performance": 3
        }
      }
    },
    {
      "stars": 11,
      "name": "Loupe on a hairline",
      "metaphor": "none",
      "mechanics": "A 14 s call bar sits above a 7.9 s planning bar on one seconds scale; a giant magnifier enlarges the 8 ms hairline at its end 250 times. The call bar then collapses to a green stub in a dashed outline while the planning bar and magnifier stay as a faded before picture.",
      "selected": true,
      "rationale": "The waterfall spread the eye across four lanes and labels; only its magnifier was remembered. The process ribbon and planning telemetry moved to the notes and evidence note, so the magnifier is the one image from the diagnosis to the last step.",
      "scores": {
        "intent": 3,
        "mapping": 3,
        "evidence": 3,
        "surprise": 3,
        "comprehension": 3,
        "originality": 3,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "bar-chart",
          "custom:magnifier-loupe",
          "big-number"
        ],
        "composition": "superposed",
        "animation": "staged-transition",
        "scores": {
          "perception": 3,
          "accuracy": 3,
          "memorability": 3,
          "accessibility": 3,
          "originality": 3,
          "performance": 3
        }
      }
    }
  ],
  "metaphor": {
    "world": "none"
  },
  "layout": "Measured chart that animates into evidence",
  "interaction": "Show evidence opens the generated PR and the pinned restart instruction.",
  "band": {
    "id": "review",
    "role": "Apply the control loop from #feedback-loops before asking how a reviewer can trust the evidence."
  },
  "spatial": {
    "candidate": false,
    "reason": "The audience compares interval lengths on a shared time axis, including a hairline. Depth would foreshorten the measured lengths."
  },
  "visualization": {
    "engines": {
      "considered": [
        "plot",
        "dynamics"
      ],
      "reason": "Plot fits distributions, but the source reports only two duration ranges for four calls from one local run. A distribution or trajectory would invent samples, so the slide draws the reported intervals on one time axis."
    },
    "takeaway": "The agent traced a 14 s call to slow query planning and cut it to 2 s.",
    "audience": "Universe developers and engineering leaders familiar with GitHub and PRs.",
    "data": "Two reported duration ranges for four concurrent API calls in one local QA run.",
    "intent": [
      "comparison"
    ],
    "patterns": [
      "anomaly",
      "transformation"
    ],
    "inventory": "#feedback-loops pairs a control diagram and illustrative traces. #trust-your-process races two lanes. This example magnifies one measured hairline under a loupe and collapses it on replay."
  },
  "review": {
    "stage": "slide",
    "reviewer": "self",
    "scores": {
      "intent": 3,
      "mechanism": 3,
      "grounding": 3,
      "significance": 2,
      "metaphor": 2,
      "delight": 2,
      "visual": 3,
      "originality": 2,
      "honesty": 3,
      "coherence": 3
    },
    "tests": {
      "removal": "The paired labels and source still support the comparison without color.",
      "substitution": "A flat pipeline would hide that the agent can repeat a task before opening the draft.",
      "causality": "The comparison is confined to the reported workload; no production impact inferred.",
      "diversity": "Table, numeral loops, zooming timeline, shrinking bars, a trace waterfall and a loupe on a hairline each organize the same facts differently.",
      "encoding": "Bar length is seconds on one zero-based axis; spans start at zero because offsets were not reported. The faint call end is the reported range, not samples. The 8 ms hairline is drawn to scale and shown ×250 inside the labelled loupe. The 659 ms stub is planning telemetry, labelled with its 8,028 ms baseline; the EXPLAIN 7.9 s bar stays as a dashed ghost."
    }
  },
  "reconsider": [
    "The PR no longer supports a matched before and after comparison.",
    "Another case replaces this run."
  ]
}
```
