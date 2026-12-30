---
name: cracktro-refresh-week-of-daily-runs
description: Recompute the measured data on the cracktro "Fuzzy schedules flatten a would-be 144-run midnight spike to at most 17 an hour." slide and update deck.js.
---

# Refresh "Fuzzy schedules flatten a would-be 144-run midnight spike to at most 17 an hour."

Host plan for slide `#week-of-daily-runs` in `cracktro/`, adapted from the cracktro skill's
`.agents/skills/cracktro/refresh/week-of-daily-runs.md`. It uses the read-only helper
`cracktro/refresh/week-of-daily-runs.sh` (next to this file), which reads a local github/gh-aw checkout. The figures were
remade from the gh-aw cracktro slide `#week-of-daily-runs` at github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c.
Load `.agents/skills/cracktro/SKILL.md` first. Never read `cracktro/deck.js` whole; `grep -n`, then `view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide | Signal mined |
|---|---|---|---|
| every `.github/workflows/*.md` whose front matter has a `schedule:` or `- cron:` starting with `daily` (plain, `on weekdays`, `around HH:MM`, `between A and B`) | `github/gh-aw` | one run per scheduled day in its weekday × UTC hour cell | the first `cron:` in its compiled `.lock.yml` (UTC hour and day-of-week field) |

## 1. Slide

- File: `cracktro/deck/week-of-daily-runs.js`.
- CSS prefix `s-wodr-`; group `evidence`; root `frame("u-evidence s-wodr", ...)`.
- Measured data lives in that block only (grep each):
  1. `const WD = [...]` (Mon–Fri row, drawn as the skyline) and `const WE = [...]` (Sat–Sun row, weekend total in the
     source line): workflows per UTC hour 00–23. If the helper ever returns different rows for days in the same group
     (a `dow` other than `*` or `1-5`), reopen the story.
  2. `W`, `WKND`, `WKD`, `MAX`, `PEAK_H` and `PCT` derive from the rows; the title, hypothetical tower height, readout,
     counts, busiest-column outline, `SAY` and `notes` use them. Block pitch `PITCH` must keep the `W`-block tower inside
     the chart (tower top `BASE - W * PITCH` below the lede).
  3. Literal dates and labels: the `s-wodr-src` source lines (snapshot) and the `notes` band sentence.
- Also in `cracktro/slides.md` section `{#week-of-daily-runs}`: heading, Summary, captions, Steps and Reading table.
- Also the Story block below (evidence `e2`–`e4`).

## 2. Window & snapshot

- Point-in-time: the workflows on gh-aw `main` at the snapshot commit; the helper reports that commit's date as
  `snapshot`. Roll forward by running on an up-to-date `main` checkout, or pass a ref.
- Baseline: 144 daily workflows, snapshot 2026-11-17 (from the gh-aw slide at the pinned commit).

## 3. Sources

- github/gh-aw (public), local checkout: front matter of `.github/workflows/*.md` and the matching `.lock.yml`.
- Bands: `pkg/parser/schedule_fuzzy_scatter.go` (00–01 never chosen; 02–05 weighted ×3; 06–23 weight 1). If the code
  changes, update the band labels (`Never`, `Preferred ×3`) and the notes.
- The Show evidence panel quotes `docs/src/content/docs/reference/schedule-syntax.md` lines 12–15 at the pinned commit
  (line 14: fuzzy schedules scatter execution times to prevent load spikes).

## 4. Queries

Read-only; needs git and jq; seconds:

```bash
git -C /path/to/gh-aw fetch origin main
GHAW_DIR=/path/to/gh-aw cracktro/refresh/week-of-daily-runs.sh origin/main > "$TMPDIR/wodr.json"   # omit ref = HEAD
```

Output: `{ snapshot, workflows, weekdays_only, grid: [[24] x7, Mon..Sun], runs_per_week, weekday_runs, weekend_runs,
at_00_01, busiest }`. Selection: front matter between the first two `---` lines, first line matching
`^\s+(schedule|- cron):\s*"?daily\b`; then the first `cron: "m h dom mon dow"` in the lock file. `dow` must be `*` or
`1-5`; anything else stops the script.

| JSON | Slide (17 Nov 2026) |
|---|---|
| `workflows` / `weekdays_only` | 144 / 33 |
| `grid[0]` (Mon–Fri) | 0,0,8,13,8,17,4,7,9,7,7,11,6,5,11,6,0,3,5,3,6,1,3,4 |
| `grid[5]` (Sat–Sun) | 0,0,7,11,8,15,4,5,7,6,4,7,4,2,4,4,0,3,5,3,6,1,1,4 |
| `runs_per_week` | 942 |
| `weekday_runs` / `weekend_runs` | 144 / 111 |
| `at_00_01` | 0 |
| `busiest` | 17 (05 UTC, weekdays) |

A non-zero `at_00_01` means a fixed cron slipped into the selection or the algorithm changed: check before publishing.

Re-measure on 15 Dec 2026 (helper as committed, at the pinned commit 030f5fb, dated 2026-12-14, and at `main` 53e8736,
identical): 146 workflows, 32 weekday-only, 958 runs a week, 146 / 114 runs a day; Mon–Fri
0,0,8,12,8,17,5,7,9,7,7,11,7,5,10,6,0,3,5,4,6,1,3,5; Sat–Sun 0,0,7,11,8,15,5,5,7,6,4,7,5,2,3,4,0,3,5,4,6,1,1,5. Still
none at 00–01 UTC and a busiest cell of 17 at 05 UTC: the drift is not material, so the slide keeps the 17 Nov 2026
source figures.

## 5. Update steps

1. **Data:** replace `WD` and `WE`; the totals, `MAX` and `PCT` follow.
2. **Source and notes:** update the snapshot date in the source line and in `notes`; check that `PEAK_H` still names
   the busiest hour and that weekends still drop.
3. If `MAX` passes 12% of `W` the Peak reads "under N%" with a new N; if 00–01 is no longer empty, the title no longer
   holds: reopen the story (see `reconsider`) instead of editing the sentence.
4. Rewrite the slides.md section and the Story block. (The skill plan's `content-rules.md` exception bullet is gh-aw-only;
   this deck has none.)

## 6. Validation

```bash
node --check cracktro/deck.js
node .agents/skills/cracktro/scaffold.mjs --reading          # do not commit captions.js unless asked
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank cracktro/refresh/week-of-daily-runs.md
node .agents/skills/cracktro/serve.mjs --port 0              # then, with the printed URL:
node .agents/skills/cracktro/verify/overflow.mjs <url> week-of-daily-runs
node .agents/skills/cracktro/verify/shoot.mjs <url> week-of-daily-runs --theme light --out "$TMPDIR/wodr"
```

- Every step: the tower clears the lede, the tower label clears the readout, counts sit above their columns, the band
  labels clear the Peak, and the two source lines clear the axis and the deck chrome. Stop the preview server afterwards.

## 7. Pitfalls

- **Daily only:** hourly, `every Nh`, weekly and `every N days` workflows are excluded by design.
- **First cron only:** a workflow with several schedules contributes its first compiled cron.
- **Hash identity:** the scatter hashes `owner/repo/<path>`; a fork or rename moves every time, so cells change even when
  no workflow did.
- **Empty hours:** an empty column other than 00–01 (16 UTC at the baseline) is chance, not a rule; do not explain it on
  the slide.
- Colours: every cell purple (agent work) at a strength set by its count; no second accent, never red against green.

## Story

Dossier for `#week-of-daily-runs` (`.cracktro-work/` is gitignored, so it lives here).

```json story
{
 "id": "week-of-daily-runs",
 "workflows": [
  "every gh-aw workflow with a daily schedule (schedule: daily, daily on weekdays, daily around HH:MM)"
 ],
 "sources": [
  "gh-aw cracktro #week-of-daily-runs @030f5fb",
  "github/gh-aw .github/workflows front matter and compiled lock files (snapshot 17 Nov 2026)",
  "github/gh-aw pkg/parser/schedule_fuzzy_scatter.go @030f5fb"
 ],
 "status": "measured",
 "intent": {
  "source": "prompt",
  "provenance": [
   "Coordinator brief: port gh-aw cracktro #week-of-daily-runs @030f5fb with its reviewer fix (promote the finding to the heading, annotate the hot 02–05 UTC band and lighter weekends)",
   "gh-aw docs/src/cracktro/slides.md {#week-of-daily-runs} notes @030f5fb"
  ],
  "problem": "A fleet of scheduled agents that all fire at midnight would stampede shared runners, APIs and rate limits.",
  "outcome": "The factory runs every day at fleet scale without any hour carrying the fleet.",
  "mechanism": "Workflows say schedule: daily; the compiler turns that into a scattered cron derived from the repository and file path, never 00–01 UTC, preferring 02–05 UTC. With daily around HH:MM it scatters near the hour the author chose.",
  "beneficiaries": "Maintainers running many scheduled workflows; the shared infrastructure those workflows call.",
  "success": [
   "No daily workflow fires at midnight UTC",
   "The busiest hour holds a small share of the fleet"
  ],
  "questions": [
   "When in the week do gh-aw's daily workflows fire?",
   "How much of the fleet does the busiest hour carry?"
  ],
  "evolution": []
 },
 "evidence": [
  {
   "id": "e1",
   "level": "mechanism",
   "claim": "Fuzzy schedules scatter execution times across workflows to prevent load spikes; fixed shared times create server load.",
   "source": "github/gh-aw docs/src/content/docs/reference/schedule-syntax.md L12-L15 @030f5fb"
  },
  {
   "id": "e2",
   "level": "activity",
   "claim": "144 gh-aw workflows run on a daily schedule: 144 runs every weekday, 111 every weekend day (33 are weekday-only), 942 runs a week.",
   "value": "144 workflows",
   "source": "gh-aw .github/workflows front matter + first compiled cron (gh-aw cracktro #week-of-daily-runs data)",
   "window": "point in time",
   "snapshot": "2026-11-17",
   "uncertainty": "first cron only; a re-measure on 15 Dec 2026 finds 146 workflows with the same shape"
  },
  {
   "id": "e3",
   "level": "outcome",
   "claim": "No daily workflow fires at 00–01 UTC; 02–05 UTC is the busiest stretch.",
   "value": "0 at 00–01 UTC",
   "source": "same weekday × hour counts; bands from pkg/parser/schedule_fuzzy_scatter.go",
   "window": "point in time",
   "snapshot": "2026-11-17"
  },
  {
   "id": "e4",
   "level": "outcome",
   "claim": "The busiest hour holds 17 workflows (05 UTC on weekdays), under 12% of the fleet.",
   "value": "17",
   "source": "same weekday × hour counts",
   "window": "point in time",
   "snapshot": "2026-11-17",
   "uncertainty": "an hour bucket, not minute-level concurrency; run durations are not measured"
  }
 ],
 "narrative": {
  "patterns": [
   "prevention",
   "discovery"
  ],
  "thesis": "Writing daily instead of a fixed cron lets gh-aw scatter its 144 daily workflows: a would-be midnight spike of 144 becomes at most 17 an hour, and midnight stays empty.",
  "structure": "reversal",
  "techniques": [
   "juxtaposition",
   "specificity"
  ],
  "beats": [
   {
    "assertion": "Illustrative: if all 144 daily workflows shared one fixed 0 0 * * * cron, they would stack into one midnight tower.",
    "evidence": [
     "e1",
     "e2"
    ],
    "visual": "144 grey blocks drop into a single 00 UTC tower labelled ILLUSTRATIVE · HYPOTHETICAL; the tallest-stack readout counts to 144"
   },
   {
    "assertion": "Measured: fuzzy schedules scatter the same 144 blocks across the day; the tallest stack is 17.",
    "evidence": [
     "e2",
     "e4"
    ],
    "visual": "blocks fly from the tower to their measured hour and turn purple; a dashed ghost keeps the tower height; readout falls 144 → 17"
   },
   {
    "assertion": "For plain daily, the scheduler never picks midnight and prefers 02–05 UTC.",
    "evidence": [
     "e1",
     "e3"
    ],
    "visual": "dashed Never band at 00–01, purple Preferred ×3 band at 02–05, busiest column outlined"
   },
   {
    "assertion": "The busiest hour holds under 12% of the fleet; midnight holds none.",
    "evidence": [
     "e4"
    ],
    "visual": "takeaway under the readout"
   }
  ],
  "limits": [
   "daily schedules only: hourly and weekly workflows excluded",
   "first compiled cron only",
   "an hour bucket is not concurrency; run durations are not shown",
   "the midnight tower is a hypothetical counterfactual, not a measurement",
   "skyline shows Mon–Fri; weekends run 111 a day",
   "one repository's fleet",
   "At 030f5fb, 32 of 146 daily workflows use daily around HH:MM; the never and x3 bands apply only to the 114 plain daily ones"
  ]
 },
 "concepts": [
  {
   "stars": 5,
   "name": "Heat map with playhead",
   "metaphor": "none",
   "mechanics": "7 weekdays × 24 UTC hours, purple strength by count with the count in each cell; a playhead sweeps the day; runs-a-day bars on the right; scheduler bands and weekends annotated on later steps",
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
     "heatmap",
     "bar-chart"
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
   "name": "Midnight stampede counterfactual",
   "metaphor": "skyline",
   "mechanics": "144 unit blocks (one per daily workflow) drop into one hypothetical 00 UTC tower, then fly to the measured hour of each compiled fuzzy cron on the same scale; a tallest-stack readout falls from 144 to 17; scheduler bands and the busiest column annotated next",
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
     "unit-chart",
     "big-number"
    ],
    "composition": "single",
    "animation": "morph",
    "scores": {
     "perception": 3,
     "accuracy": 3,
     "memorability": 3,
     "accessibility": 2,
     "originality": 3,
     "performance": 3
    }
   },
   "selected": true,
   "rationale": "One image carries the point: a skyscraper of 144 runs collapses into a flat skyline topping out at 17, on one shared scale, with the counterfactual labelled hypothetical. Beats the heat map, which repeated five identical weekday rows and showed everything at step 0."
  },
  {
   "stars": 9,
   "name": "24-hour clock dial",
   "metaphor": "clock face",
   "mechanics": "each daily workflow a dot on a 24-hour radial dial at its compiled minute, weekday-only dots dimming on Saturday",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 2,
    "surprise": 3,
    "comprehension": 1,
    "originality": 3,
    "feasibility": 2
   },
   "visual": {
    "techniques": [
     "unit-chart"
    ],
    "composition": "single",
    "animation": "outcome-loop",
    "scores": {
     "perception": 1,
     "accuracy": 2,
     "memorability": 3,
     "accessibility": 1,
     "originality": 3,
     "performance": 2
    }
   }
  }
 ],
 "layout": "Measured chart that animates into evidence",
 "interaction": "Show evidence opens schedule-syntax.md (fuzzy schedules scatter run times; fixed shared times create load) at the pinned commit; steps advance with Next",
 "band": {
  "id": "evidence",
  "role": "Second evidence slide: does the factory keep running without stampeding shared infrastructure?"
 },
 "spatial": {
  "candidate": false,
  "reason": "The claim compares the busiest hour with a single tower, so block heights need one flat baseline. A 3D skyline would let front bars cover the hours behind them."
 },
 "visualization": {
  "engines": { "considered": ["matrix", "plot"], "reason": "A weekday by hour matrix was considered but its rows are nearly identical. Counts by hour are a plot question, so 144 unit blocks form a histogram that can also collapse into the midnight tower." },
  "takeaway": "The busiest hour holds under 12% of the fleet. Midnight holds none.",
  "audience": "Universe mainstage developers and engineering leaders who know GitHub Actions cron, not gh-aw internals.",
  "data": "144 daily workflows as unit blocks placed by compiled UTC hour (Mon–Fri row), against a hypothetical tower of all 144 at 00 UTC; weekend total in the source line.",
  "intent": [
   "distribution",
   "comparison"
  ],
  "patterns": [
   "contrast",
   "transformation"
  ],
  "inventory": "#evidence uses a proportional bar to show what share of gh-aw's Go files are tests. Here, one block per daily workflow moves from a hypothetical midnight tower to its measured UTC hour, forming a skyline."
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
   "delight": 3,
   "visual": 3,
   "originality": 3,
   "honesty": 3,
   "coherence": 3
  },
  "notes": "Measured weekday row at the 17 Nov 2026 snapshot; the midnight tower is a labelled hypothetical. A 15 Dec 2026 re-measure finds 146 workflows with the same shape (0 at 00–01, max 17).",
  "tests": {
   "removal": "Without the tower, the skyline still shows the empty midnight and the 17 peak, but loses the scale of what scattering avoided.",
   "substitution": "A skyline of blocks maps one workflow to one block; a heat map shows the same numbers without the spike that never happened.",
   "causality": "The bands are the scheduler's documented weights; the tower is labelled hypothetical, so no measured spike is implied.",
   "diversity": "Concepts differ in technique (heat map, unit-chart counterfactual, radial dial) and animation (playhead, morph, loop).",
   "encoding": "Block height is one shared pitch for tower and skyline, so 144 vs 17 is a true length ratio; counts are printed over each hour; hypothetical blocks are grey, measured blocks purple, each with a text label."
  }
 },
 "metaphor": {
  "world": "skyline",
  "mapping": [
   {
    "source": "tower",
    "target": "all daily workflows firing in one hour under a fixed cron"
   },
   {
    "source": "block",
    "target": "one daily workflow"
   },
   {
    "source": "skyline",
    "target": "the measured spread across UTC hours"
   }
  ],
  "mechanics": [
   "animation: blocks fly from the tower to their measured hour, so scattering is the motion",
   "visualization: one shared block pitch makes 144 vs 17 a true height ratio",
   "evidence: Show evidence opens the fuzzy-schedule docs at the pinned commit"
  ]
 },
 "reconsider": [
  "a re-measure finds any daily workflow at 00–01 UTC",
  "the busiest hour passes 15% of the fleet",
  "the fuzzy scatter weights change upstream"
 ]
}
```
