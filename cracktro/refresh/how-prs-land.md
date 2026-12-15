---
name: cracktro-refresh-how-prs-land
description: Recompute the measured data on the cracktro "Workflow PRs merge in 55 minutes with a median of 34 lines." slide and update deck.js.
---

# Refresh "Workflow PRs merge in 55 minutes with a median of 34 lines."

Host plan for slide `#how-prs-land` in `cracktro/`. It uses the read-only helper `cracktro/refresh/how-prs-land.mjs`
(next to this file). The figures were remade from the gh-aw cracktro slide `#how-prs-land` at
github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c, which ships no refresh plan of its own. Load
`.agents/skills/cracktro/SKILL.md` first. Never read `cracktro/deck.js` whole; `grep -n`, then `view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide | Signal mined |
|---|---|---|---|
| any `.github/workflows/*.md` with `safe-outputs: create-pull-request` | `github/gh-aw` | workflow PRs (purple) | merged PRs whose body carries `<!-- gh-aw-workflow-id`, `gh-aw-tracker-id` or `gh-aw-expires` |
| Copilot coding agent (not a workflow) | `github/gh-aw` | grey: Copilot ← AW issue / ← human issue / no issue | merged PRs by `copilot-swe-agent`, split by the author of the linked closing issue |
| Maintainers and contributors (not a workflow) | `github/gh-aw` | grey: other | every other merged PR |

## 1. Slide

- Marker: `// ---------- slide: how-prs-land ----------` (`grep -n "slide: how-prs-land" cracktro/deck.js`).
- CSS prefix `s-hpl-`; group `evidence`; root `frame("u-evidence s-hpl", ...)`.
- Measured data lives in that block only (grep each):
  1. `const CHARTS = [...]`: per chart `data` (5 rows × bins, origin order: workflow PRs, Copilot ← AW issue, Copilot ←
     human issue, Copilot no issue, other), `all` / `allTxt` (overall median), `wf` / `wfTxt` (workflow-PR median) and
     `p90` text. `edges` place the median ticks; leave them unless the bins change.
  2. `const TOTAL = 18137;` (sum of all cells in either chart). The legend counts derive from the data.
  3. The title (`55 minutes`, `34 lines`), the `s-hpl-peak` text (`under a third of the median PR's size, merged within
     the hour`) and the `s-hpl-src` source line (window and snapshot).
  4. `SAY[...]` and `notes:` repeat medians, per-origin medians and dates.
- Also in `cracktro/slides.md` section `{#how-prs-land}`: heading, Summary, captions 2 and 4, Steps and Reading tables.
- Also the Story block below (evidence `e2`–`e5`).

## 2. Window & snapshot

- Created window: PRs opened 12 Aug 2025 (first gh-aw PR) through GA 28 Oct 2026, merged by 13 Nov 2026 (UTC, inclusive).
  The created window is fixed at GA; only extend it when the talk's story moves past launch.
- Snapshot = the day the query runs; merges after `MERGED_BY` are excluded so late merges do not drift the bins.
- Baseline: 18,137 merged PRs, snapshot 2026-11-13 (from the gh-aw slide at the pinned commit).

## 3. Sources

- GitHub GraphQL `repository.pullRequests(states: MERGED)`: `createdAt`, `mergedAt`, `additions`, `deletions`, `body`,
  `author`, `closingIssuesReferences.author`.
- Time to merge = `mergedAt − createdAt` (includes draft and CI time). Size = `additions + deletions` (lock files included).
- Origin rules: body marker → workflow PR; else `copilot-swe-agent` author → Copilot, split by linked-issue author (a Bot
  author = workflow-written issue; none linked = no issue); else other. The Show evidence panel quotes
  `docs/src/content/docs/reference/footers.md` lines 61–68 at the pinned commit (line 63: the `gh-aw-workflow-id` marker).

## 4. Queries

Read-only, needs `gh auth status` OK (about 360 GraphQL pages; ~40 min):

```bash
CACHE="$TMPDIR/hpl-rows.json" node cracktro/refresh/how-prs-land.mjs 2025-08-12 2026-10-28 2026-11-13 > "$TMPDIR/hpl.json"
# SRC_REPO=owner/repo to point at another repository; CACHE reuses fetched rows on a re-run
```

| JSON | Definition | Slide (13 Nov 2026) |
|---|---|---|
| `merged` | PRs in the window | 18,137 |
| `counts.workflow` | workflow PRs | 2,724 |
| `time.median` / `time.p90` | overall time to merge | 51m / 6.1h |
| `time.medians` | per origin | 55m, 58m, 2.2h, 39m, 35m |
| `time.data` | 5 × 7 bin counts | see `CHARTS[0].data` |
| `size.median` / `size.p90` | overall lines changed | 120 / 1,560 |
| `size.medians` | per origin | 34, 102, 257, 176, 187 |
| `size.data` | 5 × 6 bin counts | see `CHARTS[1].data` |

Re-measure on 15 Dec 2026 (same window, helper as committed): 18,137 merged; overall 51m / p90 6.1h and 120 lines /
p90 1,557 reproduce exactly. Origins drift because the marker rule is narrower than the gh-aw history slide's (unpublished)
rules: workflow 1,995 PRs, 50m / 39 lines (slide 2,724, 55m / 34); AW issue 1.0h / 103; human issue 2.2h / 257 and no issue
39m / 176 match; other 39m / 82 (slide 35m / 187), absorbing about 730 workflow PRs without a marker. The slide keeps the
13 Nov 2026 source figures; the Peak (under a third of the size, within the hour) holds under both classifications.

## 5. Update steps

1. Run the query; keep `$TMPDIR/hpl.json`.
2. Paste `time.data` and `size.data` into `CHARTS[*].data`; update `TOTAL`, the medians (`all`, `wf` and their text) and
   `p90`. If a bin tops 6,600 raise `YMAX` and the `TICKS`.
3. If the workflow-PR size median is no longer under a third of the overall median, or its time median passes an hour,
   the Peak no longer holds: reopen the story (see `reconsider`) instead of editing the sentence.
4. Rewrite the title, peak, source line, `SAY`, `notes`, the slides.md section and the Story block.

## 6. Validation

```bash
node --check cracktro/deck.js
node .agents/skills/cracktro/scaffold.mjs --reading          # do not commit captions.js unless asked
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank cracktro/refresh/how-prs-land.md
node .agents/skills/cracktro/serve.mjs --port 0              # then, with the printed URL:
node .agents/skills/cracktro/verify/overflow.mjs <url> how-prs-land
node .agents/skills/cracktro/verify/shoot.mjs <url> how-prs-land --theme light --out "$TMPDIR/hpl"
```

- Every step: median labels, legend, peak and the two source lines clear each other and the deck chrome.
- Stop the preview server afterwards.

## 7. Pitfalls

- Correlation, not causation: workflows scope their own PRs; never say small PRs *cause* fast merges.
- The helper's origin rules approximate the gh-aw history slide's (marker-only finds ~730 fewer workflow PRs, mostly
  older ones; widen the rule, e.g. bot authors or safe-output branch names, before replacing the slide's origin split); Copilot PRs whose issue a workflow drafted through a
  user token count as human-written, as do issues drafted in the Copilot app or CLI.
- Lock files inflate size; keep "lines added + removed", not "code".
- Colours: workflow PRs purple (agent work), every other origin one grey; never a second accent.

## Story

Dossier for `#how-prs-land` (`.cracktro-work/` is gitignored, so it lives here).

```json story
{
 "id": "how-prs-land",
 "workflows": [
  "every gh-aw workflow with a create-pull-request safe output (gh-aw-workflow-id marker)"
 ],
 "sources": [
  "gh-aw cracktro #how-prs-land @030f5fb",
  "GitHub API merged PRs of github/gh-aw (snapshot 13 Nov 2026)"
 ],
 "status": "measured",
 "intent": {
  "source": "prompt",
  "provenance": [
   "Coordinator brief: port gh-aw cracktro #how-prs-land @030f5fb with its reviewer fix (accent only workflow PRs, keep bins and median ticks, one takeaway)",
   "gh-aw docs/src/cracktro/slides.md {#how-prs-land} notes @030f5fb"
  ],
  "problem": "Audiences assume agent-authored pull requests are huge diffs that pile up waiting for review.",
  "outcome": "Small, scoped agent work reaches main about as fast as everything else.",
  "mechanism": "Agentic workflows open pull requests through the create-pull-request safe output, each carrying a gh-aw-workflow-id marker, and a person reviews and merges them like any other pull request.",
  "beneficiaries": "Maintainers who review and merge agent pull requests; teams deciding whether a factory can ship.",
  "success": [
   "Workflow PRs merge within the hour at the median",
   "Workflow PRs are smaller than the typical PR"
  ],
  "questions": [
   "How long do merged PRs take to land, by origin?",
   "How big are they, by origin?"
  ],
  "evolution": []
 },
 "evidence": [
  {
   "id": "e1",
   "level": "mechanism",
   "claim": "Pull requests a gh-aw workflow opens keep a gh-aw-workflow-id marker in their body, so they can be found and counted.",
   "source": "github/gh-aw docs/src/content/docs/reference/footers.md L61-L68 @030f5fb"
  },
  {
   "id": "e2",
   "level": "outcome",
   "claim": "18,137 gh-aw PRs merged; median time to merge 51 min, 90% within 6.1 h.",
   "value": "51 min",
   "source": "GitHub API, merged PRs of github/gh-aw (gh-aw cracktro #how-prs-land data)",
   "window": "opened 12 Aug 2025 – 28 Oct 2026, merged by 13 Nov 2026",
   "snapshot": "2026-11-13",
   "uncertainty": "merge time includes waiting for CI and reviewers; draft time counts"
  },
  {
   "id": "e3",
   "level": "outcome",
   "claim": "Median size 120 lines added + removed, 90% under 1,560.",
   "value": "120 lines",
   "source": "GitHub API additions + deletions",
   "window": "same",
   "snapshot": "2026-11-13",
   "uncertainty": "lock files included, inflating some sizes"
  },
  {
   "id": "e4",
   "level": "outcome",
   "claim": "The 2,724 workflow PRs merged in a median 55 min with a median 34 lines.",
   "value": "55 min / 34 lines",
   "source": "GitHub API; origin by body marker",
   "window": "same",
   "snapshot": "2026-11-13",
   "uncertainty": "origin classification by marker; correlation, not causation"
  },
  {
   "id": "e5",
   "level": "context",
   "claim": "Copilot coding agent PRs from workflow-written issues 58 min / 102 lines; from human-written issues 2.2 h / 257 lines; no linked issue 39 min / 176 lines; other 35 min / 187 lines.",
   "source": "GitHub API; linked-issue author",
   "window": "same",
   "snapshot": "2026-11-13",
   "uncertainty": "issues drafted in the Copilot app or CLI count as human-written"
  }
 ],
 "narrative": {
  "patterns": [
   "discovery",
   "irony"
  ],
  "thesis": "The pull requests agents open on their own are the smallest on gh-aw, under a third of the median size, and still merge within the hour.",
  "structure": "reversal",
  "techniques": [
   "specificity",
   "juxtaposition"
  ],
  "beats": [
   {
    "assertion": "Most gh-aw pull requests land within hours; the median in 51 minutes.",
    "evidence": [
     "e2"
    ],
    "visual": "grey time-to-merge histogram with a dashed median tick"
   },
   {
    "assertion": "The median pull request changes 120 lines.",
    "evidence": [
     "e3"
    ],
    "visual": "grey lines-changed histogram with a dashed median tick"
   },
   {
    "assertion": "Workflow pull requests merge just as fast at a fraction of the size.",
    "evidence": [
     "e1",
     "e4"
    ],
    "visual": "purple foot of each bar plus purple median ticks at 55 min and 34 lines"
   },
   {
    "assertion": "Under a third of the size, within the hour.",
    "evidence": [
     "e4"
    ],
    "visual": "one-line takeaway under the charts"
   }
  ],
  "limits": [
   "correlation, not causation: workflows scope their own PRs",
   "lines are not review effort",
   "lock files included in size",
   "merge time includes CI and draft time"
  ]
 },
 "concepts": [
  {
   "stars": 5,
   "name": "Stacked histograms, one accent",
   "metaphor": "none",
   "mechanics": "two juxtaposed count histograms; every origin grey except workflow PRs in purple at the foot; median ticks for all and for workflow PRs",
   "scores": {
    "intent": 3,
    "mapping": 3,
    "evidence": 3,
    "surprise": 2,
    "comprehension": 3,
    "originality": 1,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "histogram",
     "stacked-bar"
    ],
    "composition": "juxtaposed",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 3,
     "accuracy": 3,
     "memorability": 2,
     "accessibility": 3,
     "originality": 1,
     "performance": 3
    }
   },
   "selected": true,
   "rationale": "Keeps the source bins and median ticks exactly (reviewer fix), reads in seconds on a mainstage, and the single purple accent makes the workflow-PR contrast the only thing to look at."
  },
  {
   "stars": 7,
   "name": "Merge-queue strip",
   "metaphor": "conveyor belt",
   "mechanics": "a quantile dot strip per origin on a log time axis, dots rolling onto a belt to main",
   "scores": {
    "intent": 3,
    "mapping": 2,
    "evidence": 3,
    "surprise": 2,
    "comprehension": 2,
    "originality": 2,
    "feasibility": 2
   },
   "visual": {
    "techniques": [
     "quantile-dotplot",
     "strip-plot"
    ],
    "composition": "single",
    "animation": "staged-transition",
    "scores": {
     "perception": 2,
     "accuracy": 3,
     "memorability": 2,
     "accessibility": 2,
     "originality": 2,
     "performance": 2
    }
   }
  },
  {
   "stars": 9,
   "name": "Size vs speed scatter",
   "metaphor": "none",
   "mechanics": "every PR as a dot by size and time to merge, workflow PRs clustering bottom-left",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 2,
    "surprise": 3,
    "comprehension": 1,
    "originality": 2,
    "feasibility": 1
   },
   "visual": {
    "techniques": [
     "scatter-plot"
    ],
    "composition": "single",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 1,
     "accuracy": 2,
     "memorability": 3,
     "accessibility": 1,
     "originality": 2,
     "performance": 1
    }
   }
  }
 ],
 "layout": "Measured chart that animates into evidence",
 "interaction": "Show evidence opens footers.md (how workflow-created items are marked) at the pinned commit; steps advance with Next",
 "band": {
  "id": "evidence",
  "role": "First evidence slide: does the factory ship?"
 },
 "visualization": {
  "takeaway": "Workflow PRs: under a third of the median PR's size, merged within the hour.",
  "audience": "Universe mainstage developers and engineering leaders who know pull requests, not gh-aw internals.",
  "data": "18,137 merged PRs binned by time to merge (7 bins) and lines changed (6 bins), split into 5 origins; per-origin medians.",
  "intent": [
   "distribution",
   "comparison"
  ],
  "patterns": [
   "reveal",
   "contrast"
  ],
  "inventory": "No other histogram in this deck; the process band uses bar charts and flow diagrams."
 },
 "review": {
  "stage": "slide",
  "reviewer": "self",
  "scores": {
   "intent": 3,
   "mechanism": 2,
   "grounding": 3,
   "significance": 3,
   "metaphor": 1,
   "delight": 2,
   "visual": 3,
   "originality": 2,
   "honesty": 3,
   "coherence": 3
  },
  "notes": "Measured; numbers reuse the gh-aw source CHARTS at the 13 Nov 2026 snapshot. The re-measure helper approximates origin rules, so small drift is expected.",
  "tests": {
   "removal": "Without the purple accent the slide still reads as two distributions with medians.",
   "substitution": "No metaphor; the chart is the argument.",
   "causality": "No causal claim: the caveat says workflows scope their own PRs.",
   "diversity": "Concepts differ in technique (stacked histogram, quantile dot strip, scatter) and composition.",
   "encoding": "Bar height is PR count per bin on a shared 0–6.6k scale; median ticks sit inside their bin on a log scale."
  }
 },
 "metaphor": {
  "world": "none",
  "mapping": [],
  "mechanics": [
   "visualization: one purple accent on grey histograms isolates the workflow PRs",
   "evidence: Show evidence opens the gh-aw-workflow-id marker docs at the pinned commit"
  ]
 },
 "reconsider": [
  "a re-measure moves workflow-PR medians by more than 10%",
  "origin classification changes upstream"
 ]
}
```
