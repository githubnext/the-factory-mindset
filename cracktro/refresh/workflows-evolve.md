---
name: cracktro-refresh-workflows-evolve
description: Recompute the measured data on the cracktro "Forty-two mutations shaped Go Fan." slide and update deck.js.
---

# Refresh "Forty-two mutations shaped Go Fan. Now its own runs grade the next one."

Host plan for slide `#workflows-evolve` in `cracktro/`, adapted from the cracktro skill's
`.agents/skills/cracktro/refresh/workflows-evolve-runs-select.md`. It uses the read-only helper
`cracktro/refresh/workflows-evolve.sh` (next to this file), which calls the GitHub API through `gh` (no checkout). The
figures were remade from the gh-aw cracktro slide `#workflows-evolve` at github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c.
Load `.agents/skills/cracktro/SKILL.md` first. Never read `cracktro/deck.js` whole; `grep -n`, then `view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide | Signal mined |
|---|---|---|---|
| `.github/workflows/go-fan.md` (Go Fan: reviews one Go dependency every weekday) | `github/gh-aw` | the lineage: one grey dot per commit, eight named mutations, the genome table | git history of the file (commit days) and its first and current front matter |

## 1. Slide

- Marker: `// ---------- slide: workflows-evolve ----------` (`grep -n "slide: workflows-evolve" cracktro/deck.js`).
- CSS prefix `s-wfe-`; group `evidence`; root `frame("u-evidence s-wfe", ...)`.
- Measured data lives in that block only (grep each):
  1. `const DATES = [...]`: UTC commit day of every commit touching go-fan.md up to the snapshot, oldest first. `N`
     (the count) derives from it and feeds the axis key, panes, `SAY`, `notes` and the source line.
  2. `const MUT = [...]`: the eight named mutations `[commit day, step, gene, first value, value now, biology tag]`; each
     commit day must also appear in `DATES`. The pane texts under `const panes` restate them in plain words.
  3. Literals: `D0`/`SPAN`/`SNAP` (axis window and snapshot line), the title ("Forty-two"), the `s-wfe-src` source lines
     ("29 Nov 2025–17 Nov 2026", "snapshot 2 Dec 2026") and the `notes` sentence ("by 17 Nov 2026").
  4. The `evidence({...})` literal quotes go-fan.md lines 39–48 at the pinned commit (graders, eval, experiment).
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
- Named mutations (SHA, UTC day, gene): 1e57bd7 2025-12-10 deps; 1cb5173 2025-12-19 strict; 1a3ceed 2026-04-02
  imports; b470e73 2026-05-01 cache; fb462ca 2026-05-08 output; c0ab6c6 2026-08-27 network; af6f1e3 2026-10-15
  experiment (graders, eval, A/B); 0700493 2026-11-03 model. SHAs stay here; the slide shows no authors or PR numbers.
- Show evidence quotes go-fan.md L39–L48 at 030f5fb.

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
2. **Mutations:** read new commit subjects in `log`; only name a commit in `MUT` when it changes behaviour a reviewer
   would call a new gene (not formatting or recompiles). Keep at most eight rows, and at most six steps (group by month).
3. **Text:** update "Forty-two" in the title, the source lines, `notes` and the slides.md section; check the genome's
   "now" values against the current front matter.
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

- Every step: the weekly stacks stay below the axis key, the badges stay inside the axis band, the genome rows and the
  right pane do not overlap, and the two source lines clear the deck chrome. Stop the preview server afterwards.

## 7. Pitfalls

- **Commits are not runs:** each dot is an edit to the file, not a run; many edits are fleet-wide (recompiles, shared
  imports). The title says "mutations", not "runs-driven".
