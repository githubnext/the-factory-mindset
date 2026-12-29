---
name: cracktro-refresh-factory-of-factories
description: Story dossier for "One prompt, a different factory per repo, the same merge."; illustrative, no measured data to refresh.
---

# Refresh "One prompt, a different factory per repo, the same merge."

Illustrative slide. The 16 factories are drawing choices (1–4 agent reviewers × the four built-in gh-aw engines), not a
count of repositories. Recheck only that gh-aw still lists Copilot, Claude, Codex and Pi as built-in engines
(`cracktro/refresh/agents-on-actions.md`, AI Engines reference) and that the band still keeps the human merge.

## Story

```json story
{
  "id": "factory-of-factories",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["User request: fix story errors, keep the GitHub skin", "Rank review: replace 128 dot glyphs with 16 larger cells, reviewers × engine, light all merge dots at once", "cracktro/slides/scale-the-factory.md (band opener establishes copying)"],
    "problem": "Once a working factory is copied to many repositories, viewers assume every copy is identical or that copying loosens the human gate.",
    "outcome": "Viewers see that each repository's factory differs (engine, number of agent reviewers) while the person who merges is the same in every one.",
    "mechanism": "One prompt, /agentic-workflows make me a factory for this repo, writes agentic workflows for that repository; the engine and reviewer count vary per repo, and every factory ends in a pull request a person merges.",
    "beneficiaries": "Developers and engineering leaders who own many repositories.",
    "success": ["A viewer can name two things that differ between repos' factories", "A viewer can name the one thing that never differs: a person merges"],
    "questions": ["How do copies of a factory differ, and what stays the same?"],
    "evolution": [
      { "when": "2026-12-21", "change": "128-cell gene grid with a side zoom panel remade as a 4×4 reviewers × engine grid with semantic zoom and a final all-merges-lit step" }
    ]
  },
  "evidence": [
    { "id": "ev-engines", "level": "mechanism", "claim": "gh-aw has four built-in engines: Copilot (default), Claude, Codex and Pi.", "source": "cracktro/refresh/agents-on-actions.md:14" },
    { "id": "ev-copy", "level": "context", "claim": "The band opener establishes copying one working factory into each repository with a human merge kept.", "source": "cracktro/slides/scale-the-factory.md:1" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "One prompt builds a factory per repo; each differs in engine and reviewers, but every one ends with a person merging.",
    "structure": "recognition",
    "techniques": ["juxtaposition", "specificity"],
    "limits": ["Illustrative: 16 repos and their engine and reviewer mixes are drawing choices, not a fleet count", "Real factories also differ in triggers, tools and improvers, omitted for legibility"],
    "beats": [
      { "assertion": "One prompt builds one repo's factory.", "visual": "The typed prompt shrinks to a bar; a large factory assembles: intent, Copilot codes, pull request, two agent reviewers, a person merges.", "evidence": ["ev-engines"] },
      { "assertion": "Each repo's factory differs.", "visual": "The factory shrinks into a 4×4 grid: 1–4 reviewers across, Copilot, Claude, Codex, Pi down.", "evidence": ["ev-engines", "ev-copy"] },
      { "assertion": "Zoom in: the engine and reviewers changed, the merge did not.", "visual": "Semantic zoom into Claude × 3 reviewers with swapped engine, +1 reviewer, unchanged labels.", "evidence": ["ev-engines"] },
      { "assertion": "The merge is the same everywhere.", "visual": "All 16 green merge dots light at once while the rest fades.", "evidence": ["ev-copy"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Diff table", "metaphor": "none",
      "mechanics": "A table of repos with engine and reviewer columns and a constant merge column highlighted",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["table"], "composition": "single", "animation": "progressive-reveal",
        "scores": { "perception": 2, "accuracy": 3, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Factory grid with semantic zoom", "metaphor": "none",
      "mechanics": "One factory buds into a 4×4 small-multiples grid of real factory diagrams; semantic zoom labels one cell's changes; every merge dot lights at once",
      "rationale": "Beats the 128-gene grid because 16 cells are readable from a mainstage seat and each cell is a recognisable factory; beats the diff table because the lit merge dots make the constant visible as one image.",
      "scores": { "intent": 3, "mapping": 2, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 2, "feasibility": 3 },
      "visual": { "techniques": ["flow-diagram", "custom:factory-grid"], "composition": "panels", "animation": "semantic-zoom",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 2, "performance": 3 } }
    },
    {
      "stars": 11, "name": "128-gene budding grid", "metaphor": "none",
      "mechanics": "Every combination of five genes as a dot-sized factory in a 16×8 grid with a side zoom panel",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 1, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["small-multiples"], "composition": "nested", "animation": "custom:budding",
        "scores": { "perception": 1, "accuracy": 2, "memorability": 2, "accessibility": 1, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": { "world": "none" },
  "layout": "custom: small-multiples grid with semantic zoom",
  "interaction": "None beyond Next and Back: assemble, bud, zoom, light the merges.",
  "band": { "id": "scale", "role": "shows how copies differ after the band opener establishes copying" },
  "reconsider": ["Reopen if gh-aw's built-in engines change or the band stops keeping the human merge."],
  "spatial": {
    "candidate": false,
    "reason": "Comparison depends on every factory having the same size and alignment. Perspective would vary cell size across the grid and hide the repeated merge stamp."
  },
  "visualization": {
    "engines": { "considered": ["matrix", "multivariate"], "reason": "Reviewer count and engine form a 4 by 4 design, so matrix is the closest fit, but each cell needs a readable little pipeline ending in the same human merge. Multivariate axes would lose that shared ending, so custom small multiples are used." },
    "takeaway": "Each repo's factory differs; the human merge is the same in every one.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: illustrative 4×4 combinations of agent reviewers (1–4) and engines (Copilot, Claude, Codex, Pi).",
    "intent": ["comparison", "flow"],
    "patterns": ["reveal"],
    "inventory": "Neighbours: #scale-the-factory is a budding illustration of copying, #enterprise-campaigns a control repo dispatching to enrolled repos. This is the band's only small-multiples grid with semantic zoom."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 2, "grounding": 2, "significance": 3, "metaphor": 2, "delight": 2, "visual": 3, "originality": 2, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the lit merge dots the grid shows only variety, not the constant.",
      "substitution": "PASS: engines and agent reviewers are gh-aw specifics, not generic boxes.",
      "causality": "PASS: no measured or causal claim; tagged Illustrative on stage.",
      "diversity": "PASS: only small-multiples grid in the band; neighbours are a fan and a dispatch map.",
      "encoding": "PASS: columns encode reviewer count by drawn reviewers; rows label engines with their marks; green is only the merge."
    }
  }
}
```
