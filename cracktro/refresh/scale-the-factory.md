---
name: cracktro-refresh-scale-the-factory
description: Story dossier for the "Copy a working factory. Don't hand-build the next hundred." band opener; conceptual, no measured data to refresh.
---

# Refresh "Copy a working factory. Don't hand-build the next hundred."

Conceptual band opener. It shows no data values, so there is nothing to recompute. The doubling generations and the
126 copies (2 + 4 + 8 + 16 + 32 + 64) are drawing choices, not counts; the stage carries an \"Illustrative · not a count\" tag. Recheck only that the band still argues copying a working factory instead of
hand-building each one (`factory-of-factories`, `enterprise-campaigns`).

## Story

```json story
{
  "id": "scale-the-factory",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["Band header 'Scale the factory' (kicker 'One repo to many', subtitle 'Stop building each factory by hand. Grow one into many and keep them consistent.', question 'How does one factory become many and stay consistent?')", "cracktro/slides/factory-of-factories.md", "cracktro/slides/enterprise-campaigns.md"],
    "problem": "After one repository's factory works, the obvious next move is to hand-build the next one, and the next, and viewers do not see what keeps many factories consistent.",
    "outcome": "Viewers hold one image for the band: a person still laying bricks on a second factory beside one working factory budding into a fan of more than a hundred copies.",
    "mechanism": "A working factory (agentic workflows, a coding agent, agent reviewers, a person who merges) seeds each new repository, which adapts it locally; the human merge is kept in every copy.",
    "beneficiaries": "Developers and engineering leaders who own many repositories.",
    "success": ["A viewer can sketch one factory fanning into many copies beside a half-built one", "A viewer can say the move: copy the working factory, then tune it locally"],
    "questions": ["How does one factory become many without building each by hand?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Runtime band header with a two-card grid remade as an authored budding-fan illustration" },
      { "when": "2026-12-21", "change": "Refocused on establishing copy-not-hand-build: added a hand-builder, engine tints per copy, and a handoff to #factory-of-factories for how copies differ" },
      { "when": "2026-12-21", "change": "Removed the legend box, enlarged the tree and made the hand-builder lay one row of bricks per step; corrected the copy count from 32 (the last generation) to 62" },
      { "when": "2026-12-29", "change": "Grew a sixth generation (126 copies) so the fan passes the hundred the title promises; removed the engine tints, which belong to #factory-of-factories; added the finished first hand-built factory and ended on copies versus the second one by hand" }
    ]
  },
  "evidence": [
    { "id": "ev-fof", "level": "mechanism", "claim": "Building a factory is itself a prompt; copies adapt per repository, and the human merge never mutates.", "source": "cracktro/slides/factory-of-factories.md:1" },
    { "id": "ev-camp", "level": "context", "claim": "One campaign written once runs in every enrolled repository's factory.", "source": "cracktro/slides/enterprise-campaigns.md:1" }
  ],
  "narrative": {
    "patterns": ["accumulation"],
    "thesis": "Once one factory works, copy it: copies double each generation while hand-building is still on the second factory; each copy is then tuned locally.",
    "structure": "parallel",
    "techniques": ["extended-metaphor", "foreshadowing"],
    "limits": ["Conceptual picture, not data: 126 copies and doubling generations are drawing choices", "Copies are drawn identical; how real copies differ is shown on #factory-of-factories", "The hand-builder pace is a picture, not a measured build time"],
    "beats": [
      { "assertion": "Hand-building gives one factory at a time.", "visual": "One finished brick factory, and a person on scaffolding laying bricks on a dashed second one, beside one blue working factory under a fan of empty dots, the next hundred repos.", "evidence": ["ev-fof"] },
      { "assertion": "Copy the working factory instead.", "visual": "Branches double through three generations into 14 identical copies with the same green door; the hand-builder lays one more row of bricks.", "evidence": ["ev-fof", "ev-camp"] },
      { "assertion": "Copying passes a hundred while hand-building is still on the second.", "visual": "Three more doublings fill the fan with 126 copies; the hand-builder, one row further, is labelled still on the second one.", "evidence": ["ev-fof", "ev-camp"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Two-card agenda", "metaphor": "none",
      "mechanics": "Title, question and cards for the band's two slides",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["custom:card-grid"], "composition": "panels", "animation": "staged-transition",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 7, "name": "Stamping press", "metaphor": "a craftsman versus a stamping press",
      "mechanics": "A press stamps a row of identical factories",
      "scores": { "intent": 3, "mapping": 2, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 2, "feasibility": 3 },
      "visual": { "techniques": ["illustration"], "composition": "juxtaposed", "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 1, "memorability": 2, "accessibility": 2, "originality": 2, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Hand-built versus budding fan", "metaphor": "one factory budding into generations of copies",
      "mechanics": "A person with one finished factory lays bricks on a second while a working factory branches, doubling each generation to 126 copies under the same green door; each step the person has laid one more row",
      "rationale": "Beats the stamping press because stamping implies identical, rigid copies, while budding says each copy grows from a working parent and can adapt; the hand-builder beside the fan makes the contrast sketchable, and the fan differs from the street of buildings of #factory-of-factories, which owns how copies differ.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "tree-diagram"], "composition": "custom:radial-fan", "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Factory skyline", "metaphor": "a skyline of factories growing to the horizon",
      "mechanics": "The camera pulls back from one factory to a city of factories stretching to the horizon, each with a lit gate",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 1 },
      "visual": { "techniques": ["illustration"], "composition": "superposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 1 } }
    }
  ],
  "metaphor": {
    "world": "one factory budding into generations of copies",
    "mapping": [
      { "source": "the original lit factory", "target": "one repository's working agentic factory" },
      { "source": "a branch to a new factory", "target": "seeding a new repository from a working factory" },
      { "source": "doubling generations", "target": "growth without building each factory by hand" },
      { "source": "a person laying bricks", "target": "hand-building each repository's factory from scratch" },
      { "source": "the green door on every copy", "target": "the human merge every copy keeps" }
    ],
    "mechanics": [
      "animation: branches and copies appear generation by generation",
      "transition: empty dots for the next hundred repos fill with copies",
      "composition: a radial fan rooted in one factory"
    ]
  },
  "layout": "custom: radial fan from one root",
  "interaction": "None beyond Next and Back, which grow the fan to 14 and then 126 copies.",
  "band": { "id": "scale", "role": "opens the Scale the factory band by establishing copy, not hand-build; hands how copies differ to #factory-of-factories" },
  "reconsider": ["Reopen if #factory-of-factories changes to a tree or stops owning how copies differ."],
  "spatial": {
    "candidate": false,
    "reason": "The growing fan must remain visible as a whole. Placing generations in depth would hide later copies behind earlier ones, which is the count the audience should see grow."
  },
  "visualization": {
    "engines": { "considered": ["hierarchy"], "reason": "Generations of copies form a tree, so hierarchy was the candidate. Its leaves would need weights and would show lineage only; the slide must also contrast slow hand-building with copying, so the fan is drawn beside it." },
    "takeaway": "Copy a working factory instead of hand-building each one.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: conceptual illustration.",
    "intent": ["hierarchy"],
    "patterns": ["accumulation"],
    "inventory": "Neighbours: #factory-of-factories is a street of differing factories whose belts run into one door, #enterprise-campaigns a control repo dispatching to enrolled repos. This opener is the only branching fan."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 2, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 2, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the root, the fan is just many factories; the budding is the claim.",
      "substitution": "PASS: the hand-builder beside the fan ties the image to copy-not-hand-build, not generic growth.",
      "causality": "PASS: no numeric claim; counts are generations in a picture.",
      "diversity": "PASS: only radial fan in the deck; the grid stays with #factory-of-factories.",
      "encoding": "PASS: no data encoded; tints mark the engine and green the merge door, both in a legend with labels."
    }
  }
}
```
