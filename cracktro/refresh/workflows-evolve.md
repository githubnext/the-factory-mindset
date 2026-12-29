---
name: cracktro-refresh-workflows-evolve
description: Recompute the measured data on the cracktro "Go Fan took 42 edits. Its next prompt has to win a test." slide and update deck.js.
---

# Refresh "Go Fan took 42 edits. Its next prompt has to win a test."

Host plan for slide `#workflows-evolve` in `cracktro/`, adapted from the cracktro skill's
`.agents/skills/cracktro/refresh/workflows-evolve-runs-select.md`. It uses the read-only helper
`cracktro/refresh/workflows-evolve.sh` (next to this file), which calls the GitHub API through `gh` (no checkout). The
figures were remade from the gh-aw cracktro slide `#workflows-evolve` at github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c.
Load `.agents/skills/cracktro/SKILL.md` first. Never read `cracktro/deck.js` whole; `grep -n`, then `view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide | Signal mined |
|---|---|---|---|
| `.github/workflows/go-fan.md` (Go Fan: reviews one Go dependency every weekday) | `github/gh-aw` | the prompt sheet: one pasted strip per commit, eight named behaviour changes sliding out in purple; the 15 Oct strip forks into the current prompt's looping path and the leaner prompt's straight one, both stopped at one gate | git history of the file (commit days) and its first and current front matter |

## 1. Slide

- Marker: `// ---------- slide: workflows-evolve ----------` (`grep -n "slide: workflows-evolve" cracktro/deck.js`).
- CSS prefix `s-wfe-`; group `evidence`; root `frame("u-evidence s-wfe", ...)`.
- Measured data lives in that block only (grep each):
  1. `const DATES = [...]`: UTC commit day of every commit touching go-fan.md up to the snapshot, oldest first. `N`
     (the count) derives from it and feeds the strips, the counting numeral, the title, `SAY` and `notes`.
  2. `const MUT = [...]`: the eight named behaviour changes `[commit day, change, side]`; each commit day must also
     appear in `DATES`. Each strip slides out of the sheet to `side` (-1 left, 1 right) and shows its date; `TEST` is the
     A/B experiment's day, where the paths fork. Change names and first → now values appear only in `notes`.
  3. The decision rule: "3+ fewer steps" beside the gate; the rest (0.95 confidence, completeness >=0.90, tool failures
     <=5, `min_samples` 20) is in `SAY`, `notes` and Show evidence.
  4. Literals: `D0`/`SNAP` (the dates at the top and bottom of the sheet), the title (`${N}` via `N`), the date range under the numeral
     ("29 Nov 2025 – 17 Nov 2026"), the `s-wfe-src` source line ("snapshot 2 Dec 2026") and the `notes` sentence ("by 17 Nov 2026").
  5. The `evidence({...})` literal quotes go-fan.md lines 39–63 at the pinned commit (graders, eval, experiment and its decision rule).
- Also in `cracktro/slides.md` section `{#workflows-evolve}`: heading, Summary, captions, Steps and Reading table.
- Also the Story block below (evidence `e2`–`e4`).

## 2. Window & snapshot

- Window: the file's whole history, 29 Nov 2025 (first commit 6c88dce) to the snapshot, 2 Dec 2026 (inclusive, UTC).
- Baseline: 42 commits; last 4cec68a, committed 17 Nov 2026 17:41 −0800 = 18 Nov 2026 01:41 UTC. The slide text keeps
  the source's committer-local "17 Nov 2026"; `DATES` and the helper use UTC days, so the last strip sits on 18 Nov.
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

1. **Data:** replace `DATES`; if the window grows past Dec 2026, move `SNAP`; the strips respace themselves on the sheet.
2. **Named changes:** read new commit subjects in `log`; only name a commit in `MUT` when it changes behaviour a reviewer
   would notice (not formatting or recompiles). Keep at most eight rows; update the list in `notes`.
3. **Text:** the title count follows `N`, the source lines, `notes` and the slides.md section; check the notes'
   "now" values against the current front matter. If the experiment reaches a call, open the gate for the winner and
   fill the empty sheet with the measured result (with source).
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

- Every step: pulled-out strips do not cover each other or a neighbour's date, the two paths and their labels do not
  overlap, and the source line clears the deck chrome. Stop the preview server afterwards.

## 7. Pitfalls

- **Commits are not runs:** each strip is an edit to the file, not a run; many edits are fleet-wide (recompiles, shared
  imports). The stage says so. The title claims only that the next prompt faces a test, not that past edits were run-driven.
