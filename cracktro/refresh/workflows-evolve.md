---
name: cracktro-refresh-workflows-evolve
description: Recompute the measured data on the cracktro "Go Fan was edited 42 times; its own runs will now pick the next prompt." slide and update deck.js.
---

# Refresh "Go Fan was edited 42 times; its own runs will now pick the next prompt."

Host plan for slide `#workflows-evolve` in `cracktro/`, adapted from the cracktro skill's
`.agents/skills/cracktro/refresh/workflows-evolve-runs-select.md`. It uses the read-only helper
`cracktro/refresh/workflows-evolve.sh` (next to this file), which calls the GitHub API through `gh` (no checkout). The
figures were remade from the gh-aw cracktro slide `#workflows-evolve` at github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c.
Load `.agents/skills/cracktro/SKILL.md` first. Never read `cracktro/deck.js` whole; `grep -n`, then `view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide | Signal mined |
|---|---|---|---|
| `.github/workflows/go-fan.md` (Go Fan: reviews one Go dependency every weekday) | `github/gh-aw` | the trunk: one tick per commit, eight named behaviour changes as dots, the A/B panel: A's open-ended research cloud vs B's capped research set, held at a gate of three scales whose shaded pass zones are the decision rule | git history of the file (commit days) and its first and current front matter |

## 1. Slide

- Marker: `// ---------- slide: workflows-evolve ----------` (`grep -n "slide: workflows-evolve" cracktro/deck.js`).
- CSS prefix `s-wfe-`; group `evidence`; root `frame("u-evidence s-wfe", ...)`.
- Measured data lives in that block only (grep each):
  1. `const DATES = [...]`: UTC commit day of every commit touching go-fan.md up to the snapshot, oldest first. `N`
     (the count) derives from it and feeds the axis key, the closing line, `SAY`, `notes` and the source line.
  2. `const MUT = [...]`: the eight named behaviour changes `[commit day, setting, first value, value now]`; each
     commit day must also appear in `DATES`. Each becomes a dot on the trunk; `EXP` indexes the A/B experiment (ringed).
     First → now values appear only in `notes`, not on stage.
  3. `GAUGES`: the experiment block's decision rule (minimum_effect 3 at confidence 0.95, completeness >=0.90,
     tool failures <=5) and `min_samples` 20 in the panel header.
  4. Literals: `D0`/`SPAN`/`SNAP` (axis window and snapshot line), the title (`${N}` via `N`), the `s-wfe-src` source line
     ("29 Nov 2025–17 Nov 2026", "snapshot 2 Dec 2026") and the `notes` sentence ("by 17 Nov 2026").
  5. The `evidence({...})` literal quotes go-fan.md lines 39–63 at the pinned commit (graders, eval, experiment and its decision rule).
- Also in `cracktro/slides.md` section `{#workflows-evolve}`: heading, Summary, captions, Steps and Reading table.
- Also the Story block below (evidence `e2`–`e4`).

## 2. Window & snapshot

- Window: the file's whole history, 29 Nov 2025 (first commit 6c88dce) to the snapshot, 2 Dec 2026 (inclusive, UTC).
- Baseline: 42 commits; last 4cec68a, committed 17 Nov 2026 17:41 −0800 = 18 Nov 2026 01:41 UTC. The slide text keeps
  the source's committer-local "17 Nov 2026"; `DATES` and the helper use UTC days, so the last dot sits on 18 Nov.
- At the pinned commit 030f5fb the file has 44 commits: two landed after the snapshot and are excluded.

## 3. Sources

- github/gh-aw (public): `GET /repos/github/gh-aw/commits?path=.github/workflows/go-fan.md&until=<snapshot>`.
- Genome: front matter of go-fan.md at 6c88dce (first) and at 030f5fb (now); values are abridged labels, not quotes.
- Named behaviour changes (SHA, UTC day, gene): 1e57bd7 2025-12-10 deps; 1cb5173 2025-12-19 strict; 1a3ceed 2026-04-02
  imports; b470e73 2026-05-01 cache; fb462ca 2026-05-08 output; c0ab6c6 2026-08-27 network; af6f1e3 2026-10-15
  experiment (graders, eval, A/B); 0700493 2026-11-03 model. SHAs stay here; the slide shows no authors or PR numbers.
- Show evidence quotes go-fan.md L39–L63 at 030f5fb.

## 4. Queries

Read-only; needs gh (authenticated) and jq; seconds:

```bash
cracktro/refresh/workflows-evolve.sh 2026-12-02 > "$TMPDIR/wfe.json"   # arg: snapshot day, inclusive, UTC
jq '{commits, first, last}' "$TMPDIR/wfe.json"
jq -c '.dates' "$TMPDIR/wfe.json"                                      # paste into DATES
```