- **Time zone:** the API returns UTC; the gh-aw source used committer-local days. Keep one convention per artefact.
- **Renames:** the API's `path` filter does not follow renames; if go-fan.md is renamed, query both paths.
- Colours: purple (agent work) for named mutations; grey for other commits; no red against green.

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
   "gh-aw docs/src/cracktro/slides.md {#workflows-evolve} notes @030f5fb"
  ],
  "problem": "A first agentic workflow is never right; teams fear they must design it perfectly up front.",
  "outcome": "Workflows improve continuously from their own runs, one small reviewed edit at a time.",
  "mechanism": "Each run is a fitness test; audits, graders and evals show what failed or cost too much, and a small Markdown edit fixes it. Since Oct 2026 an A/B experiment grades prompt variants on real runs.",
  "beneficiaries": "Maintainers who own agentic workflows; teams starting their first one.",
  "success": [
   "The workflow keeps changing after it ships",
   "Its own runs score the next change"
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
   "claim": "go-fan.md declares graders (execution-step-count, tool-failure-count), an eval (module_review_completeness) and an A/B experiment (prompt_tightening_v1, control vs candidate, min 20 samples).",
   "source": "github/gh-aw .github/workflows/go-fan.md L39-L48 @030f5fb"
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
   "claim": "Eight commits change Go Fan's behaviour: recent deps first, strict mode, shared Go analysis import, explicit cache, issue output, network fallback, A/B experiment with graders and eval, economy model routing.",
   "value": "8 named",
   "source": "commits 1e57bd7, 1cb5173, 1a3ceed, b470e73, fb462ca, c0ab6c6, af6f1e3, 0700493",
   "window": "Dec 2025 – Nov 2026",
   "snapshot": "2026-12-02",
   "uncertainty": "the selection of named mutations is editorial (from the gh-aw source slide)"
  },
  {
   "id": "e4",
   "level": "outcome",
   "claim": "Since 15 Oct 2026 Go Fan's runs grade prompt variants against each other.",
   "value": "A/B + graders",
   "source": "commit af6f1e3; go-fan.md experiments block @030f5fb",
   "window": "point in time",
   "snapshot": "2026-12-02",
   "uncertainty": "no experiment result is shown; promotion is still a reviewed change"
  }
 ],
 "narrative": {
  "patterns": [
   "evolution",
   "unfinished"
  ],
  "thesis": "A workflow does not have to be right on day one: Go Fan changed through 42 commits in a year, and now its own runs grade the next change.",
  "structure": "recognition",
  "techniques": [
   "extended-metaphor",
   "specificity"
  ],
  "beats": [
   {
    "assertion": "Go Fan started as one prompt and kept changing: 42 commits in a year.",
    "evidence": [
     "e2"
    ],
    "visual": "42 grey dots sweep onto a time axis, stacked by week"
   },
   {
    "assertion": "Named mutations changed its genome: selection, immunity, gene transfer, repair, adaptation.",
    "evidence": [
     "e3"
    ],
    "visual": "named dots turn purple and numbered while genome rows flip first → now"
   },
   {
    "assertion": "Now its own runs grade the next mutation.",
    "evidence": [
     "e1",
     "e4"
    ],
    "visual": "Peak: the Oct dot is ringed; the pane lists A/B, graders, eval, 20 runs"
   },
   {
    "assertion": "It is still evolving.",
    "evidence": [
     "e3"
    ],
    "visual": "Nov economy routing flips the last row: 8 named of 42 commits"
   }
  ],
  "limits": [
   "one workflow's lineage",
   "commits, not runs: not every edit is driven by Go Fan's own runs",
   "genes abridged from front matter",
   "generation 1 prompt and the run, audit, edit loop are illustrative"
  ]
 },
 "concepts": [
  {
   "stars": 5,
   "name": "Commit timeline with a flipping genome",
   "metaphor": "evolution",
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
   "selected": true,
   "rationale": "Applies the source reviewer fix: every commit is on screen at true dates, the named ones are accented in order, and the genome makes each change legible."
  },
  {
   "stars": 7,
   "name": "Phylogenetic tree",
   "metaphor": "family tree",
   "mechanics": "branch per variant from the first prompt, the A/B experiment as a fork whose candidate branch waits for selection",
   "scores": {
    "intent": 3,
    "mapping": 2,
    "evidence": 2,
    "surprise": 3,
    "comprehension": 2,
    "originality": 3,
    "feasibility": 2
   },
   "visual": {
    "techniques": [
     "tree-diagram"
    ],
    "composition": "single",
    "animation": "staged-transition",
    "scores": {
     "perception": 2,
     "accuracy": 2,
     "memorability": 3,
     "accessibility": 2,
     "originality": 3,
     "performance": 2
    }
   }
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
 "layout": "Stepped timeline and crew clusters",
 "interaction": "Show evidence opens go-fan.md L39–L48 (graders, eval, experiment) at the pinned commit; steps advance with Next",
 "band": {
  "id": "evidence",
  "role": "Third evidence slide: the factory improves itself; workflows evolve from their own runs."
 },
 "visualization": {
  "takeaway": "Forty-two mutations shaped Go Fan; now its own runs grade the next one.",
  "audience": "Universe mainstage developers and engineering leaders who know GitHub Actions and pull requests, not gh-aw internals.",
  "data": "42 commit days of go-fan.md, eight named mutations with their first and current values, and the graders/eval/experiment block.",
  "intent": [
   "temporal",
   "comparison"
  ],
  "patterns": [
   "journey",
   "transformation"
  ],
  "inventory": "No other commit timeline in this deck; #week-of-daily-runs uses a heat map."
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
  "notes": "Measured; dates and SHAs reproduce the gh-aw source block at the 2 Dec 2026 snapshot via the GitHub API. Title avoids the reviewer's 'runs-driven' wording because many commits are fleet-wide edits.",
  "tests": {
   "removal": "Without the genome the timeline still shows a year of steady edits with named milestones.",
   "substitution": "The biology tags label kinds of change; the timeline and genome carry the argument without them.",
   "causality": "Only the A/B mutation is claimed to be run-graded; earlier edits are not attributed to run data.",
   "diversity": "Concepts differ in technique (timeline, tree, code listing) and metaphor.",
   "encoding": "x is the true commit day on a linear axis; one dot per commit, stacked by week; purple marks named commits only."
  }
 },
 "metaphor": {
  "world": "evolution",
  "mapping": [
   {"source": "genome", "target": "workflow Markdown front matter"},
   {"source": "mutation", "target": "a commit that changes behaviour"},
   {"source": "fitness test", "target": "a run scored by graders and evals"},
   {"source": "selection between siblings", "target": "A/B control vs candidate prompt"}
  ],
  "mechanics": [
   "visualization: dots on a true time axis make the lineage literal",
   "revelation: genome rows flip one group per step",
   "evidence: Show evidence opens the graders and experiment block"
  ]
 },
 "reconsider": [
  "Go Fan is retired or renamed",
  "the experiment promotes or drops its candidate (show the result)",
  "commit count changes the title's 'Forty-two'"
 ]
}
```
