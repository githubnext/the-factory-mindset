---
name: cracktro-refresh-merge-fast-unslop-daily
description: Recompute the measured data on the cracktro "Slop happens. Embrace Unsloppers." slide and update deck.js.
---

# Refresh "Slop happens. Embrace Unsloppers."

Host plan for slide `#merge-fast-unslop-daily` in `cracktro/`. It uses the host helper
`cracktro/refresh/merge-fast-unslop-daily.sh` (read-only; extends the skill helper of the same name with a snapshot cutoff,
same-window median PR sizes and the repo-lines baseline). Load `.agents/skills/cracktro/SKILL.md` first. Never read
`cracktro/deck.js` whole; `grep -n`, then `view_range`.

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
  has no data; do not touch it (FIND keeps the verbatim "Duplicate code"; the step-1 receipt says what was found).
- Measured data lives in that block only (grep each):
  1. `const IMPROVERS = [...]`: `[name, mergedPRs, finds]` all time, sorted descending. Not drawn: the step-1 total is
     derived from it, and the ranking goes into `notes` and the Show evidence note. If the top two finders change, edit
     the step-1 `Mostly ...` line; the duplicate-code count is interpolated.
  2. `const MED_UN, N_UN, MED_OTHER, N_OTHER`: same-window median lines changed per merged PR (Unslopper vs every other
     merged PR) and their counts; drive the step-2 bars. The claim "Half the size of a typical gh-aw PR" must match
     `MED_UN / MED_OTHER` (reword if it drifts beyond ~0.4–0.6).
  3. `const DAY_UN = [...]` (30 ints, oldest first): improver PRs merged per UTC day; a filled square per non-zero day.
  4. `const ADDED = 34691, REMOVED = 44700;`: lines added and removed by all merged improver PRs.
  5. `const REPO_LINES = 2571364`: non-generated text lines at the snapshot commit; `NET_PCT` / `REPO_M` derive from it.
  6. The `s-mfu-peak` text `Unsloppers deleted 10,000 more lines than they wrote, one small PR a day.`: round the net to the nearest 1,000.
  7. The `s-mfu-src` source line: all-time start, daily-strip window, repo-lines commit and snapshot date.
  8. `SAY[...]` and `notes:` repeat dates, the medians and the rounded net; most counts are interpolated.
- Also in `cracktro/slides.md` section `{#merge-fast-unslop-daily}`: Summary, last three captions, Steps bullets 2–5 and Reading.
- Also the Story block below (evidence `e2`–`e6`). It lives only here, not in `.cracktro-work/stories/`.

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

Read-only, needs `gh auth status` OK (clones gh-aw blobless into a temp dir for the line count; several minutes):

```bash
REPO=github/gh-aw cracktro/refresh/merge-fast-unslop-daily.sh END > /tmp/mfu.json
# END=2026-11-13 reproduces the baseline (re-verified 15 Dec 2026)
```

The first line is JSON; the second is `DAY_UN`.

| JSON | Definition | Slide (14 Nov 2026) |
|---|---|---|
| `all_time.by_prefix` | merged PRs per improver title prefix, merged before the snapshot | jsweep 144, dead-code 117, code-simplifier 89, tidy 66, file-diet 7, duplicate-code 4 |
| `all_time.merged` | sum of the above | 427 |
| `all_time.additions` / `deletions` | lines added / removed by those PRs | 34,691 / 44,700 (net −10,009) |
| `all_time.mean_lines` / `median_lines` | additions + deletions per PR (notes only) | 186 / 66 |
| `all_time.first` / `last` | first / last merge date | 26 Sep 2025 / 12 Nov 2026 |
| `window.median_lines_unslop` / `unslop_merged` | median lines changed per Unslopper PR in the window | 84.5 → 85 / 32 |
| `window.median_lines_other` / `merged − unslop_merged` | median for every other merged PR in the window | 169 / 1,249 |
| `window.merged` | all merged PRs in the window (notes only) | 1,281 |
| `window.unslop_days` + line 2 | days with one / `DAY_UN` | 25 / 30 ints |
| `baseline.commit` / `non_generated_lines` | last `main` commit before the snapshot; text lines excluding `linguist-generated` paths, lockfiles and binaries | c37e0fd / 2,571,364 |

## 5. Update steps

