---
name: cracktro-refresh-factory-metaphor
description: Story dossier for the closing "Stop hand-holding power tools. Build the factory that ships reviewed PRs." slide; conceptual, no measured data to refresh.
---

# Refresh "Stop hand-holding power tools. Build the factory that ships reviewed PRs."

Conceptual closing slide, tagged Illustrative on stage. It shows no data values, so there is nothing to recompute. Recheck only that the
three-level metaphor (agent = power tool, agentic workflow = line of machine tools, many workflows = factory) still
matches the talk's own wording in `cracktro/slides/factory-definition.md`, `cracktro/slides/factory-mindset.md` and
the original "The Factory Mindset.pptx" closing slide.

## Story

```json story
{
  "id": "factory-metaphor",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["The Factory Mindset.pptx closing slide", "cracktro/slides/factory-definition.md", "cracktro/slides/factory-mindset.md"],
    "problem": "After the evidence, viewers still picture agents as a tool they hold and steer one prompt at a time.",
    "outcome": "Viewers leave with one sketchable image: zoom out from the hand-held agent to a factory of workflows that ships reviewed pull requests.",
    "mechanism": "An agentic workflow chains agents as stations (triage, code, review) on a repeatable process; many such processes, each still ending in human review, make a software factory.",
    "beneficiaries": "Developers and engineering leaders deciding Monday which repeated chore to automate first.",
    "success": ["A viewer can redraw drill, belt and factory as one zoom after the talk", "A viewer can name one chore to turn into a workflow"],
    "questions": ["What is the difference between using an agent and building a factory?", "Where does a person stay in the loop?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Remade from three equal panels with printed lines into one Powers-of-Ten zoom with an action title" },
      { "when": "2026-12-29", "change": "In the last step the two lenses fade to quiet outlines and lose their station names, so the eye ends on the person merging" }
    ]
  },
  "evidence": [
    { "id": "ev-definition", "level": "mechanism", "claim": "The talk defines a software factory as human agent processes: humans set intent and sign off, agents do the work in between.", "source": "cracktro/slides/factory-definition.md:1" },
    { "id": "ev-review", "level": "mechanism", "claim": "Agent review runs before a person meets a clean pull request.", "source": "cracktro/slides/ready-for-review.md:1" },
    { "id": "ev-thesis", "level": "context", "claim": "The talk's thesis: stop manually translating intent into code.", "source": "cracktro/slides/factory-mindset.md:1" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "Stop hand-holding one agent like a power tool: chain agents into workflows, and workflows into a factory that ships reviewed pull requests for a person to merge.",
    "structure": "recognition",
    "techniques": ["extended-metaphor", "callback", "specificity"],
    "limits": ["Conceptual picture, not data: window and tile counts are drawing choices, not measurements", "A person still merges what the factory ships"],
    "beats": [
      { "assertion": "One agent is a power tool: powerful, but only while someone holds it.", "visual": "A full lens with a Copilot drill boring into one pull request tile.", "evidence": ["ev-thesis"] },
      { "assertion": "An agentic workflow sets agents as stations on a line, so nobody holds them.", "visual": "Camera pulls back; the drill lens shrinks and its cone points at the Code station between Triage and Review on a belt of ripening PRs.", "evidence": ["ev-definition", "ev-review"] },
      { "assertion": "Many workflows make a factory that ships reviewed pull requests.", "visual": "Camera pulls back again; the belt is the first lit window of a factory that fills the stage, the other windows light in turn, and a person merges the reviewed PRs leaving the door onto a tall stack.", "evidence": ["ev-definition", "ev-review"] }
    ]
  },
  "concepts": [
    {
      "stars": 7, "name": "Three growing panels", "metaphor": "tool to factory",
      "mechanics": "Three side-by-side pictures (drill, belt, factory) with printed lines under each, joined by arrows",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["illustration"], "composition": "sequential", "animation": "staged-transition",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 2, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Powers-of-Ten pull-back", "metaphor": "camera zoom from tool to factory",
      "mechanics": "Each Next pulls the camera back: the previous scene shrinks into a lens whose cone points at its place in the bigger scene",
      "rationale": "Nesting shows the scale growth itself (the drill is inside the belt, the belt is inside the factory) instead of placing three equal pictures side by side, and leaves the factory as the one large focal element.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 3, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "custom:zoom-lens"], "composition": "nested", "animation": "semantic-zoom",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Drill swallowed by the factory", "metaphor": "lone craftsman versus the plant",
      "mechanics": "A person sweats over a drill while a factory grows around them and its output buries the workbench",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "superposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "camera zoom from tool to factory",
    "mapping": [
      { "source": "hand-held power drill", "target": "one agent used interactively" },
      { "source": "machine-tool station on a belt", "target": "an agent step inside an agentic workflow" },
      { "source": "lit factory window", "target": "one running workflow among many" },
      { "source": "goods leaving the factory door", "target": "reviewed pull requests handed to a person, who merges them" }
    ],
    "mechanics": [
      "transition: each step zooms out and shrinks the last scene into a lens",
      "composition: zoom cones tie each lens to its exact place in the next scene",
      "animation: windows light one workflow at a time from the belt's window outwards and stay lit; PRs ripen on the belt as an ambient loop"
    ]
  },
  "layout": "custom: nested zoom lenses with one large focal factory",
  "interaction": "None beyond Next and Back, which zoom the camera out and in.",
  "band": { "id": "metaphor", "role": "closes the talk by restating the thesis as one image" },
  "reconsider": ["Reopen if the talk's definition of a software factory changes or the human merge step is removed."],
  "spatial": {
    "candidate": false,
    "reason": "The pull-back reads as scale change in 2D: the tool stays on screen in a shrinking lens while the line and then the factory appear beside it. A 3D camera path was considered but would add occlusion among small machines without changing what contains what."
  },
  "visualization": {
    "engines": { "considered": ["hierarchy"], "reason": "The nesting (tool, line, factory) is a hierarchy, but the levels have no additive weights, so an engine would size them arbitrarily. Linked magnifying circles show what sits inside what instead." },
    "takeaway": "An agent is a tool; a workflow is a line of tools; many workflows are a factory that ships reviewed PRs.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions and have just seen gh-aw's measured factory.",
    "data": "None: conceptual illustration.",
    "intent": ["hierarchy"],
    "patterns": ["journey"],
    "inventory": "Neighbours: #delivered-is-not-adopted is a measured sankey; #factory-definition is a conveyor diagram. The zoom differs from both."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 2, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 3, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the zoom the three levels lose their nesting and revert to equal panels.",
      "substitution": "PASS: the stations (triage, code, review) and reviewed-PR output are specific to this talk's factory.",
      "causality": "PASS: no causal or numeric claim; output is labelled reviewed PRs and a person still merges.",
      "diversity": "PASS: only nested zoom in the deck; neighbours are a unit chart and a conveyor.",
      "encoding": "PASS: size encodes scale level only; no data is encoded."
    }
  }
}
```
