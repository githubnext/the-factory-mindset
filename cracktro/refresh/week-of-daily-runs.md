---
name: cracktro-refresh-week-of-daily-runs
description: Recompute the measured data on the cracktro "No midnight, no stampede: 144 daily workflows, at most 17 an hour." slide and update deck.js.
---

# Refresh "No midnight, no stampede: 144 daily workflows, at most 17 an hour."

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

- Marker: `// ---------- slide: week-of-daily-runs ----------` (`grep -n "slide: week-of-daily-runs" cracktro/deck.js`).
- CSS prefix `s-wodr-`; group `evidence`; root `frame("u-evidence s-wodr", ...)`.
- Measured data lives in that block only (grep each):
  1. `const WD = [...]` (Mon–Fri row) and `const WE = [...]` (Sat–Sun row): workflows per UTC hour 00–23. If the helper
     ever returns different rows for days in the same group (a `dow` other than `*` or `1-5`), give each day its own row.
  2. `W`, `WKND`, `WKD`, `MAX` and `PCT` derive from the rows; the title, lede, totals, annotations, `SAY` and `notes`
     use them.
  3. Literal dates and labels: the `s-wodr-src` source lines (snapshot), `Busiest: … at 05 UTC` (hour of the busiest
     cell) and the `notes` band sentence.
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
2. **Source and notes:** update the snapshot date in the source line and in `notes`; check that the busiest hour is
   still 05 UTC (the `Busiest:` label and the busiest-cell outline column) and that weekends still drop.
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

- Every step: two-digit counts fit their cells, the band labels clear the grid and the `Runs a day` key, and the weekend
  line, Peak and two source lines clear each other and the deck chrome. Stop the preview server afterwards.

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
  "mechanism": "Workflows say schedule: daily; the compiler turns that into a scattered cron derived from the repository and file path, never 00–01 UTC, preferring 02–05 UTC.",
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
   "source": "same heat map; bands from pkg/parser/schedule_fuzzy_scatter.go",
   "window": "point in time",
   "snapshot": "2026-11-17"
  },
  {
   "id": "e4",
   "level": "outcome",
   "claim": "The busiest hour holds 17 workflows (05 UTC on weekdays), under 12% of the fleet.",
   "value": "17",
   "source": "same heat map",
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
  "thesis": "A daily schedule at fleet scale does not stampede: gh-aw's 144 daily workflows never fire at midnight, and no hour carries more than 17.",
  "structure": "recognition",
  "techniques": [
   "specificity",
   "juxtaposition"
  ],
  "beats": [
   {
    "assertion": "A week of daily runs fills hour by hour; 144 runs a day.",
    "evidence": [
     "e2"
    ],
    "visual": "playhead sweeps a weekday × UTC hour heat map while runs-a-day bars count up"
   },
   {
    "assertion": "The scheduler never picks midnight and prefers the quiet early hours.",
    "evidence": [
     "e1",
     "e3"
    ],
    "visual": "dashed Never band at 00–01, purple Preferred ×3 band at 02–05, busiest cell outlined"
   },
   {
    "assertion": "Weekends run lighter: 33 workflows are weekday-only.",
    "evidence": [
     "e2"
    ],
    "visual": "Sat–Sun rows outlined with 111 runs a day, not 144"
   },
   {
    "assertion": "The busiest hour holds under 12% of the fleet; midnight holds none.",
    "evidence": [
     "e4"
    ],
    "visual": "one-line takeaway under the grid"
   }
  ],
  "limits": [
   "daily schedules only: hourly and weekly workflows excluded",
   "first compiled cron only",
   "an hour bucket is not concurrency; run durations are not shown",
   "one repository's fleet"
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
   },
   "selected": true,
   "rationale": "Keeps the source heat map exactly (reviewer fix: finding in the title, annotated hot band and weekends); every number is on screen, and the playhead makes 'a week of runs' literal."
  },
  {
   "stars": 7,
   "name": "Midnight stampede counterfactual",
   "metaphor": "rush hour",
   "mechanics": "first stack all 144 workflows on 00:00 as a fixed cron would, then let them scatter into the measured hours",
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
     "unit-chart",
     "bar-chart"
    ],
    "composition": "single",
    "animation": "morph",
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
 "layout": "Measured chart that animates into evidence: a heat map swept by a playhead, then annotated",
 "interaction": "Show evidence opens schedule-syntax.md (fuzzy schedules scatter run times) at the pinned commit; steps advance with Next",
 "band": {
  "id": "evidence",
  "role": "Second evidence slide: does the factory keep running all week without stampeding?"
 },
 "visualization": {
  "takeaway": "The busiest hour holds under 12% of the fleet. Midnight holds none.",
  "audience": "Universe mainstage developers and engineering leaders who know GitHub Actions cron, not gh-aw internals.",
  "data": "144 daily workflows placed by weekday and compiled UTC hour: two 24-hour rows (Mon–Fri, Sat–Sun) and runs a day.",
  "intent": [
   "distribution",
   "temporal"
  ],
  "patterns": [
   "overview-to-detail",
   "rhythm"
  ],
  "inventory": "No other heat map in this deck; #how-prs-land uses histograms."
 },
 "review": {
  "stage": "slide",
  "reviewer": "self",
  "scores": {
   "intent": 3,
   "mechanism": 3,
   "grounding": 3,
   "significance": 2,
   "metaphor": 1,
   "delight": 2,
   "visual": 3,
   "originality": 2,
   "honesty": 3,
   "coherence": 3
  },
  "notes": "Measured; rows reuse the gh-aw source block at the 17 Nov 2026 snapshot. A 15 Dec 2026 re-measure finds 146 workflows with the same shape (0 at 00–01, max 17).",
  "tests": {
   "removal": "Without the band annotations the grid still shows the empty midnight columns and the early-morning peak.",
   "substitution": "No metaphor; the heat map is the argument.",
   "causality": "The bands are the scheduler's documented weights, not inferred from the data.",
   "diversity": "Concepts differ in technique (heat map, unit-chart counterfactual, radial dial) and animation.",
   "encoding": "Cell purple strength is linear in count on a shared 0–17 scale with the count printed; bar length is runs a day on a 0–144 scale."
  }
 },
 "metaphor": {
  "world": "none",
  "mapping": [],
  "mechanics": [
   "visualization: a playhead sweeping UTC hours makes the schedule a literal day",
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