- **Height is time:** a strip sits at its commit date, not at the line it changed.
- **Time zone:** the API returns UTC; the gh-aw source used committer-local days. Keep one convention per artefact.
- **Renames:** the API's `path` filter does not follow renames; if go-fan.md is renamed, query both paths.
- Colours: purple for named changes and the leaner prompt; plain paper for other commits. A loops and B runs straight, so the paths never rely on colour alone.
- **No result yet on stage:** the gate stays closed, and behind it a dashed empty sheet reads "? No result yet". The paths are tagged "sketch, not results": loops are not a step count.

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
  "evolution": [
   {
    "when": "2026-12-21",
    "change": "Redesigned after two reviewers scored memorability 1: the dated trunk and the three-scale panel became one patched prompt sheet that forks to a single closed gate; thresholds moved to notes and Show evidence"
   }
  ]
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
  "thesis": "A workflow does not have to be right on day one: Go Fan took 42 edits in a year, and its next prompt has to win a test before it replaces the current one.",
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
    "visual": "42 paper strips land one by one on a go-fan.md sheet at their true commit dates while a large numeral counts to 42"
   },
   {
    "assertion": "Eight of those commits changed how it behaves; many others were fleet-wide.",
    "evidence": [
     "e3"
    ],
    "visual": "eight strips slide out of the sheet, turn purple and show their dates beside a large 8"
   },
   {
    "assertion": "Since 15 Oct a leaner prompt is set to run against the current one.",
    "evidence": [
     "e1",
     "e4"
    ],
    "visual": "the sheet dims and the 15 Oct strip forks: path A loops through open-ended research, path B runs straight; tagged as a sketch, not results"
   },
   {
    "assertion": "The leaner prompt wins only with 3+ fewer steps and guardrails held; there is no result yet.",
    "evidence": [
     "e1",
     "e4"
    ],
    "visual": "one closed striped gate drops in front of both paths; behind it an empty dashed sheet holds a question mark"
   }
  ],
  "limits": [
   "one workflow's history",
   "commits, not runs: not every edit is driven by Go Fan's own runs, and many are fleet-wide",
   "a strip's height on the sheet is its date, not the line it changed; its width and tilt mean nothing",
   "the two paths sketch research scope; their loops and lengths are not step counts, and no experiment result is shown",
   "which commits count as named changes is an editorial pick"
  ]
 },
 "concepts": [
  {
   "stars": 11,
   "name": "Patched prompt sheet that forks to one gate",
   "metaphor": "a prompt sheet pasted over with a year of edits",
   "mechanics": "42 strips land on one sheet by date; eight slide out in purple; the 15 Oct strip forks into a looping path and a straight one, and one closed gate stops both in front of an empty sheet",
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
     "illustration",
     "custom:patched-prompt-sheet",
     "big-number"
    ],
    "composition": "custom:sheet-forks-to-one-gate",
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
   "rationale": "One image carries all four beats: the thing being edited is the thing on stage, and the fork grows out of the edit that added the test. The edit tower looks like the stacked days of #week-of-daily-runs, the ship needs translating before it says anything about prompts, and the dated trunk split the slide into two diagrams of small labels."
  },
  {
   "stars": 9,
   "name": "Edit tower on a balance",
   "metaphor": "a pile of edits weighed against a lighter one",
   "mechanics": "42 slabs stack into a tower, then a balance weighs the tower against a leaner stack",
   "scores": {
    "intent": 2,
    "mapping": 2,
    "evidence": 2,
    "surprise": 2,
    "comprehension": 3,
    "originality": 2,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "illustration",
     "unit-chart"
    ],
    "composition": "juxtaposed",
    "animation": "staged-transition",
    "scores": {
     "perception": 3,
     "accuracy": 1,
     "memorability": 2,
     "accessibility": 3,
     "originality": 2,
     "performance": 3
    }
   }
  },
  {
   "stars": 7,
   "name": "Ship with replaced planks",
   "metaphor": "a ship whose planks are replaced one by one, then a sea trial",
   "mechanics": "42 planks are swapped while the ship sails; two hulls then race to a buoy",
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
     "illustration"
    ],
    "composition": "single",
    "animation": "morph",
    "scores": {
     "perception": 2,
     "accuracy": 1,
     "memorability": 3,
     "accessibility": 2,
     "originality": 3,
     "performance": 2
    }
   }
  },
  {
   "stars": 5,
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
   }
  }
 ],
 "layout": "custom: a patched prompt sheet on the left; the 15 Oct strip forks into two paths that meet one gate on the right",
 "interaction": "Show evidence opens go-fan.md L39–L63 (graders, eval, experiment and its decision rule) at the pinned commit; steps advance with Next",
 "band": {
  "id": "evidence",
  "role": "Third evidence slide: the factory improves itself; workflows evolve from their own runs."
 },
 "spatial": {
  "candidate": false,
  "reason": "The strips pile up on one flat sheet, and their order is read from top to bottom. Depth would hide early edits under later ones and add nothing to a fork with two flat paths."
 },
 "visualization": {
  "engines": { "considered": ["plot", "hierarchy"], "reason": "Plot would put 42 commit days on an axis and hierarchy would draw the fork, which is the two-diagram slide this replaced. A drawn sheet keeps the true dates and lets the fork grow out of the edit that added the test." },
  "takeaway": "Go Fan took 42 edits. Its next prompt has to win a test.",
  "audience": "Universe mainstage developers and engineering leaders who know GitHub Actions and pull requests, not gh-aw internals.",
  "data": "42 commit days of go-fan.md, eight named behaviour-change days, and the experiment's decision rule.",
  "intent": [
   "temporal",
   "comparison"
  ],
  "patterns": [
   "journey",
   "transformation"
  ],
  "inventory": "The only document-as-canvas slide among its neighbours; #week-of-daily-runs is a calendar-like chart and #delivered-is-not-adopted a flow ribbon."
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
  "world": "a prompt sheet pasted over with a year of edits",
  "mapping": [
   {
    "source": "the sheet",
    "target": "go-fan.md, the workflow file"
   },
   {
    "source": "a pasted strip",
    "target": "one commit, placed by its date"
   },
   {
    "source": "a strip pulled out in purple",
    "target": "a commit named as a behaviour change"
   },
   {
    "source": "the looping path",
    "target": "the current prompt's open-ended research"
   },
   {
    "source": "the straight path",
    "target": "the leaner prompt's capped research"
   },
   {
    "source": "the closed gate",
    "target": "the experiment's decision rule"
   },
   {
    "source": "the empty dashed sheet",
    "target": "the next prompt, not yet decided"
   }
  ],
  "mechanics": [
   "animation: strips land in commit order",
   "transition: the strip that added the test becomes the start of both paths",
   "composition: one sheet, one fork, one gate"
  ]
 }
}
```
