---
name: cracktro-refresh-trust-your-process
description: Story dossier for "If trusted checks cut review to 30 seconds, one hour covers 120 small PRs."; illustrative arithmetic, no measured data to refresh.
---

# Refresh "If trusted checks cut review to 30 seconds, one hour covers 120 small PRs."

Illustrative arithmetic, labelled on stage ("Illustrative arithmetic · not measured"). One hour of attention is 60 min ÷
30 s = 120 slices; nothing is mined or measured, so there is nothing to recompute. Recheck only that the named checks
(CI build, tests, agent code review, agent security review, safe outputs) still match the talk and the preceding
`aspire-qa-loops` slide, and that the close still quotes the talk ("Improve your process. Accelerate your factory.").

## Story

```json story
{
  "id": "trust-your-process",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["The Factory Mindset talk: 'If every PR needs deep human review, you don't trust your process' and 'Improve your process. Accelerate your factory.'", "cracktro/slides/trust-your-process.md"],
    "problem": "Teams adopting agents still give every agent pull request an hour of line-by-line review, so human attention caps throughput.",
    "outcome": "Viewers see that trusted checks could turn the same hour of attention from one deep review into many skims that still involve a human look.",
    "mechanism": "CI, tests, an agent code reviewer and an agent security reviewer do the deep work, and safe outputs limit what the agent can write, before a human looks at intent, summary and evidence.",
    "beneficiaries": "Developers and engineering leaders who review pull requests and are weighing agent throughput.",
    "success": ["A viewer can sketch one blue slab breaking into 120 green tiles", "A viewer can name a check that would let them skim their next PR"],
    "questions": ["What has to be true before a thirty-second look at a pull request is enough?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Crowded two-lane race with attention bars, avatars and clock remade as two unit-chart hours with an on-stage ILLUSTRATIVE tag" },
      { "when": "2026-12-29", "change": "Twin hours and the centre checklist replaced by one slab that the checks crack and that shatters in place into 120 tiles; heading reworded to a conditional" }
    ]
  },
  "evidence": [
    {
      "id": "ev-checks",
      "level": "mechanism",
      "claim": "The skim is earned by named checks that run before the human: CI build, tests, agent code review, agent security review and safe outputs.",
      "source": "cracktro/slides/aspire-qa-loops.md; cracktro/slides/safety-and-control.md"
    },
    {
      "id": "ev-arithmetic", "level": "context",
      "claim": "Illustrative arithmetic only: 60 minutes ÷ 30 seconds = 120 skims versus 1 deep review, assuming small PRs.",
      "source": "conceptual premise from the talk; not measured"
    }
  ],
  "narrative": {
    "patterns": ["transformation", "accumulation"],
    "thesis": "If trusted checks cut review to 30 seconds, one hour covers 120 small PRs: the same human attention, spent on a skim the checks have earned.",
    "structure": "recognition",
    "techniques": ["juxtaposition", "specificity"],
    "limits": ["Illustrative arithmetic, not a measurement", "Assumes small PRs and no context switches", "The human still looks, and goes deep when evidence is thin; checks do not replace review", "Safe outputs limit what the agent can write; they do not review the change"],
    "beats": [
      { "assertion": "Reading every line spends a whole hour of attention on one pull request.", "visual": "120 thirty-second squares fill blue across the full width and set into one slab: 1 PR, 60 min.", "evidence": ["ev-arithmetic"] },
      { "assertion": "Named checks do the deep work first, and safe outputs limit the writes.", "visual": "One thin row of five checks ticks green; each tick opens a crack in the slab below it.", "evidence": ["ev-checks"] },
      { "assertion": "If thirty seconds is then enough, the same hour covers 120 small PRs, and you still look at each.", "visual": "The slab shatters in place into 120 green tiles; counter 1 to 120; '60 min ÷ 30 s = 120'.", "evidence": ["ev-arithmetic"] },
      { "assertion": "Improve your process, accelerate your factory.", "visual": "The close appears on its own line under the tiles.", "evidence": ["ev-checks"] }
    ]
  },
  "concepts": [
    {
      "stars": 11,
      "name": "Review dam",
      "metaphor": "river dam",
      "mechanics": "A mountain of PRs piles behind a single reviewer sluice; checks open spillways and the flood drains",
      "scores": { "intent": 2, "mapping": 2, "evidence": 1, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 1 },
      "visual": {
        "techniques": ["illustration"],
        "composition": "single",
        "animation": "custom:flood-drain",
        "scores": { "perception": 2, "accuracy": 1, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 1 }
      }
    },
    {
      "stars": 9,
      "selected": true,
      "name": "One hour, shattered",
      "metaphor": "none",
      "mechanics": "The 120-square hour fills blue and sets into one PR; ticking checks crack it, then it shatters in place into 120 separate PRs",
      "rationale": "Countable units make 1 versus 120 exact and sketchable (a solid slab, then a grid of tiles in the same area); it drops the old bars, avatars and clock, and differs from the loom opener and the neighbours' loop and strip plots. Beats the dam, which implies a measured backlog and is hard to read truthfully.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 3, "surprise": 2, "comprehension": 3, "originality": 2, "feasibility": 3 },
      "visual": {
        "techniques": ["unit-chart", "big-number"],
        "composition": "single",
        "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 2, "accessibility": 3, "originality": 2, "performance": 3 }
      }
    },
    {
      "stars": 5,
      "name": "Attention bars race",
      "metaphor": "none",
      "mechanics": "Two 60-minute bars fill side by side with a shared clock",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": {
        "techniques": ["stacked-bar"],
        "composition": "juxtaposed",
        "animation": "playhead",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 }
      }
    }
  ],
  "metaphor": { "world": "none" },
  "layout": "custom: one full-width unit-chart hour under a thin row of checks",
  "interaction": "None; Next and Back step through the hour, the checks, the shatter and the close.",
  "band": { "id": "review", "role": "closes the review band by answering what makes a short human look enough" },
  "reconsider": ["Reopen if measured review-time data for gh-aw pull requests becomes available; then replace the arithmetic with measured values and a source."],
  "spatial": {
    "candidate": false,
    "reason": "The slab and the tiles must cover the same area in equal-size units. Tilting the hour would undermine that equality."
  },
  "visualization": {
    "engines": { "considered": ["plot", "matrix"], "reason": "One hour cut into 120 slices has no distribution for plot, and a matrix would give rows and columns a meaning they do not have. A unit chart keeps every half minute countable before and after the shatter." },
    "takeaway": "The same hour of human attention covers one deep-reviewed PR, or 120 skimmed PRs if trusted checks make 30 seconds enough.",
    "audience": "GitHub Universe mainstage developers and leaders who review PRs daily; gh-aw internals not assumed.",
    "data": "Illustrative: 120 thirty-second slices in one hour; 1 versus 120 pull requests; no measured window.",
    "intent": ["comparison"],
    "patterns": ["contrast", "accumulation"],
    "inventory": "review-the-process uses a loom; ready-for-review and aspire-qa-loops use loop and strip-plot views; this slide uses one unit chart that breaks in place."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 2, "grounding": 2, "significance": 3, "metaphor": 2, "delight": 2, "visual": 3, "originality": 2, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: removing the checks column leaves 120 unexplained; removing either grid loses the contrast",
      "substitution": "PASS: the named checks and the 30-second look at intent, summary and evidence are specific to agent PR review in this talk",
      "causality": "PASS: no causal or measured claim; the arithmetic is labelled illustrative on stage",
      "diversity": "PASS: unit charts differ from the band's loom, loop and strip-plot visuals",
      "encoding": "PASS: one square is 30 s of attention in both grids; count of merged units encodes throughput directly"
    }
  }
}
```
