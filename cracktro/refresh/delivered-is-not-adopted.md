---
name: cracktro-refresh-delivered-is-not-adopted
description: Recompute the measured delivery and adoption data on the cracktro "Of 5,250 delivered outputs, only 3 in 100 were adopted by a person." slide and update deck.js.
---

# Refresh "Of 5,250 delivered outputs, only 3 in 100 were adopted by a person."

Host plan for slide `#delivered-is-not-adopted` in `cracktro/`, adapted from the cracktro skill's
`.agents/skills/cracktro/refresh/delivered-is-not-adopted.md`. It uses the read-only helper
`cracktro/refresh/delivered-is-not-adopted.mjs` (next to this file), which reads the ledger through `gh api` (no
checkout; `SRC_REPO` overrides `github/gh-aw`). The figures were ported from the gh-aw cracktro slide
`#delivered-is-not-adopted` at github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c.
Load `.agents/skills/cracktro/SKILL.md` first. Never read `cracktro/deck.js` whole; `grep -n`, then `view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide's flow | Signal mined |
|---|---|---|---|
| `.github/workflows/metrics-collector.md` | `github/gh-aw` | writes the ledger every node and ribbon is drawn from | pre-agent step `actions/setup/js/collect_lifecycle.cjs`: `metrics/lifecycle.json` (fleet totals) and `lifecycle.jsonl` (one record per retained delivery) |

Every other gh-aw workflow that delivers safe outputs is counted, not mined individually.

## 1. Slide

- Marker: `// ---------- slide: delivered-is-not-adopted ----------` (`grep -n "slide: delivered-is-not-adopted" cracktro/deck.js`).
- CSS prefix `s-dna-`; group `evidence`; root `frame("u-evidence s-dna", ...)`; last slide of the evidence band, before `#factory-metaphor`.
- Measured data lives in that block only (grep each):
  1. `DELIVERED` and `PR` (`[merged by a person, pull requests delivered]`).
  2. `N`: the seven ledger buckets (bot = automation + legacy lifecycle, delivery = fallback). `ROWS`:
     `[count, kind, step, label, detail lines]` groups them into four ribbons: human; no person asked (delivery + na +
     bot); no answer yet (pending + unknown); rejected. The detail lines spell the bucket counts out as literals.
  3. Literals: the title and lede ("Of 5,250 delivered outputs", "only 3 in 100"), the `s-dna-src` source lines
     (window, snapshot, unavailable runs), the `SAY` and `notes` strings (bucket counts are spelled out there), and the evidence
     note (164 of 1,425, 103 of 142 and the `gh aw logs` command, which are not on stage).
  4. The `evidence({...})` literal quotes `docs/src/content/docs/reference/delivery-adoption.md` L85–L94 at 030f5fb.
