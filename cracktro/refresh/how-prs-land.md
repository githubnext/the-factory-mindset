---
name: cracktro-refresh-how-prs-land
description: Recompute the measured data on the cracktro "At the median, workflow PRs are under a third the size and still merge within the hour." slide.
---

# Refresh "At the median, workflow PRs are under a third the size and still merge within the hour."

Host plan for slide `#how-prs-land` in `cracktro/`. It uses the read-only helper `cracktro/refresh/how-prs-land.mjs`
(next to this file). The figures were remade from the gh-aw cracktro slide `#how-prs-land` at
github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c, which ships no refresh plan of its own. Load
`.agents/skills/cracktro/SKILL.md` first. Never read `cracktro/deck.js` whole; `grep -n`, then `view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide | Signal mined |
|---|---|---|---|
| any `.github/workflows/*.md` with `safe-outputs: create-pull-request` | `github/gh-aw` | workflow PRs (purple) | slide: the gh-aw history slide's unpublished rules; helper: merged PRs whose body carries `<!-- gh-aw-workflow-id`, `gh-aw-tracker-id` or `gh-aw-expires` |
| Copilot coding agent (not a workflow) | `github/gh-aw` | grey: Copilot ← AW issue / ← human issue / no issue | merged PRs by `copilot-swe-agent`, split by the author of the linked closing issue |
| Maintainers and contributors (not a workflow) | `github/gh-aw` | grey: other | every other merged PR |

## 1. Slide

- Module: `cracktro/deck/how-prs-land.js`.
- CSS prefix `s-hpl-`; group `evidence`; root `frame("u-evidence s-hpl", ...)`.
- Stage and reading tables share `CHARTS` in the module:
  1. `const CHARTS = [...]`: per chart `data` (5 rows × bins, origin order: workflow PRs, Copilot ← AW issue, Copilot ←
     human issue, Copilot no issue, other), `all` (overall median), `wf` (workflow-PR median) and `p90` text.
     The slips, clock hands and labels read the medians; the bins feed the reading tables, the evidence measurements and
     the spread sentence (`SPREAD`) in the evidence note.
  2. `TOTAL` derives from the data. `PITCH` is the height of one changed line and is the same for both slips; at 4.1 px a
     median over about 125 lines would reach the heading, so lower it for both. `SNAPSHOT` labels the source.
  3. The heading, "Three workflow PRs fit inside one.", the period in the source line and the per-origin medians in
     `reading` and `notes` are written separately.
- Also in `cracktro/slides.md` section `{#how-prs-land}`: heading, Summary, captions 2 and 4, and Steps. Leave Reading set to `deck`.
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
- Origin rules of the helper (the slide's 2,724 follows the gh-aw history slide's broader, unpublished rules; see section 4):
  body marker → workflow PR; else `copilot-swe-agent` author → Copilot, split by linked-issue author (a Bot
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
2. Paste `time.data` and `size.data` into `CHARTS[*].data`; update the medians (`all`, `wf`), `p90`, `WINDOW` and
   `SNAPSHOT`. The slips, clock hands and labels follow the medians.
3. If the workflow-PR size median is no longer under a third of the overall median, or its time median passes an hour,
   the Peak no longer holds: reopen the story (see `reconsider`) instead of editing the sentence.
4. Update any affected prose in the slide, the slides.md section and the Story block.

## 6. Validation

```bash
node --check cracktro/deck/how-prs-land.js
node .agents/skills/cracktro/scaffold.mjs --reading          # do not commit captions.js unless asked
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank cracktro/refresh/how-prs-land.md
node .agents/skills/cracktro/serve.mjs --port 0              # then, with the printed URL:
node .agents/skills/cracktro/verify/overflow.mjs <url> how-prs-land
node .agents/skills/cracktro/verify/shoot.mjs <url> how-prs-land --theme light --out "$TMPDIR/hpl"
```

- Every step: slip labels, the clock, the "fit inside one" line and the two source lines clear each other and the deck chrome.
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
  "every gh-aw workflow with a create-pull-request safe output"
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
  "mechanism": "Agentic workflows open pull requests through the create-pull-request safe output, and a person reviews and merges them like any other pull request.",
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
   "claim": "gh-aw documents a gh-aw-workflow-id marker for finding workflow-created items in GitHub search; it does not say every workflow PR carries one.",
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
   "source": "GitHub API; origin by the gh-aw history slide's unpublished rules",
   "window": "same",
   "snapshot": "2026-11-13",
   "uncertainty": "origin rules are broader than the body marker and unpublished; marker-only re-measure (15 Dec 2026) finds 1,995 PRs, 50 min / 39 lines; correlation, not causation"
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
  "thesis": "The pull requests agents open on their own are under a third of the median size on gh-aw, and still merge within the hour.",
  "structure": "reversal",
  "techniques": [
   "specificity",
   "juxtaposition"
  ],
  "beats": [
   {
    "assertion": "The median gh-aw pull request changes 120 lines and merges in 51 minutes.",
    "evidence": [
     "e2",
     "e3"
    ],
    "visual": "a slip of 120 stripes, one per changed line, has passed a one-hour gate; the grey clock hand stops at 51"
   },
   {
    "assertion": "The median workflow pull request passes the same one-hour gate: 34 lines, 55 minutes.",
    "evidence": [
     "e1",
     "e4"
    ],
    "visual": "a purple slip of 34 stripes at the same scale stands beside the tall one; a purple hand stops at 55"
   },
   {
    "assertion": "It is under a third the size.",
    "evidence": [
     "e4"
    ],
    "visual": "three purple copies of the short slip stack on the tall slip with room left over"
   }
  ],
  "limits": [
   "correlation, not causation: workflows scope their own PRs",
   "lines are not review effort",
   "lock files included in size",
   "merge time includes CI and draft time",
   "merged PRs only: closed and still-open PRs are not counted",
   "the 2,724 workflow PRs follow the gh-aw history slide's unpublished rules, not the documented marker; marker-only counting finds 1,995"
  ]
 },
 "concepts": [
  {
   "stars": 11,
   "selected": true,
   "name": "Two slips through the one-hour gate",
   "metaphor": "paper slips passing a toll gate with a one-hour clock",
   "mechanics": "the median PR of each group is a slip with one stripe per changed line at a shared pitch; both pass one gate whose clock dial is an hour; three copies of the short slip then stack on the tall one",
   "rationale": "Size becomes a height anyone can sketch, and the shared gate shows that the time is about the same. Height is exact: 34 and 120 stripes at one pitch, with no padding.",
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
     "unit-chart",
     "illustration"
    ],
    "composition": "juxtaposed",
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
   "stars": 7,
   "name": "Lopsided butterfly of PR tiles",
   "metaphor": "none",
   "mechanics": "per metric, a mirrored unit histogram: 100 purple tiles (1% of workflow PRs each) stack up from a spine of bins, 100 grey tiles (1% of all PRs) hang below; time mirrors, size shears left",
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
     "unit-chart",
     "histogram",
     "small-multiples"
    ],
    "composition": "juxtaposed",
    "animation": "staged-transition",
    "scores": {
     "perception": 3,
     "accuracy": 3,
     "memorability": 1,
     "accessibility": 2,
     "originality": 2,
     "performance": 3
    }
   },
   "rationale": "Normalised piles show the full spread, but reviewers read a predictable histogram pair with nothing to remember. The spread moved to the reading tables and the evidence note."
  },
  {
   "stars": 5,
   "name": "Stacked histograms, one accent",
   "metaphor": "none",
   "mechanics": "two juxtaposed count histograms with workflow PRs as a purple foot on each bar; median ticks",
   "scores": {
    "intent": 3,
    "mapping": 2,
    "evidence": 3,
    "surprise": 1,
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
   "name": "Merge-queue strip",
   "metaphor": "none",
   "mechanics": "a quantile dot strip per origin on a log time axis",
   "scores": {
    "intent": 3,
    "mapping": 2,
    "evidence": 2,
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
     "accuracy": 2,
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
    "evidence": 1,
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
 "layout": "custom: two slips and a gate on one ground line",
 "interaction": "Show evidence opens footers.md (how workflow-created items are marked) at the pinned commit; steps advance with Next",
 "band": {
  "id": "evidence",
  "role": "First evidence slide: does the factory ship?"
 },
 "spatial": {
  "candidate": false,
  "reason": "Slip heights are compared directly at one scale. Perspective would break the one-stripe-is-one-line reading."
 },
 "visualization": {
  "engines": {
   "considered": [
    "plot",
    "decision"
   ],
   "reason": "Two medians per group need a direct height comparison and a one-hour dial, which plain SVG draws exactly. Plot would bring back the binned histograms, which now live in the reading tables; decision would scatter size against speed and imply a trade-off that was not tested."
  },
  "takeaway": "At the median, workflow PRs are under a third the size and still merge within the hour.",
  "audience": "Universe mainstage developers and engineering leaders who know pull requests, not gh-aw internals.",
  "data": "Medians of 18,137 merged PRs and of the 2,724 workflow PRs among them: lines changed and minutes to merge. Bins for both groups are in the reading tables.",
  "intent": [
   "comparison"
  ],
  "patterns": [
   "reveal",
   "contrast"
  ],
  "inventory": "No other true-scale diff slips or gate clock in this deck; the evidence opener uses gauges on a loop belt, workflows-evolve a lineage tree."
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
   "delight": 3,
   "visual": 3,
   "originality": 3,
   "honesty": 3,
   "coherence": 3
  },
  "notes": "Measured; numbers reuse the gh-aw source CHARTS at the 13 Nov 2026 snapshot. The re-measure helper approximates origin rules, so small drift is expected.",
  "tests": {
   "removal": "Without purple the slide still reads as the overall distribution with medians.",
   "substitution": "No metaphor; the chart is the argument.",
   "causality": "No causal claim: the caveat says workflows scope their own PRs.",
   "diversity": "Concepts differ in technique (normalised unit butterfly, stacked count histogram, quantile dot strip, scatter) and composition.",
   "encoding": "Tile count per bin is the share of its group (1 tile = 1%, largest-remainder rounding), stacked 5 wide so pile height compares within and across groups; medians sit inside their bin on a log scale."
  }
 },
 "metaphor": {
  "world": "paper slips passing a toll gate with a one-hour clock",
  "mapping": [
   {
    "source": "slip",
    "target": "the median pull request of a group"
   },
   {
    "source": "stripe",
    "target": "one changed line"
   },
   {
    "source": "clock hand",
    "target": "median minutes from opening to merge"
   },
   {
    "source": "raised barrier",
    "target": "merged"
   }
  ],
  "mechanics": [
   "visualization: one stripe pitch for both slips, so height is lines changed",
   "transition: each slip passes under the lifting barrier while its clock hand turns",
   "revelation: three short slips stack inside the tall one",
   "evidence: Show evidence opens the gh-aw-workflow-id marker docs at the pinned commit, with the spread in its note"
  ]
 },
 "reconsider": [
  "a re-measure moves workflow-PR medians by more than 10%",
  "origin classification changes upstream"
 ]
}
```
