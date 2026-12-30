---
name: cracktro-refresh-workflows-evolve
description: Recompute the measured data on the cracktro "Go Fan wasn't finished on day one: 42 edits in its first year." slide and update deck.js.
---

# Refresh "Go Fan wasn't finished on day one: 42 edits in its first year."

Host plan for slide `#workflows-evolve` in `cracktro/`, adapted from the cracktro skill's
`.agents/skills/cracktro/refresh/workflows-evolve-runs-select.md`. It uses the read-only helper
`cracktro/refresh/workflows-evolve.sh` (next to this file), which calls the GitHub API through `gh` (no checkout). The
figures were remade from the gh-aw cracktro slide `#workflows-evolve` at github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c.
Load `.agents/skills/cracktro/SKILL.md` first. Never read `cracktro/deck.js` whole; `grep -n`, then `view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide | Signal mined |
|---|---|---|---|
| `.github/workflows/go-fan.md` (Go Fan: reviews one Go dependency every weekday) | `github/gh-aw` | the prompt sheet: one slip per commit on a date scale, eight named behaviour changes as purple patches in one date-ordered column; the 15 Oct patch opens into two equal lines, the current prompt and the leaner one, with no result yet | git history of the file (commit days) and its first and current front matter |

## 1. Slide

- Marker: `// ---------- slide: workflows-evolve ----------` (`grep -n "slide: workflows-evolve" cracktro/deck.js`).
- CSS prefix `s-wfe-`; group `evidence`; root `frame("u-evidence s-wfe", ...)`.
- Measured data lives in that block only (grep each):
  1. `const DATES = [...]`: UTC commit day of every commit touching go-fan.md up to the snapshot, oldest first. `N`
     (the count) derives from it and feeds the slips, the counting numeral, the title, `SAY` and `notes`.
  2. `const MUT = [...]`: the eight named behaviour changes `[commit day, change]`; each commit day must also
     appear in `DATES`. The patches stack in one evenly spaced column, a line ties each to its slip; `TEST` is the A/B experiment's day, where the fork opens. First → now values appear only in `notes`.
  3. The decision rule (minimum effect 3, 0.95 confidence, completeness >=0.90, tool failures <=5, `min_samples` 20) is
     not on the canvas: it is in `notes`, Show evidence, Summary and Reading.
  4. Literals: `D0`/`SNAP` (the dates at the top and bottom of the sheet), the title (`${N}` via `N`), the `s-wfe-src` source line
     ("29 Nov 2025 – 17 Nov 2026", "snapshot 2 Dec 2026") and the `notes` sentence ("by 17 Nov 2026").
  5. The `evidence({...})` literal quotes go-fan.md lines 39–63 at the pinned commit (graders, eval, experiment and its decision rule).
- Also in `cracktro/slides.md` section `{#workflows-evolve}`: heading, Summary, captions, Steps and Reading table.
- Also the Story block below (evidence `e2`–`e4`).

## 2. Window & snapshot

- Window: the file's whole history, 29 Nov 2025 (first commit 6c88dce) to the snapshot, 2 Dec 2026 (inclusive, UTC).
- Baseline: 42 commits; last 4cec68a, committed 17 Nov 2026 17:41 −0800 = 18 Nov 2026 01:41 UTC. The slide text keeps
  the source's committer-local "17 Nov 2026"; `DATES` and the helper use UTC days, so the last slip sits on 18 Nov.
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

1. **Data:** replace `DATES`; if the window grows past Dec 2026, move `SNAP`; the slips respace themselves on the sheet.
2. **Named changes:** read new commit subjects in `log`; only name a commit in `MUT` when it changes behaviour a reviewer
   would notice (not formatting or recompiles). Keep at most eight rows; update the list in `notes`.
3. **Text:** the title count follows `N`, the source lines, `notes` and the slides.md section; check the notes'
   "now" values against the current front matter. If the experiment reaches a call, extend the winner's line
   and replace "No result yet" with the measured result (with source).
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

- Every step: the patches stay in date order and cover no slip, the two fork lines and their labels do not
  overlap, and the source line clears the deck chrome. Stop the preview server afterwards.

## 7. Pitfalls

- **Commits are not runs:** each slip is an edit to the file, not a run; many edits are fleet-wide (recompiles, shared
  imports). The stage says so. The title claims only that the file kept changing, not that edits were run-driven or made it better.