- Also in `cracktro/slides.md` section `{#delivered-is-not-adopted}`: heading, Summary, Steps and Reading table.
  Captions avoid exact counts on purpose; touch them only if a ratio changes ("about three in a hundred", "more than
  five thousand").
- Also the Story block below (evidence `e2`–`e4`).

## 2. Window & snapshot

- Window: the ledger's retained deliveries, earliest to latest `delivery.at`. Snapshot: `fleet.observed_at`.
- Baseline: 5,250 deliveries, 17 Nov 2026 02:58 to 3 Dec 2026 02:41 UTC; snapshot 7 Dec 2026 02:33 UTC.
- Roll forward: rerun the helper; replace the whole window and snapshot together, never mix two snapshots.
- Checked 15 Dec 2026: the window is unchanged but adoption states moved on (human 195, bot 6, delivery 2,938, pending
  33, unknown 630, rejected 606; PRs 120 of 142). The slide deliberately keeps the 7 Dec snapshot it was reviewed with.

## 3. Sources

- `metrics/lifecycle.json` on branch `memory/meta-orchestrators`: `totals`, `coverage`, `unavailable_runs`, `deferred`, `errors`.
- `lifecycle.jsonl` on branch `memory/output-lifecycle`: per-item `lifecycle.delivery` and `lifecycle.adoption`
  (`state`, `acceptance_kind`, `human_verified`, `coverage`). The helper buckets each record like the collector's
  `countRecord`: coverage first (not `available` is unknown, even if `state` says accepted), then verified acceptance.
- Semantics: `docs/src/content/docs/reference/delivery-adoption.md` (Show evidence, L85–L94: only `explicit_human`
  adoption counts toward value).

## 4. Queries

```bash
node cracktro/refresh/delivered-is-not-adopted.mjs > "$TMPDIR/dna.json"; echo "exit=$?"
jq '{snapshot, window, slide, pull_requests, coverage, unavailable_runs}' "$TMPDIR/dna.json"
```

Read-only (`gh api` raw contents; needs `gh auth login`; seconds). It warns on stderr when the per-item recount differs
from the fleet totals.

| Bucket | Count (7 Dec 2026) | Key in `N` |
|---|---|---|
| delivered | 5,250 | `DELIVERED` |
| accepted_human | 164 (3.1%) | human (green) |
| accepted_automation + lifecycle (legacy) | 3 + 8 | bot |
| accepted_delivery_fallback | 2,972 | delivery |
| not_applicable | 842 | na |
| pending | 65 | pending |
| unknown | 717 | unknown |
| rejected | 479 | rejected |
| pull requests merged by a person | 103 of 142 | `PR` |

Coverage `partial`, 841 unavailable runs, 3,749 deferred. `unavailable_runs` counts workflow runs, the buckets count
outputs: never compare 841 with the 717 unknown, and do not say one contains the other (the ledger does not tell).

## 5. Update steps

1. Copy `slide` counts into `N` (and the `ROWS` detail lines) and `DELIVERED`, `pull_requests` into `PR`.
2. Update the source lines (window, snapshot, unavailable runs), `SAY`, `notes`, and the title if "3 in 100" or
   "5,250" changes.
3. Update the slides.md section and this plan's baseline and Story block.
4. If a new bucket appears in `totals`, map it to a ribbon (or add one, keeping green only for the human row) before shipping.

## 6. Validation

```bash
node --check cracktro/deck.js
node .agents/skills/cracktro/scaffold.mjs --reading          # do not commit captions.js unless asked
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank cracktro/refresh/delivered-is-not-adopted.md
node .agents/skills/cracktro/refresh/evidence.mjs
node .agents/skills/cracktro/serve.mjs --port 0              # then, with the printed URL:
node .agents/skills/cracktro/verify/overflow.mjs <url> delivered-is-not-adopted
node .agents/skills/cracktro/verify/shoot.mjs <url> delivered-is-not-adopted --theme light --out "$TMPDIR/dna"
```

- Buckets sum to `DELIVERED`; the helper prints no warning.
- Every step: ribbons keep one width from bar to node; right labels clear each other; at the Peak only the green 164 is labelled; the two source lines clear the deck chrome.
  Stop the preview server afterwards.

## 7. Pitfalls

- Coverage is partial: say so on the slide; unknown is never zero and never folded into rejected.
- `accepted_delivery_fallback` and `accepted_automation` are not human adoption: never add them to the green row.
- Totals change daily; quote one snapshot only.
- The ledger keeps at most 20,000 identities; older deliveries drop out, so the window moves rather than grows.
- Colours: purple for agent delivery, green only for a person's adoption, greys for the rest; no red against green.

## Story

Dossier for `#delivered-is-not-adopted` (`.cracktro-work/` is gitignored, so it lives here).

```json story
{
 "id": "delivered-is-not-adopted",
 "workflows": [
  "metrics-collector (github/gh-aw .github/workflows/metrics-collector.md)"
 ],
 "sources": [
  "gh-aw cracktro #delivered-is-not-adopted @030f5fb",
  "github/gh-aw metrics/lifecycle.json (branch memory/meta-orchestrators), snapshot 7 Dec 2026",
  "github/gh-aw lifecycle.jsonl (branch memory/output-lifecycle)",
  "github/gh-aw docs/src/content/docs/reference/delivery-adoption.md L85-L94 @030f5fb"
 ],
 "status": "measured",
 "intent": {
  "source": "prompt",
  "provenance": [
   "Coordinator brief: port gh-aw cracktro #delivered-is-not-adopted @030f5fb as a sankey with its reviewer fix (164 and 3.1% read separately; title 'Of 5,250 delivered outputs, only 3 in 100 were adopted by a person'), progressive build ending on a green human ribbon",
   "gh-aw docs/src/cracktro/slides.md {#delivered-is-not-adopted} notes @030f5fb"
  ],
  "problem": "Teams count what their agents deliver and call it value, though most deliveries are never judged by a person.",
  "outcome": "Value is claimed only for outputs a person explicitly adopted, and unknown stays unknown.",
  "mechanism": "The Metrics Collector follows every retained safe output from delivery to an adoption state; only explicit_human acceptance feeds attributed value, while rule, bot and bookkeeping acceptance, pending, unknown and rejected are kept apart.",
  "beneficiaries": "Engineering leaders reporting agent value; maintainers running an agent fleet.",
  "success": [
   "The audience can say what share of delivered output a person adopted",
   "Unknown is reported as unknown, not as zero or failure"
  ],
  "questions": [
   "Of everything the agents delivered, how much did a person actually adopt?",
   "Where did the rest go?"
  ],
  "evolution": []
 },
 "evidence": [
  {
   "id": "e1",
   "level": "mechanism",
   "claim": "Delivery and adoption are separate facts; value attribution counts only explicit_human adoption, and fallback or automation acceptance carries human_verified false.",
   "source": "github/gh-aw docs/src/content/docs/reference/delivery-adoption.md L85-L94 @030f5fb"
  },
  {
   "id": "e2",
   "level": "activity",
   "claim": "gh-aw's own workflows delivered 5,250 retained safe outputs over two weeks.",
   "value": "5,250 delivered",
   "source": "metrics/lifecycle.json totals.delivered (cracktro/refresh/delivered-is-not-adopted.mjs)",
   "window": "17 Nov 2026 02:58 – 3 Dec 2026 02:41 UTC",
   "snapshot": "2026-12-07",
   "uncertainty": "partial coverage: 841 runs unavailable, 3,749 deferred"
  },
  {
   "id": "e3",
   "level": "outcome",
   "claim": "3,825 (72.9%) were accepted with no person asked (2,972 at delivery, 842 not applicable, 11 bot or legacy); 782 (14.9%) pending or unknown; 479 (9.1%) marked rejected.",
   "value": "72.9% · 14.9% · 9.1%",
   "source": "metrics/lifecycle.json totals",
   "window": "17 Nov – 3 Dec 2026",
   "snapshot": "2026-12-07",
   "uncertainty": "unknown includes records without available coverage; it is not zero and not rejection"
  },
  {
   "id": "e4",
   "level": "outcome",
   "claim": "164 (3.1%) were adopted by a person; pull requests fared best, 103 of 142 merged by a person.",
   "value": "164 · 3.1%",
   "source": "metrics/lifecycle.json totals.accepted_human; lifecycle.jsonl create_pull_request records",
   "window": "17 Nov – 3 Dec 2026",
   "snapshot": "2026-12-07",
   "uncertainty": "states move after the snapshot (15 Dec: 195 human, PRs 120 of 142); one snapshot quoted"
  }
 ],
 "narrative": {
  "patterns": [
   "irony",
   "discovery"
  ],
  "thesis": "Delivered is not adopted: of 5,250 outputs gh-aw's own agents delivered, only about 3 in 100 were adopted by a person, so measure that ribbon before claiming value.",
  "structure": "reversal",
  "techniques": [
   "juxtaposition",
   "specificity"
  ],
  "beats": [
   {
    "assertion": "The factory delivered more than five thousand outputs in two weeks.",
    "evidence": [
     "e2"
    ],
    "visual": "one purple bar of 5,250 splits into four pale purple ribbons of constant width, beside \"Where did they go?\""
   },
   {
    "assertion": "Most were accepted by rule at delivery or are bookkeeping: no person was asked.",
    "evidence": [
     "e3",
     "e1"
    ],
    "visual": "the widest ribbon turns grey, labelled 3,825 no person asked · 72.9% with its three parts"
   },
   {
    "assertion": "Hundreds have no answer yet and some are marked rejected, by people or automation; unknown is not zero.",
    "evidence": [
     "e3"
    ],
    "visual": "the no-answer ribbon (782) is hatched, the rejected one (479) dark grey, each labelled at its end"
   },
   {
    "assertion": "Only a person's yes counts: about 3 in 100, pull requests did best.",
    "evidence": [
     "e4",
     "e1"
    ],
    "visual": "Peak: the other ribbons fade and lose their labels; one thin green ribbon runs to a large green 164 · 3.1%, with one line for the 5,086 others"
   }
  ],
  "limits": [
   "one repository's own fleet, two weeks",
   "partial coverage: 841 runs unavailable",
   "one snapshot; states keep moving after it",
   "the 7 Dec snapshot does not separate people from automation among the 479 marked rejected",
   "later live read, not the snapshot: lifecycle.jsonl on memory/output-lifecycle, read 29 Dec 2026, has 636 records with coverage available and state rejected; counting adoption.actor gives 403 github-actions[bot], 57 people and 176 with no actor (152 dismissed reviews, 24 replaced states)"
  ]
 },
 "concepts": [
  {
   "stars": 5,
   "name": "Adoption sankey with a thin green ribbon",
   "metaphor": "none",
   "mechanics": "a purple delivered bar splits into four constant-width ribbons grouping the seven adoption states; steps grey out automatic acceptance, hatch unknown, mark rejected, and the Peak fades all but the green human ribbon, which runs into its own large count and share",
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
     "sankey",
     "big-number"
    ],
    "composition": "single",
    "animation": "progressive-reveal",
    "scores": {
     "perception": 3,
     "accuracy": 3,
     "memorability": 3,
     "accessibility": 3,
     "originality": 2,
     "performance": 3
    }
   },
   "selected": true,
   "rationale": "Applies the source reviewer fix: true-proportion flow from delivered to every state, counts and shares never run together, and the build follows the captions to the human ribbon."
  },
  {
   "stars": 7,
   "name": "Unit chart of 5,250 squares",
   "metaphor": "none",
   "mechanics": "one square per 10 outputs coloured by state; the human squares light green last",
   "scores": {
    "intent": 3,
    "mapping": 2,
    "evidence": 3,
    "surprise": 2,
    "comprehension": 3,
    "originality": 2,
    "feasibility": 3
   },
   "visual": {
    "techniques": [
     "unit-chart"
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
   "name": "Shipping dock: parcels signed for",
   "metaphor": "a loading dock where parcels are dropped but only a few are signed for",
   "mechanics": "conveyor drops 5,250 parcels; most are left at the door, a few are signed by a person",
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
     "illustration"
    ],
    "composition": "single",
    "animation": "staged-transition",
    "scores": {
     "perception": 2,
     "accuracy": 1,
     "memorability": 3,
     "accessibility": 2,
     "originality": 3,
     "performance": 2
    }
   }
  }
 ],
 "layout": "Measured chart that animates into evidence",
 "interaction": "Show evidence opens delivery-adoption.md L85–L94 (only explicit_human adoption counts toward value) at the pinned commit; steps advance with Next",
 "band": {
  "id": "evidence",
  "role": "Closing evidence slide: the honesty beat; delivered output is not value until a person adopts it, so measure that ribbon before the closing factory metaphor."
 },
 "spatial": {
  "candidate": false,
  "reason": "Ribbon width carries the count, and the finding is a very thin one. Perspective would distort exactly the widths being compared."
 },
 "visualization": {
  "engines": { "considered": ["flow", "hierarchy", "plot"], "reason": "The states partition 5,250 deliveries, so flow answers where the total went and keeps the thin adopted ribbon attached to its source. Hierarchy shows the same parts without the path; a bar plot loses the shared total." },
  "takeaway": "Of 5,250 delivered outputs, only 3 in 100 were adopted by a person.",
  "audience": "Universe mainstage developers and engineering leaders who know GitHub Actions and pull requests, not gh-aw internals.",
  "data": "Seven adoption-state counts summing to 5,250 retained deliveries, drawn as four groups, plus pull requests merged by a person (103 of 142).",
  "intent": [
   "flow",
   "part-to-whole"
  ],
  "patterns": [
   "reveal",
   "contrast"
  ],
  "inventory": "The deck's only sankey; #workflows-evolve draws a patched prompt sheet and #week-of-daily-runs a calendar-like chart."
 },
 "review": {
  "stage": "slide",
  "reviewer": "self",
  "scores": {
   "intent": 3,
   "mechanism": 3,
   "grounding": 3,
   "significance": 3,
   "metaphor": 1,
   "delight": 2,
   "visual": 3,
   "originality": 2,
   "honesty": 3,
   "coherence": 3
  },
  "notes": "Measured; counts reproduce the gh-aw source block at the 7 Dec 2026 snapshot. Every count is set apart from its share (fixes the source's '1643.1%' run-together label). No metaphor: the sankey is literal.",
  "tests": {
   "removal": "Without the callout the ribbons still show the thin green share against the grey bulk.",
   "substitution": "A bar chart would show shares but lose the single-source flow that makes 'delivered' the whole.",
   "causality": "No cause is claimed for low adoption; the slide only separates delivery from adoption.",
   "diversity": "Concepts differ in technique (sankey, unit chart, illustration) and metaphor.",
   "encoding": "Source segment and ribbon thickness are proportional to counts; right nodes share one scale with a 4 px minimum and fixed gaps; green marks only human adoption."
  }
 },
 "metaphor": {
  "world": "none"
 },
 "reconsider": [
  "a new ledger snapshot changes the 3 in 100 ratio",
  "coverage becomes complete (drop the unknown caveat)",
  "a new adoption bucket appears in totals"
 ]
}
```