Output: `{ snapshot, file, commits, first, last, dates: [YYYY-MM-DD, ...], log: [{sha, day, subject}] }`.

| JSON | Slide (snapshot 2 Dec 2026) |
|---|---|
| `commits` | 42 |
| `first` | 2025-11-29T18:31:20Z (6c88dce) |
| `last` | 2026-11-18T01:41:59Z (4cec68a; 17 Nov local) |
| `dates` | equals `DATES` in deck.js (checked 2026-12, `match true`) |
| `log[].sha` | contains the eight `MUT` SHAs above on their `MUT` days |

## 5. Update steps

1. **Data:** replace `DATES`; if the window grows past Dec 2026, widen `SPAN` and the month ticks (13 by default).
2. **Named changes:** read new commit subjects in `log`; only name a commit in `MUT` when it changes behaviour a reviewer
   would notice (not formatting or recompiles). Keep at most eight rows; update the list in `notes`.
3. **Text:** the title count follows `N`, the source lines, `notes` and the slides.md section; check the notes'
   "now" values against the current front matter. If the experiment reaches a call, mark its result on the gate's
   scales (with source) instead of leaving them empty.
4. Rewrite the Story block below.

## 6. Validation

```bash
node --check cracktro/deck.js
node .agents/skills/cracktro/scaffold.mjs --reading          # do not commit captions.js unless asked
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank cracktro/refresh/workflows-evolve.md
node .agents/skills/cracktro/serve.mjs --port 0              # then, with the printed URL:
node .agents/skills/cracktro/verify/overflow.mjs <url> workflows-evolve
node .agents/skills/cracktro/verify/shoot.mjs <url> workflows-evolve --theme light --out "$TMPDIR/wfe"
```

- Every step: the dots and ring stay on the trunk clear of the month labels, the fork rows and the text between them do
  not overlap, and the source line clears the deck chrome. Stop the preview server afterwards.

## 7. Pitfalls

- **Commits are not runs:** each dot is an edit to the file, not a run; many edits are fleet-wide (recompiles, shared
  imports). The title claims only that runs now test the next version (the A/B experiment), not that past edits were run-driven.
- **Time zone:** the API returns UTC; the gh-aw source used committer-local days. Keep one convention per artefact.
- **Renames:** the API's `path` filter does not follow renames; if go-fan.md is renamed, query both paths.
- Colours: purple (agent work) for named changes and the fork; grey for other commits; A solid vs B dashed, never colour alone.
- **No result yet on stage:** a dashed pill in the gate says "? awaiting ≥20 runs each" and the pass zones are dashed outlines with no marker; A's cloud is uncountable and fading: scope, not a count.

## Story

Dossier for `#workflows-evolve` (`.cracktro-work/` is gitignored, so it lives here).

