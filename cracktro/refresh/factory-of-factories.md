---
name: cracktro-refresh-factory-of-factories
description: Story dossier for "One prompt, a different factory per repo, the same merge."; illustrative, no measured data to refresh.
---

# Refresh "One prompt, a different factory per repo, the same merge."

Illustrative slide. The 16 factories are drawing choices (`REPOS`: 1–4 agent reviewers × the four built-in gh-aw engines,
shuffled along two rows), not a count of repositories. The 16 green doors look alike because the rule is the same;
each repository keeps its own merge. Recheck only that gh-aw still lists Copilot, Claude, Codex and Pi as built-in engines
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
      { "when": "2026-12-21", "change": "128-cell gene grid with a side zoom panel remade as a 4×4 reviewers × engine grid with semantic zoom and a final all-merges-lit step" },
      { "when": "2026-12-29", "change": "Grid of near-identical node diagrams (memorability 1 from two reviewers) replaced by sixteen factory buildings on two belts into one large green merge door; the zoom became a two-factory comparison" },
      { "when": "2026-12-30", "change": "One giant shared door read as a central merger; every factory now has its own small green door with a person. Steps reordered to one factory, the pair, the street of 16, then all 16 merges" }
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
    "limits": ["Illustrative: 16 repos and their engine and reviewer mixes are drawing choices, not a fleet count", "The identical doors stand for one shared rule; each repository keeps its own merge", "Real factories also differ in triggers, tools and improvers, omitted for legibility"],
    "beats": [
      { "assertion": "One prompt builds one repo's factory.", "visual": "The typed prompt shrinks to a bar; one large building rises: Copilot on the top floor, two reviewer storeys, a pull request on a short belt, and its own green door with a person in it.", "evidence": ["ev-engines"] },
      { "assertion": "In another repo the engine and reviewers change; a person still merges.", "visual": "Copilot with 2 reviewers and Claude with 3 stand enlarged side by side, each with its own green door.", "evidence": ["ev-engines"] },
      { "assertion": "Each repo's factory differs.", "visual": "The pair shrinks into place and fourteen more rise in two rows: roof and sign show the engine, storeys count the reviewers; every one has the same small green door.", "evidence": ["ev-engines", "ev-copy"] },
      { "assertion": "A person merges in every one.", "visual": "The buildings quiet; one after another, 16 pull requests go through their own doors and a green merge mark appears above each.", "evidence": ["ev-copy"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Factory grid with semantic zoom", "metaphor": "none",
      "mechanics": "A 4×4 matrix of small node diagrams, reviewers across and engines down, with a zoom into one cell",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 2, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["flow-diagram", "small-multiples"], "composition": "panels", "animation": "semantic-zoom",
        "scores": { "perception": 2, "accuracy": 3, "memorability": 1, "accessibility": 2, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "name": "One facade with flipping parts", "metaphor": "a split-flap factory front",
      "mechanics": "One huge factory whose roof, sign and reviewer storeys flip through 16 variants while its green door stays still",
      "scores": { "intent": 3, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration"], "composition": "single", "animation": "morph",
        "scores": { "perception": 3, "accuracy": 2, "memorability": 2, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "selected": true, "name": "Factory street, a merge door each", "metaphor": "a street of different factories with identical doors",
      "mechanics": "Sixteen buildings, four roof shapes and one to four reviewer storeys, stand in two rows; each has a short belt to its own small green door with a person in it, and all sixteen pull requests merge there",
      "rationale": "Beats the flipping facade because any still shows both halves of the claim, sixteen differences and one constant, while the facade shows one variant at a time. Beats the grid because silhouettes read as different factories from the back of the room, and the last step leaves the sixteen green doors as the strongest thing on stage.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 3, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "flow-diagram", "custom:factory-street"], "composition": "custom:street-with-own-doors", "animation": "staged-transition",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 3, "originality": 3, "performance": 3 } }
    }
  ],
  "metaphor": {
    "world": "a street of different factories with identical doors",
    "mapping": [
      { "source": "a factory building", "target": "one repository's agentic workflows" },
      { "source": "the roof and its sign", "target": "the coding engine the repository runs" },
      { "source": "a storey with a shield", "target": "one agent reviewer" },
      { "source": "a token on the belt", "target": "a pull request" },
      { "source": "a factory's own green door with a person", "target": "the human merge every repository keeps" }
    ],
    "mechanics": [
      "composition: varied buildings, each ending at an identical small door",
      "transition: one factory becomes a pair, then takes its place in a street of sixteen",
      "animation: each pull request goes through its own door and leaves a green merge mark"
    ]
  },
  "layout": "custom: two rows of buildings, a door each",
  "interaction": "None beyond Next and Back: build one, compare two, raise sixteen, merge all.",
  "band": { "id": "scale", "role": "shows how copies differ after the band opener establishes copying" },
  "reconsider": ["Reopen if gh-aw's built-in engines change or the band stops keeping the human merge."],
  "spatial": {
    "candidate": false,
    "reason": "The claim is read from silhouettes and storey counts side by side. A 3D street would hide the back row behind the front one and shrink the far factories, which would look like a difference between repos."
  },
  "visualization": {
    "engines": { "considered": ["matrix", "flow"], "reason": "Matrix fits the 4 by 4 design but gives the configuration table this slide replaced. Flow would lay out the belts but not buildings whose roof and storeys carry the meaning, so the street is drawn from one small parametric factory function." },
    "takeaway": "Each repo's factory differs; the human merge is the same in every one.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: illustrative 4×4 combinations of agent reviewers (1–4) and engines (Copilot, Claude, Codex, Pi).",
    "intent": ["comparison", "flow"],
    "patterns": ["contrast"],
    "inventory": "Neighbours: #scale-the-factory is a radial fan of identical copies growing from one root, #enterprise-campaigns a control repo dispatching to enrolled repos. This is the only street of differing buildings, each with its own door."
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