1. Run the query; keep `/tmp/mfu.json`.
2. `IMPROVERS`: display names `jsweep`, `dead-code-remover`, `code-simplifier`, `tidy`, `daily-file-diet`,
   `duplicate-code-detector`; sort descending.
3. `MED_UN` (round), `N_UN`, `MED_OTHER`, `N_OTHER`; check the step-2 claim still matches the ratio.
4. `DAY_UN`: paste the 30 ints. `ADDED`, `REMOVED`: the totals. The bars share one scale (the larger of the two).
5. `REPO_LINES` and the commit in the source line.
6. If the net is still negative, update the peak's rounded number; if it turns positive, the thesis no longer holds:
   reopen the story (see `reconsider` in the dossier) rather than editing the sentence.
7. Rewrite dates in the source line, `SAY`, `notes`, the slides.md section and the dossier. Keep "illustrative" in
   notes (must match `/illustrative|synthetic|simulated/i`).
8. If a title prefix changed, edit `cracktro/refresh/merge-fast-unslop-daily.sh`.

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
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank   # story = the json fence below
node .agents/skills/cracktro/refresh/evidence.mjs            # the Show evidence excerpt still matches its pinned lines
node .agents/skills/cracktro/serve.mjs --port 0              # then, with the printed URL:
node .agents/skills/cracktro/verify/overflow.mjs <url> merge-fast-unslop-daily
node .agents/skills/cracktro/verify/shoot.mjs <url> merge-fast-unslop-daily --theme light --out "$TMPDIR/mfu"
```

- Every step: the median bars, strip, net bracket, scale line, peak and source line do not overlap each other or the deck chrome.
- Stop the preview server afterwards.

## 7. Pitfalls

- Fewer lines is a measurement, not a quality score; never claim the code "keeps improving" or fewer bugs.
- gh GraphQL `pr list` 502s on wide windows; the helper slices by 3 days and retries.
- Compare median to median over the same window; the all-time mean (186) is pulled up by a few large sweeps and is
  larger than a typical PR, so it stays in notes.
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
    "gh-aw cracktro #merge-fast-unslop-daily @030f5fb",
    "github/gh-aw@c37e0fd repo line count"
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
      "claim": "Six improver workflows got 427 cleanup PRs merged: jsweep 144 (bloated JavaScript), dead-code-remover 117 (unreachable Go), code-simplifier 89, tidy 66, daily-file-diet 7, duplicate-code-detector 4. Duplicate code is the slide's illustrative FIND example; it was 4 of the 427.",
      "value": "427 merged PRs",
      "source": "GitHub API, github/gh-aw merged PRs by exact title prefix, mergedAt before 2026-11-14 (host helper cracktro/refresh/merge-fast-unslop-daily.sh; re-measured 15 Dec 2026, reproduces gh-aw cracktro UNSLOP @030f5fb)",
      "window": "all time, 26 Sep 2025 - 12 Nov 2026",
      "snapshot": "2026-11-14",
      "uncertainty": "title-prefix attribution; [docs] prefix excluded because it is shared"
    },
    {
      "id": "e3",
      "level": "activity",
      "claim": "An improver PR was merged on 25 of the 30 days (1,281 PRs merged in total in the window).",
      "value": "25 of 30 days",
      "source": "GitHub API merged PRs per UTC day (host helper; DAY_UN identical to gh-aw cracktro @030f5fb)",
      "window": "15 Oct - 13 Nov 2026",
      "snapshot": "2026-11-14",
      "uncertainty": "the window total re-measured 15 Dec 2026 is 1,281; the gh-aw slide's search gave 1,263"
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
      "claim": "Unslopper PRs are half the size of a typical gh-aw PR: median 85 lines changed (84.5; 32 PRs) vs 169 for the other 1,249 merged PRs in the same window. All-time Unslopper mean 186, median 66.",
      "value": "median 85 vs 169 lines per PR",
      "source": "GitHub API additions+deletions of merged PRs (host helper window.median_lines_unslop / median_lines_other)",
      "window": "15 Oct - 13 Nov 2026",
      "snapshot": "2026-11-14",
      "uncertainty": "median of one 30-day window; lines include tests and formatting; size is not review effort"
    },
    {
      "id": "e6",
      "level": "context",
      "claim": "gh-aw had 2,571,364 non-generated text lines at the snapshot (excluding linguist-generated paths, lockfiles and binaries), so the net -10,009 is 0.4% of the repo: a trim, not a rewrite.",
      "value": "0.4% of 2.57M lines",
      "source": "git ls-files line count at github/gh-aw@c37e0fd7d7a73277c293c54059b13b0d7155ac17 (last main commit before 2026-11-14), host helper baseline.non_generated_lines",
      "snapshot": "2026-11-14",
      "uncertainty": "code-only count 1,897,280; all tracked text 3,658,977; the percentage is a scale cue, not a rate",
      "window": "repo state at the snapshot (net lines: all time, 26 Sep 2025 - 12 Nov 2026)"
    }
  ],
  "narrative": {
    "patterns": [
      "accumulation",
      "prevention"
    ],
    "thesis": "Slop happens; daily Unslopper workflows pay it down in half-size PRs: on gh-aw, 427 merged cleanup PRs removed about 10,000 more lines than they added, a 0.4% trim.",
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
        "assertion": "The finders and fixers are real: 427 merged cleanup PRs, mostly bloated JavaScript and dead Go code; duplicate code only 4.",
        "evidence": [
          "e2"
        ],
        "visual": "FIND and FIX cards light; big number 427 with an honest 'Mostly bloated JavaScript and dead Go code' receipt (ranking in notes and Show evidence)"
      },
      {
        "assertion": "A human merges small PRs: half the size of a typical gh-aw PR.",
        "evidence": [
          "e5"
        ],
        "visual": "MERGE card lights; two median bars, Unslopper 85 green vs other 169 grey"
      },
      {
        "assertion": "It repeats: an Unslopper PR merged on 25 of 30 days.",
        "evidence": [
          "e3"
        ],
        "visual": "REPEAT card lights; 30-day strip fills"
      },
      {
        "assertion": "Together they removed about 10,000 more lines than they added, 0.4% of the repo; lines, not a quality score.",
        "evidence": [
          "e4",
          "e6"
        ],
        "visual": "all four cards lit; added vs removed bars on one scale with a net bracket; scale line; Peak 'Unsloppers deleted 10,000 more lines than they wrote, one small PR a day.'; release 'Lines, not a quality score'"
      }
    ],
    "limits": [
      "one repository",
      "lines removed is not a quality score",
      "no causal claim about defects or velocity",
      "cycle is illustrative",
      "drift: on 15 Dec 2026 the all-time totals were 456 PRs, net -10,834 (slide keeps the 14 Nov snapshot)"
    ]
  },
  "concepts": [
    {
      "stars": 5,
      "name": "Cycle plus ledger",
      "metaphor": "none",
      "mechanics": "the speaker's four-card cycle on the left; each step lights one card in cycle order and reveals one measured receipt on the right (big number, median bars, day strip), ending with all four lit, added vs removed bars under the cycle and a repo-scale line",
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
      "rationale": "Keeps the speaker's cycle verbatim and ties one visual to each card, so the Peak (net -10k lines, 0.4% of the repo) lands as the cycle's result; the remake drops the per-workflow bars to notes and adds scale context (median vs typical PR, repo size)."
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
    "takeaway": "Daily improver workflows on gh-aw removed about 10,000 more lines than they added across 427 merged PRs, each half a typical PR's size.",
    "audience": "Universe mainstage developers and engineering leaders who know PRs and Actions but not gh-aw internals.",
    "data": "427 merged Unslopper PRs (all time), same-window median PR size for Unslopper vs other PRs, 30 daily improver-merge flags, total lines added and removed, repo non-generated lines at c37e0fd; snapshot 14 Nov 2026.",
    "intent": [
      "comparison",
      "temporal",
      "part-to-whole"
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
    "notes": "Remake: one visual per step (big number, median bars, day strip, net bars); per-workflow ranking moved to notes and Show evidence; FIND receipt says what was actually found; scale context from same-window medians and repo lines at c37e0fd; Peak states the finding.",
    "tests": {
      "removal": "Without the cycle the right column still reads as improver PR counts, cadence and net lines.",
      "substitution": "The cycle is the speaker's own diagram; no metaphor is substituted.",
      "causality": "No causal claim: the slide states lines added and removed, and the notes say fewer lines is not a quality score.",
      "diversity": "Three concepts differ in technique set and composition (flow + bars juxtaposed, swimlane superposed playhead, unit chart sequential morph).",
      "encoding": "Median bars share one scale (Unslopper green vs other grey); added vs removed bars share one scale; one square per day; added grey and removed green, not red vs green."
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