```json story
{
 "id": "workflows-evolve",
 "workflows": [
  "go-fan (github/gh-aw .github/workflows/go-fan.md)"
 ],
 "sources": [
  "gh-aw cracktro #workflows-evolve @030f5fb",
  "github/gh-aw git history of .github/workflows/go-fan.md (42 commits to snapshot 2 Dec 2026)",
  "github/gh-aw .github/workflows/go-fan.md @6c88dce (first) and @030f5fb (now)"
 ],
 "status": "measured",
 "intent": {
  "source": "prompt",
  "provenance": [
   "Coordinator brief: port gh-aw cracktro #workflows-evolve @030f5fb with its reviewer fix (42 commits in grey on a time axis, 8 named mutations accented one per step, genome rows flipping, Peak on the A/B graders variant)",
   "gh-aw docs/src/cracktro/slides.md {#workflows-evolve} notes @030f5fb",
   "Round-2 judge fix: one-case lineage with progressive disclosure; collapse named changes to dots; the A/B fork is the single focal point; no grader result shown unless measured"
  ],
  "problem": "A first agentic workflow is never right; teams fear they must design it perfectly up front.",
  "outcome": "Workflows improve continuously from their own runs, one small reviewed edit at a time.",
  "mechanism": "Small reviewed Markdown edits keep changing the workflow. Since Oct 2026 an A/B experiment splits its own runs between a control and a candidate prompt, scored by graders and an eval.",
  "beneficiaries": "Maintainers who own agentic workflows; teams starting their first one.",
  "success": [
   "The workflow keeps changing after it ships",
   "Its own runs test the next version"
  ],
  "questions": [
   "How often does one workflow change after it ships?",
   "What kinds of change does it go through?"
  ],
  "evolution": []
 },
 "evidence": [
  {
   "id": "e1",
   "level": "mechanism",
   "claim": "go-fan.md declares graders (execution-step-count, tool-failure-count), an eval (module_review_completeness) and an A/B experiment (prompt_tightening_v1, control vs a candidate that bounds Step 3 research; metric execution-step-count, guardrails completeness >=0.90 and tool failures <=5, min 20 samples, minimum effect 3 at 0.95 confidence).",
   "source": "github/gh-aw .github/workflows/go-fan.md L39-L63 @030f5fb"
  },
  {
   "id": "e2",
   "level": "activity",
   "claim": "go-fan.md changed through 42 commits from 29 Nov 2025 to 17 Nov 2026.",
   "value": "42 commits",
   "source": "GitHub API commits?path=.github/workflows/go-fan.md (cracktro/refresh/workflows-evolve.sh)",
   "window": "29 Nov 2025 – 2 Dec 2026",
   "snapshot": "2026-12-02",
   "uncertainty": "commits, not runs; many are fleet-wide recompiles or shared edits"
  },
  {
   "id": "e3",
   "level": "activity",
   "claim": "Eight commits are named behaviour changes: recent deps first, strict mode, shared Go analysis import, explicit cache, issue output, network fallback, A/B experiment with graders and eval, economy model routing.",
   "value": "8 named",
   "source": "commits 1e57bd7, 1cb5173, 1a3ceed, b470e73, fb462ca, c0ab6c6, af6f1e3, 0700493",
   "window": "Dec 2025 – Nov 2026",
   "snapshot": "2026-12-02",
   "uncertainty": "the selection of named mutations is editorial (from the gh-aw source slide)"
  },
  {
   "id": "e4",
   "level": "outcome",
   "claim": "Since 15 Oct 2026 an experiment splits Go Fan's runs between a control and a candidate prompt, with a call after 20 runs per variant.",
   "value": "A/B, 20 runs per variant",
   "source": "commit af6f1e3; go-fan.md experiments block @030f5fb",
   "window": "point in time",
   "snapshot": "2026-12-02",
   "uncertainty": "no experiment result is measured or shown"
  }
 ],
 "narrative": {
  "patterns": [
   "evolution",
   "unfinished"
  ],
  "thesis": "A workflow does not have to be right on day one: Go Fan was edited 42 times in a year; its own runs will now pick the next prompt by three bars: ≥3 fewer steps without hurting the review, over 20+ runs each.",
  "structure": "recognition",
  "techniques": [
   "specificity",
   "juxtaposition"
  ],
  "beats": [
   {
    "assertion": "Go Fan kept changing after it shipped: 42 commits in a year.",
    "evidence": [
     "e2"
    ],
    "visual": "a trunk grows with 42 ticks at true commit days"
   },
   {
    "assertion": "Eight of those commits changed its behaviour.",
    "evidence": [
     "e3"
    ],
    "visual": "eight purple dots light up on the trunk; detail in notes"
   },
   {
    "assertion": "Since 15 Oct a leaner prompt is set up to run against the current one, 20 runs per variant.",
    "evidence": [
     "e1",
     "e4"
    ],
    "visual": "the 15 Oct dot is ringed and opens into a panel below: row A current sprawls through open-ended research (uncountable fading cloud) while the trunk dims; row B leaner has README and 3 releases as solid blocks and up to 5 searches as dashed outlines on a dashed rail; header 'Research scope (sketch) · ≥20 runs each · no result yet'; A's cloud ends '… no cap'"
   },
   {
    "assertion": "B wins only if it takes fewer steps without hurting the review.",
    "evidence": [
     "e1",
     "e4"
    ],
    "visual": "a two-post gate drops in front of B with three scales whose pass zones are shaded: fewer steps >=3 at 95% conf., review complete >=0.90, tool failures <=5; no result marker"
   }
  ],
  "limits": [
   "one workflow's history",
   "commits, not runs: not every edit is driven by Go Fan's own runs",
   "runs so far and any experiment result are not shown; A's cloud sketches open-ended research scope, not a count; B's blocks are the prompt's caps (searches dashed: up to 5)",
   "which commits count as named changes is an editorial pick"
  ]
 },
 "concepts": [
  {
   "stars": 11,
   "name": "Trunk with an A/B gate panel: research sprawl vs bounded blocks",
   "metaphor": "none",
   "mechanics": "42 commit ticks on a true-dated trunk ending at the snapshot; eight named changes as bare dots (close pairs on stems); the ringed 15 Oct dot opens into a panel below: control as an uncountable, fading research cloud, candidate as README + 3 release blocks and 5 dashed search outlines (a cap) on a dashed rail held at a gate of three scales whose shaded pass zones are the decision rule",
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
     "timeline",
     "custom:research-sprawl-vs-blocks"
    ],
    "composition": "custom:ab-gate-gauges",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 3,
     "accuracy": 3,
     "memorability": 3,
     "accessibility": 3,
     "originality": 3,
     "performance": 3
    }
   },
   "selected": true,
   "rationale": "Applies the judges' fixes: the history collapses to ticks and dots, and the single focal point is the A/B panel: an uncapped research sprawl (labelled sketch) against B's capped research set, then a gate of three scales whose shaded pass zones are the decision rule. No run count or result is drawn."
  },
  {
   "stars": 5,
   "name": "Commit timeline with a flipping genome",
   "metaphor": "genome sequencing",
   "mechanics": "42 grey commit dots on a time axis stacked by week; the eight named mutations turn purple step by step while a genome table flips first → now; Peak rings the A/B graders mutation",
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
     "timeline",
     "dot-plot",
     "table"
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
   "selected": false
  },
  {
   "stars": 7,
   "name": "Lineage tree with labelled mutation leaves",
   "metaphor": "evolution",
   "mechanics": "a trunk with one tick per commit; eight named mutations grow as branches to leaves labelled gene, first → now; the tip forks into A and B",
   "scores": {
    "intent": 3,
    "mapping": 2,
    "evidence": 3,
    "surprise": 2,
    "comprehension": 2,
    "originality": 3,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "custom:phylogeny-tree",
     "timeline"
    ],
    "composition": "custom:lineage-trunk",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 2,
     "accuracy": 3,
     "memorability": 2,
     "accessibility": 2,
     "originality": 3,
     "performance": 3
    }
   },
   "selected": false
  },
  {
   "stars": 9,
   "name": "Diff strip of the Markdown",
   "metaphor": "none",
   "mechanics": "the go-fan.md front matter as code; each mutation's diff lights up in place",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 3,
    "surprise": 1,
    "comprehension": 2,
    "originality": 1,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "code-listing"
    ],
    "composition": "single",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 2,
     "accuracy": 3,
     "memorability": 1,
     "accessibility": 2,
     "originality": 1,
     "performance": 3
    }
   }
  }
 ],
 "layout": "custom: trunk of commit ticks; the 15 Oct dot drops into a wide panel with two slotted rails meeting at a call, scoring chips and a human review",
 "interaction": "Show evidence opens go-fan.md L39–L48 (graders, eval, experiment) at the pinned commit; steps advance with Next",
 "band": {
  "id": "evidence",
  "role": "Third evidence slide: the factory improves itself; workflows evolve from their own runs."
 },
 "spatial": {
  "candidate": false,
  "reason": "Edits are positions on a calendar axis and the experiment is one branch from its end. Both fit on a plane without crossing, so depth would only blur the dates."
 },
 "visualization": {
  "engines": { "considered": ["plot", "hierarchy"], "reason": "Commit days on a date axis suit plot. Hierarchy would suit the variants as branches, but only one fork exists and its runs are not weights. A dated trunk with one fork shows both." },
  "takeaway": "Go Fan was edited 42 times; its own runs will now pick the next prompt.",
  "audience": "Universe mainstage developers and engineering leaders who know GitHub Actions and pull requests, not gh-aw internals.",
  "data": "42 commit days of go-fan.md, eight named behaviour-change days, and the experiment's 20 runs per variant.",
  "intent": [
   "temporal",
   "comparison"
  ],
  "patterns": [
   "journey",
   "transformation"
  ],
  "inventory": "No other commit timeline or forked experiment in this deck; #week-of-daily-runs uses a heat map."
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
  "notes": "Measured; dates and SHAs reproduce the gh-aw source block at the 2 Dec 2026 snapshot via the GitHub API. Round 2: biology labels and was → now leaves moved to notes; the stage shows ticks, dots (three labelled) and the A/B panel. No grader result exists in the data, so the title says a leaner prompt must beat the current one in runs, not that it has.",
  "tests": {
   "removal": "Without the dots the trunk still shows a year of steady edits; without the fork the test-on-own-runs claim is only text.",
   "substitution": "The fork could be a two-column table, but it would lose the image of one history splitting into two tested futures.",
   "causality": "Only the A/B experiment is claimed to test on runs; earlier edits are not attributed to run data, and no result is claimed.",
   "diversity": "Concepts differ in technique (timeline + table, labelled tree, A/B gate with scales, code listing) and metaphor.",
   "encoding": "x on the trunk is the true commit day on a linear axis ending at the snapshot; one tick per commit, same-day commits side by side; purple dots mark named commits; the panel hangs from its commit day; A's cloud is schematic (labelled sketch, open-ended, ends '… no cap'); B's blocks are the prompt's caps (1 README + 3 releases solid, up to 5 searches dashed); gate scales shade each rule's pass zone, with no result marker."
  }
 },
 "reconsider": [
  "Go Fan is retired or renamed",
  "the experiment reaches a call (show the measured result on the fork)",
  "commit count changes the title's count (from N)"
 ],
 "metaphor": {
  "world": "none"
 }
}
```
