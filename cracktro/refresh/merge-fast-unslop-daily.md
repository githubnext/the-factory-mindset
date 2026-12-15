---
name: cracktro-refresh-merge-fast-unslop-daily
description: Recompute the measured data on the cracktro "Slop happens. Embrace Unsloppers." slide and update deck.js.
---

# Refresh "Slop happens. Embrace Unsloppers."

Host plan for slide `#merge-fast-unslop-daily` in `cracktro/`. It reuses the skill's read-only helper
`.agents/skills/cracktro/refresh/merge-fast-unslop-daily.sh` (same signals as the gh-aw slide `#merge-fast-unslop-daily`
it was remade from). Load `.agents/skills/cracktro/SKILL.md` first. Never read `cracktro/deck.js` whole; `grep -n`, then
`view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide's cycle | Signal mined |
|---|---|---|---|
| `.github/workflows/jsweep.md` | `github/gh-aw` | FIND + FIX (agent) | merged PRs titled `[jsweep]` |
| `.github/workflows/dead-code-remover.md` | `github/gh-aw` | FIND + FIX (agent) | merged PRs titled `[dead-code]` |
| `.github/workflows/code-simplifier.md` | `github/gh-aw` | FIND + FIX (agent) | merged PRs titled `[code-simplifier]` |
| `.github/workflows/tidy.md` | `github/gh-aw` | FIND + FIX (agent) | merged PRs titled `[tidy]` |
| `.github/workflows/daily-file-diet.md` | `github/gh-aw` | FIND + FIX (agent) | merged PRs titled `[file-diet]` |
| `.github/workflows/duplicate-code-detector.md` | `github/gh-aw` | FIND + FIX (agent) | merged PRs titled `[duplicate-code]` |
| Maintainers (not a workflow) | `github/gh-aw` | MERGE (human) | `mergedAt` of the PRs above |

## 1. Slide

- Marker: `// ---------- slide: merge-fast-unslop-daily ----------` (`grep -n "slide: merge-fast-unslop-daily" cracktro/deck.js`).
- CSS prefix `s-mfu-`; group `process`. The FIND → FIX → MERGE → REPEAT cycle is the speaker's illustrative diagram and
  has no data; do not touch it.
- Measured data lives in that block only (grep each):
  1. `const IMPROVERS = [...]`: `[name, mergedPRs]` all time, sorted descending; the step-1 heading derives its total.
  2. `const DAY_UN = [...]` (30 ints, oldest first): improver PRs merged per UTC day; a filled square per non-zero day.
  3. `const ADDED = 34691, REMOVED = 44700;`: lines added and removed by all merged improver PRs.
  4. The `s-mfu-peak` text `Daily Unsloppers removed 10,000 more lines than they added.`: round the net to the nearest 1,000.
     The MERGE step's mean lines per PR (`PER_PR`) is derived from `(ADDED + REMOVED) / total`; nothing to edit.
  5. The `s-mfu-src` source line: all-time range, daily-strip window and snapshot date.
  6. `SAY[...]` and `notes:` repeat the dates and the rounded net; counts are interpolated from the constants.
- Also in `cracktro/slides.md` section `{#merge-fast-unslop-daily}`: Summary, last three captions, Steps bullets 2–5 and Reading.
- Also `.cracktro-work/stories/merge-fast-unslop-daily.json` evidence `e2`–`e4` and the Story block below.

## 2. Window & snapshot

- All time: first to last merged improver PR, by merge date (UTC). Daily strip: rolling 30 days of merge date,
  inclusive, ending the day before the snapshot.
- Roll forward: `END = snapshot − 1 day`, `START = END − 29 days`. Snapshot = the day you run the query.
- Baseline: all time 26 Sep 2025 – 12 Nov 2026; strip START 2026-10-15, END 2026-11-13; snapshot 2026-11-14 (taken from
  the gh-aw slide at github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c).

## 3. Sources

- Repo `github/gh-aw`, merged pull requests only, attributed by exact title prefix from each improver's
  `safe-outputs: create-pull-request: title-prefix`. The slide's Show evidence panel quotes `jsweep.md` lines 52–58 at
  the pinned commit (line 55 `title-prefix: "[jsweep] "`). `[docs]` is shared by several workflows and is excluded.
- Lines: the PR `additions` / `deletions` fields.

## 4. Queries

Read-only, needs `gh auth status` OK:

```bash
REPO=github/gh-aw .agents/skills/cracktro/refresh/merge-fast-unslop-daily.sh END > /tmp/mfu.json
# e.g. END=2026-11-13 reproduces the baseline
```