- **Height is time:** a slip sits at its commit date, not at the line it changed. Patches are evenly spaced; their lines lead to the true date.
- **Time zone:** the API returns UTC; the gh-aw source used committer-local days. Keep one convention per artefact.
- **Renames:** the API's `path` filter does not follow renames; if go-fan.md is renamed, query both paths.
- Colours: purple for named changes; plain paper for other commits. A and B are drawn in the same ink, width and length, and told apart by their labels.
- **No result yet on stage:** the two fork lines are equal and end in open circles beside "No result yet". Never draw one tidier, shorter or bolder than the other before a measured call.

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
   },
   {
    "when": "2026-12-29",
    "change": "Two reviewers found two findings joined, a crowded last frame and a scribble-versus-straight-line fork that prejudged the test; the sheet became the whole slide with named strips, and the A/B test closes as one small fork of two equal lines; three steps became two"
   },
   {
    "when": "2026-12-30",
    "change": "Patches scattered on both sides hid the year; 42 small slips now sit on a labelled date scale and the eight named changes arrive one after another in one date-ordered column that ends at the A/B fork"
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
  "thesis": "A workflow does not have to be right on day one: Go Fan took 42 edits in its first year, eight of them named behaviour changes, and it is still being tested.",
  "structure": "recognition",
  "techniques": [
   "specificity",
   "juxtaposition"
  ],
  "beats": [
   {
    "assertion": "Go Fan kept changing after it shipped: 42 commits in its first year.",
    "evidence": [
     "e2"
    ],
    "visual": "42 small slips land one by one on a large go-fan.md sheet, on a date scale at their true commit dates while a counter in its corner climbs to 42 edits"
   },
   {
    "assertion": "Eight of those commits changed how it behaves; many others were fleet-wide.",
    "evidence": [
     "e3"
    ],
    "visual": "eight slips turn purple and, one after another, each opens a dated patch in one column, oldest at the top"
   },
   {
    "assertion": "It is still not finished: an A/B test is set up for its next prompt, with no result yet.",
    "evidence": [
     "e1",
     "e4"
    ],
    "visual": "the sheet and the other patches quiet and the 15 Oct patch opens into two equal lines ending in open circles: current prompt and leaner prompt, no result yet"
   }
  ],
  "limits": [
   "one workflow's history",
   "commits, not runs: not every edit is driven by Go Fan's own runs, and many are fleet-wide",
   "edits are activity: the slide does not claim they made Go Fan better",
   "a slip's height is its date, not the line it changed; slips close in time sit side by side, and the evenly spaced patches lead back to their true dates",
   "the two fork lines are equal on purpose; no experiment result is shown",
   "which commits count as named changes is an editorial pick"
  ]
 },
 "concepts": [
  {
   "stars": 11,
   "name": "Patched prompt sheet with a small open fork",
   "metaphor": "a prompt sheet pasted over with a year of edits",
   "mechanics": "42 slips land on one large sheet by date; eight open as purple named patches in one column; the 15 Oct patch opens into two equal lines with no result yet",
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
     "unit-chart",
     "illustration"
    ],
    "composition": "single",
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
   "rationale": "One image carries all three beats: the thing being edited is the thing on stage, and the small fork grows out of the edit that added the test. The edit tower looks like the stacked days of #week-of-daily-runs, the ship needs translating before it says anything about prompts, and the dated trunk split the slide into two diagrams of small labels."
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
 "layout": "custom: one large prompt sheet with a date scale of 42 slips and one column of eight named patches; a small open fork at the 15 Oct patch",
 "interaction": "Show evidence opens go-fan.md L39–L63 (graders, eval, experiment and its decision rule) at the pinned commit; steps advance with Next",
 "band": {
  "id": "evidence",
  "role": "Third evidence slide: the factory improves itself; workflows evolve from their own runs."
 },
 "spatial": {
  "candidate": false,
  "reason": "The slips sit on one flat sheet, and their order is read from top to bottom. Depth would hide early edits under later ones and add nothing to a small flat fork."
 },
 "visualization": {
  "engines": { "considered": ["plot", "hierarchy"], "reason": "Plot would put 42 commit days on an axis and hierarchy would draw the fork, which makes two diagrams. A drawn sheet places slips at their true dates in the thing being edited, and the fork is only two short lines." },
  "takeaway": "Go Fan wasn't finished on day one: 42 edits in its first year.",
  "audience": "Universe mainstage developers and engineering leaders who know GitHub Actions and pull requests, not gh-aw internals.",
  "data": "42 commit days of go-fan.md, eight named behaviour-change days, and the experiment's decision rule.",
  "intent": [
   "temporal"
  ],
  "patterns": [
   "journey",
   "transformation"
  ],
  "inventory": "The only document-as-canvas slide among its neighbours; #week-of-daily-runs is a calendar-like chart and #factory-metaphor zooms out from one power tool to the whole factory."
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
    "source": "a slip",
    "target": "one commit, placed by its date"
   },
   {
    "source": "a purple patch with a line to its slip",
    "target": "a commit named as a behaviour change"
   },
   {
    "source": "two equal lines from the 15 Oct patch",
    "target": "the current and leaner prompts set up in the A/B test"
   },
   {
    "source": "the open circle at each line's end",
    "target": "no experiment result yet"
   }
  ],
  "mechanics": [
   "animation: slips land in commit order, then the named patches arrive oldest first",
   "transition: the patch that added the test becomes the start of both lines",
   "composition: one large sheet, one column of patches, one small fork"
  ]
 }
}
```
