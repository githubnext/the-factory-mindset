---
name: cracktro-refresh-factory-mindset
description: Story dossier for the thesis slide "Stop placing code by hand: build the process that turns intent into reviewed PRs." (The factory mindset); conceptual, no measured data to refresh.
---

# Refresh "Stop placing code by hand: build the process that turns intent into reviewed PRs."

Conceptual thesis slide. It shows no data values, so there is nothing to recompute. Recheck only that the heading
still states the talk message in `.github/cracktro.md` (`social-description`) and that the press, intent labels and
review verdicts stay labelled as an illustration rather than counts.

## Story

```json story
{
  "id": "factory-mindset",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["The Factory Mindset.pptx mosaic slide", ".github/cracktro.md social-description", "rank review 2026-12-21 (rubric 3)"],
    "problem": "The previous mosaic morph read as a pretty grid, not as a working process, so the thesis had no picture of where the engineer's hands go.",
    "outcome": "Viewers see the shift in one image: the tiles you placed by hand become the plate of a press that prints a reviewed PR per intent, and you move to tuning and reviewing it.",
    "mechanism": "An agentic workflow turns each stated intent into a pull request; people improve the workflow and review its pull requests instead of typing each change.",
    "beneficiaries": "Developers and engineering leaders at GitHub Universe deciding whether to build software factories.",
    "success": ["A viewer can sketch the hand-placed mosaic versus the press and its tower of checked PRs", "A viewer can repeat: stop placing code by hand, build the process"],
    "questions": ["If I stop writing every change, what is my job?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Remade from a mosaic that snapped into a grid with a PR chip row into a press whose plate is the mosaic, printing one PR per intent into a reviewed tower; heading now names the action and the output" }
    ]
  },
  "evidence": [
    { "id": "ev-social", "level": "context", "claim": "The talk's message: stop manually translating intent into code; engineer processes that create trusted features.", "source": ".github/cracktro.md:9" },
    { "id": "ev-trust", "level": "mechanism", "claim": "Pull requests from the process still pass checks and human review; trust comes from the process.", "source": "cracktro/slides/trust-your-process.md:9" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "Stop placing code by hand: build the process that turns intent into reviewed PRs, and put your hands on the process and the review.",
    "structure": "reversal",
    "techniques": ["extended-metaphor", "motif", "specificity"],
    "limits": ["Conceptual picture, not data: intent labels are examples and the number of PRs and send-backs are drawing choices", "A person still reviews every PR; some go back"],
    "beats": [
      { "assertion": "Hand-translating intent into code is slow, one tile at a time, and stops when you stop.", "visual": "One-character tiles spelling six lines of code are set into a dashed frame one by one, slightly crooked; the rest lie loose.", "evidence": ["ev-social"] },
      { "assertion": "The same parts become a process: each intent prints a PR you review, and the reviewed output piles up.", "visual": "Tiles shrink into the press plate; intents drop in, each prints a large crisp copy on a PR sheet, and a person reaches out to review it. Four checked sheets stack into a tower; one is sent back, the dial turns and its reprint passes.", "evidence": ["ev-social", "ev-trust"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Mosaic snaps to grid", "metaphor": "none",
      "mechanics": "Loose tiles snap into an ordered grid with a row of PR chips under it",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["illustration"], "composition": "superposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 2, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Mosaic press", "metaphor": "printing press",
      "mechanics": "The hand-built mosaic becomes the press plate; each intent prints a large crisp copy on a PR sheet; a person reviews each one; checked sheets stack into a tower, a rejected one returns to the press and is reprinted after tuning",
      "rationale": "It keeps the deck's mosaic motif but turns it into a machine with an obvious before/after: hand-placing versus a press you tune and a tower of reviewed output. It avoids the title's conveyor-and-gate and #factory-definition's belt stations.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "custom:pixel-mosaic", "custom:print-press"], "composition": "custom:before-after-morph", "animation": "morph",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Mosaic of mosaics zoom-out", "metaphor": "your work becomes one pixel",
      "mechanics": "Camera zooms out until the hand-built mosaic is one pixel in a wall of PR mosaics printed by the process",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "single", "animation": "semantic-zoom",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "printing press",
    "mapping": [
      { "source": "tiles placed one at a time by hand", "target": "translating intent into code yourself, line by line" },
      { "source": "press plate printing once per intent", "target": "an agentic workflow producing a new change from each stated intent" },
      { "source": "printed sheet carrying the code", "target": "a pull request carrying the change" },
      { "source": "'You tune it' dial on the press, 'You review' person at the tower", "target": "people improve the process and review its output" },
      { "source": "sheet sent back into the press", "target": "a pull request that fails review and goes back for another pass" }
    ],
    "mechanics": [
      "animation: tiles morph from the hand frame into the press plate, then each intent drives a press thunk, a sheet that slides to the tower and a reviewing hand",
      "composition: press on the left, growing tower of reviewed PRs in the middle, a human reviewer on the right",
      "typography: two-line heading, the second line appears with the press"
    ]
  },
  "layout": "Physical metaphor on canvas: hand-placed mosaic morphs into a printing press and its reviewed-PR tower",
  "interaction": "One Next press turns the hand frame into the press; Next again advances.",
  "band": { "id": "thesis", "role": "restates the talk's thesis between the Transform your process and Steady Factory bands" },
  "reconsider": ["Reopen if the talk message, the human review step or the title's conveyor-gate image changes."],
  "spatial": {
    "candidate": false,
    "reason": "The change is crooked hand-placed tiles becoming a regular grid inside a machine that emits labelled pull requests. Crookedness and PR titles are both clearest face-on."
  },
  "visualization": {
    "engines": { "considered": ["matrix", "flow"], "reason": "The tile mosaic resembles a matrix, but its cells carry no values, and the machine that emits the pull requests has no measured rate. Both engines would imply data the slide does not have." },
    "takeaway": "Stop placing code by hand; build the process that turns intent into reviewed PRs.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: conceptual illustration.",
    "intent": ["flow"],
    "patterns": ["transformation"],
    "inventory": "Neighbours: #title uses a conveyor into a PR gate; #factory-definition a belt with agent arms and an inspector; #trust-your-process before and #the-steady-factory after. The press and tower are used nowhere else."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 2, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 3, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the press the tiles are a grid again and the shift of the person's role disappears.",
      "substitution": "PASS: the mosaic is this talk's motif and the output is pull requests under review.",
      "causality": "PASS: no causal or numeric claim; intents and verdicts are examples.",
      "diversity": "PASS: no other slide uses a press or a PR tower; the title uses a conveyor and gate.",
      "encoding": "PASS: no data is encoded; tower height and send-backs are drawing choices."
    }
  }
}
```