| JSON | Definition | Slide (14 Nov 2026) |
|---|---|---|
| `all_time.by_prefix` | merged PRs per improver title prefix | jsweep 144, dead-code 117, code-simplifier 89, tidy 66, file-diet 7, duplicate-code 4 |
| `all_time.merged` | sum of the above | 427 |
| `all_time.additions` / `deletions` | lines added / removed by those PRs | 34,691 / 44,700 (net −10,009) |
| `all_time.first` / `last` | first / last merge date | 26 Sep 2025 / 12 Nov 2026 |
| `window.DAY_UN` / `unslop_days` | improver PRs per UTC day / days with one | 30 ints / 25 |
| `window.merged` | all merged PRs in the window (notes only) | 1,263 |

## 5. Update steps

1. Run the query; keep `/tmp/mfu.json`.
2. `IMPROVERS`: display names `jsweep`, `dead-code-remover`, `code-simplifier`, `tidy`, `daily-file-diet`,
   `duplicate-code-detector`; sort descending. The bar scale is the max count, so no rescale is needed.
3. `DAY_UN`: paste the 30 ints. `ADDED`, `REMOVED`: the totals. The bars share one scale (the larger of the two).
4. If the net is still negative, update the peak's rounded number; if it turns positive, the thesis no longer holds:
   reopen the story (see `reconsider` in the dossier) rather than editing the sentence.
5. Rewrite dates in the source line, `SAY`, `notes`, the slides.md section and the dossier. Keep "illustrative" in
   notes (must match `/illustrative|synthetic|simulated/i`).
6. If a title prefix changed, update the helper (copy it to `cracktro/refresh/` and edit there).

## 6. Validation

```bash
node --check cracktro/deck.js
node .agents/skills/cracktro/scaffold.mjs --reading          # do not commit captions.js unless asked
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank .cracktro-work/stories/merge-fast-unslop-daily.json
node .agents/skills/cracktro/refresh/evidence.mjs            # the Show evidence excerpt still matches its pinned lines
node .agents/skills/cracktro/serve.mjs --port 0              # then, with the printed URL:
node .agents/skills/cracktro/verify/overflow.mjs <url> merge-fast-unslop-daily
node .agents/skills/cracktro/verify/shoot.mjs <url> merge-fast-unslop-daily --theme light --out "$TMPDIR/mfu"
```

- Final step: the bars, strip, net bracket, peak and source line do not overlap each other or the deck chrome.
- Stop the preview server afterwards.

## 7. Pitfalls

- Fewer lines is a measurement, not a quality score; never claim the code "keeps improving" or fewer bugs.
- Title-prefix attribution misses improver PRs whose title was edited; spot-check a few.
- Additions/deletions include tests and generated files; keep the wording "lines", not "code quality".
- Colours: added grey, removed green; never red vs green.

## Story

```json story
{
  "id": "merge-fast-unslop-daily",
  "workflows": [
    "jsweep",
    "dead-code-remover",
    "code-simplifier",
    "tidy",
    "daily-file-diet",
    "duplicate-code-detector"
  ],
  "sources": [
    "pptx slide 10",
    "gh-aw cracktro #merge-fast-unslop-daily @030f5fb"
  ],
  "status": "measured",
  "intent": {
    "source": "prompt",
    "provenance": [
      "Speaker's pptx slide 10 'Embrace Unsloppers': 'Slop happens. Embrace Unsloppers.' with the FIND (Duplicate code, Agent) / FIX (Refactor and Test, Agent) / MERGE (Small delightful PR, Human) / REPEAT (Daily) cycle",
      "gh-aw cracktro #merge-fast-unslop-daily at github/gh-aw@030f5fb: measured improver PR counts and lines, snapshot 14 Nov 2026",
      "Improver workflow front matter at the same commit: schedule daily and safe-outputs create-pull-request title-prefix (e.g. jsweep.md lines 6 and 55)"
    ],
    "problem": "Merging many small pull requests fast lets some slop (duplicate, dead or bloated code) through.",
    "outcome": "The codebase is cleaned continuously in small, reviewable pull requests instead of slowing every merge.",
    "mechanism": "Scheduled improver workflows pick a target daily, refactor with tests, and open a titled pull request that a human merges.",
    "beneficiaries": "Maintainers merging fast; reviewers who get small, focused cleanup pull requests.",
    "success": [
      "Cleanup pull requests are merged most days (implicit)",
      "Merged cleanup removes more code than it adds (implicit)"
    ],
    "questions": [
      "Do improver pull requests actually get merged?",
      "How often?",
      "Do they shrink the code or just churn it?"
    ],
    "evolution": []
  },
  "evidence": [
    {
      "id": "e1",
      "level": "mechanism",
      "claim": "Improver workflows run daily and open pull requests with a fixed title prefix (jsweep: schedule daily, title-prefix \"[jsweep] \").",
      "source": "github/gh-aw@030f5fb .github/workflows/jsweep.md lines 6 and 52-58 (Show evidence panel)"
    },
    {
      "id": "e2",
      "level": "activity",
      "claim": "Six improver workflows got 427 cleanup PRs merged: jsweep 144, dead-code-remover 117, code-simplifier 89, tidy 66, daily-file-diet 7, duplicate-code-detector 4.",
      "value": "427 merged PRs",
      "source": "GitHub API, github/gh-aw merged PRs by exact title prefix (gh-aw cracktro #merge-fast-unslop-daily UNSLOP array @030f5fb; refresh plan cracktro/refresh/merge-fast-unslop-daily.md)",
      "window": "all time, 26 Sep 2025 - 12 Nov 2026",
      "snapshot": "2026-11-14",
      "uncertainty": "title-prefix attribution; [docs] prefix excluded because it is shared"
    },
    {
      "id": "e3",
      "level": "activity",
      "claim": "An improver PR was merged on 25 of the 30 days (1,263 PRs merged in total in the window).",
      "value": "25 of 30 days",
      "source": "GitHub API merged PRs per UTC day (gh-aw cracktro DAY_UN array @030f5fb)",
      "window": "15 Oct - 13 Nov 2026",
      "snapshot": "2026-11-14"
    },
    {
      "id": "e4",
      "level": "outcome",
      "claim": "The 427 merged improver PRs added 34,691 lines and removed 44,700: net -10,009.",
      "value": "net -10,009 lines",
      "source": "GitHub API additions/deletions of the e2 PRs (gh-aw cracktro us-meas caption @030f5fb)",
      "window": "all time, 26 Sep 2025 - 12 Nov 2026",
      "snapshot": "2026-11-14",
      "uncertainty": "line counts include tests and formatting; fewer lines is not a quality or defect measure; no counterfactual"
    },
    {
      "id": "e5",
      "level": "activity",
      "claim": "The 427 merged improver PRs changed 186 lines each on average ((34,691 + 44,700) / 427).",
      "value": "186 lines per PR (mean)",
      "source": "derived from e2 and e4",
      "window": "all time, 26 Sep 2025 - 12 Nov 2026",
      "snapshot": "2026-11-14",
      "uncertainty": "mean, not median; a few large PRs pull it up"
    }
  ],
  "narrative": {
    "patterns": [
      "accumulation",
      "prevention"
    ],
    "thesis": "Slop happens; daily Unslopper workflows pay it down: on gh-aw, 427 merged cleanup PRs removed about 10,000 more lines than they added.",
    "structure": "recognition",
    "techniques": [
      "callback",
      "specificity"
    ],
    "beats": [
      {
        "assertion": "Fast merging leaves slop; a daily cycle cleans it: agents find and fix, a human merges, repeat.",
        "evidence": [
          "e1"
        ],
        "visual": "four-card clockwise cycle, agents purple, human merge green, daily black (illustrative)"
      },
      {
        "assertion": "The finders and fixers are real: six improvers, 427 merged cleanup PRs.",
        "evidence": [
          "e2"
        ],
        "visual": "FIND and FIX cards light; per-improver bars grow"
      },
      {
        "assertion": "A human merges small PRs: 186 lines changed per PR on average.",
        "evidence": [
          "e5"
        ],
        "visual": "MERGE card lights; mean lines per PR"
      },
      {
        "assertion": "It repeats: an Unslopper PR merged on 25 of 30 days.",
        "evidence": [
          "e3"
        ],
        "visual": "REPEAT card lights; 30-day strip fills"
      },
      {
        "assertion": "Together they removed about 10,000 more lines than they added; lines, not a quality score.",
        "evidence": [
          "e4"
        ],
        "visual": "all four cards lit; added vs removed bars on one scale under the cycle with a net bracket; Peak sentence; release 'Lines, not a quality score'"
      }
    ],
    "limits": [
      "one repository",
      "lines removed is not a quality score",
      "no causal claim about defects or velocity",
      "cycle is illustrative"
    ]
  },
  "concepts": [
    {
      "stars": 5,
      "name": "Cycle plus ledger",
      "metaphor": "none",
      "mechanics": "the speaker's four-card cycle on the left; each step lights one card in cycle order and reveals its measured receipt on the right, ending with all four lit and added vs removed bars under the cycle",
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
          "bar-chart",
          "calendar-heatmap",
          "big-number"
        ],
        "composition": "juxtaposed",
        "animation": "progressive-reveal",
        "scores": {
          "perception": 3,
          "accuracy": 3,
          "memorability": 2,
          "accessibility": 3,
          "originality": 2,
          "performance": 3
        }
      },
      "selected": true,
      "rationale": "Keeps the speaker's cycle verbatim and ties every number to a card, so the Peak (net -10k lines) lands as the cycle's result; the sweeper race is more vivid but repeats #trust-your-process's lanes and invites the causal overclaim."
    },
    {
      "stars": 7,
      "name": "Sweeper race",
      "metaphor": "street sweepers behind a parade",
      "mechanics": "a fast merge lane drops slop specks on main; improver sweepers pass daily and eat them, with measured bars as the sweepers' tallies",
      "scores": {
        "intent": 3,
        "mapping": 2,
        "evidence": 2,
        "surprise": 3,
        "comprehension": 2,
        "originality": 2,
        "feasibility": 2
      },
      "visual": {
        "techniques": [
          "swimlane",
          "bar-chart"
        ],
        "composition": "superposed",
        "animation": "playhead",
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
      "stars": 9,
      "name": "Shrinking codebase",
      "metaphor": "codebase as a block of lines carved down",
      "mechanics": "a unit block of 1,000-line tiles: grey tiles added, green tiles carved away by each improver, leaving ten fewer tiles",
      "scores": {
        "intent": 2,
        "mapping": 2,
        "evidence": 2,
        "surprise": 3,
        "comprehension": 2,
        "originality": 3,
        "feasibility": 2
      },
      "visual": {
        "techniques": [
          "unit-chart",
          "waterfall"
        ],
        "composition": "sequential",
        "animation": "morph",
        "scores": {
          "perception": 2,
          "accuracy": 2,
          "memorability": 3,
          "accessibility": 2,
          "originality": 3,
          "performance": 2
        }
      }
    }
  ],
  "layout": "custom: cycle-to-receipts split (illustrative cycle left, one measured receipt per lit card right, net-lines peak under the cycle)",
  "interaction": "Show evidence opens jsweep.md's safe-outputs title prefix at the pinned commit; steps advance with Next",
  "band": {
    "id": "process",
    "role": "Closes the review sequence: after the 30-second skim, shows how the factory cleans up what fast merging lets through"
  },
  "visualization": {
    "takeaway": "Daily improver workflows on gh-aw removed about 10,000 more lines than they added across 427 merged PRs.",
    "audience": "Universe mainstage developers and engineering leaders who know PRs and Actions but not gh-aw internals.",
    "data": "Six per-improver merged-PR counts (all time), 30 daily improver-merge flags, total lines added and removed; snapshot 14 Nov 2026.",
    "intent": [
      "comparison",
      "ranking",
      "temporal"
    ],
    "patterns": [
      "reveal",
      "accumulation"
    ],
    "inventory": "Neighbours: #trust-your-process uses a side-by-side race with unit grid; #ready-for-review a flow with a big number; no calendar strip or added-vs-removed bars yet in the process band."
  },
  "review": {
    "stage": "plan",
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
    "notes": "Cycle labelled Illustrative cycle on stage; all numbers carry source and snapshot; causal 'code keeps improving' softened to the measured net lines.",
    "tests": {
      "removal": "Without the cycle the right column still reads as improver PR counts, cadence and net lines.",
      "substitution": "The cycle is the speaker's own diagram; no metaphor is substituted.",
      "causality": "No causal claim: the slide states lines added and removed, and the notes say fewer lines is not a quality score.",
      "diversity": "Three concepts differ in technique set and composition (flow + bars juxtaposed, swimlane superposed playhead, unit chart sequential morph).",
      "encoding": "Bars share one scale per chart (PR counts; lines added vs removed), one square per day; added is grey and removed green, not red vs green."
    }
  },
  "metaphor": {
    "world": "none",
    "mapping": [],
    "mechanics": [
      "visualization: each lit cycle card reveals its measured receipt",
      "evidence: Show evidence opens the improver's title-prefix safe output"
    ]
  },
  "reconsider": [
    "merged improver PRs stop netting fewer lines than they add (net >= 0)",
    "improver PRs merged on fewer than half of the last 30 days",
    "an improver workflow is renamed or its title prefix changes",
    "per-improver ranking order changes"
  ]
}
```
