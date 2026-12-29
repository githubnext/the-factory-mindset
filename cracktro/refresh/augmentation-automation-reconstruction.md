---
name: cracktro-refresh-augmentation-automation-reconstruction
description: Story dossier for the "Faster arms on an old line are still the old line. Rebuild the line." quote slide; conceptual, no measured data to refresh.
---

# Refresh "Faster arms on an old line are still the old line. Rebuild the line."

Conceptual quote slide. It shows no data values, so there is nothing to recompute. Recheck only that the on-slide excerpt
and the full sentence in the notes are still verbatim in the abstract of arXiv:2605.29207 (cite the version shown, v2) and that the four tags on the loop still use
the abstract's four phrases.

## Story

```json story
{
  "id": "augmentation-automation-reconstruction",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["https://arxiv.org/abs/2605.29207 (v2 abstract)", "The Factory Mindset.pptx"],
    "problem": "Most teams treat AI as a faster tool on the workflow they already have, and expect that to be the shift.",
    "outcome": "Viewers see that speeding up the old line keeps the old line's waits, and that the shift is rebuilding the line.",
    "mechanism": "Augmentation and automation accelerate pre-AI steps; reconstruction rebuilds the workflow around delegation, machine-to-machine interaction, continuous monitoring and auditable constraints.",
    "beneficiaries": "Developers and engineering leaders deciding how to bring agents into delivery.",
    "success": ["A viewer can sketch a faster arm on a tangled line next to a clean loop", "A viewer can name the four properties of the rebuilt line"],
    "questions": ["Is a faster tool enough?", "What does a rebuilt line have that the old one lacks?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Remade from three typeset stage words and a pull quote into a split frame: faster arm on a tangled line versus a rebuilt loop" },
      { "when": "2026-12-29", "change": "The knot now pulls straight into the loop; the last step fades the old line and shows a shorter verbatim excerpt with a short citation, full sentence kept in the notes" }
    ]
  },
  "evidence": [
    { "id": "ev-quote", "level": "context", "claim": "The most consequential disruption resides in the third stage, where workflows and markets are rebuilt around delegation, machine-to-machine interaction, continuous monitoring and auditable constraints.", "source": "https://arxiv.org/abs/2605.29207" },
    { "id": "ev-stages", "level": "context", "claim": "The paper's lens has three stages: augmentation, automation and reconstruction; the first two accelerate the pre-AI workflow.", "source": "https://arxiv.org/abs/2605.29207" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "Faster arms on an old line are still the old line: augmentation and automation speed up pre-AI steps, while reconstruction rebuilds the line around delegation, machine-to-machine work, monitoring and auditable limits.",
    "structure": "parallel",
    "techniques": ["extended-metaphor", "juxtaposition", "callback"],
    "limits": ["Conceptual picture, not data: stations, tiles and the pile are drawing choices", "The paper speaks of workflows and markets; the talk applies it to the delivery line"],
    "beats": [
      { "assertion": "A faster arm on the old line still feeds the same queue at review.", "visual": "Left half: tangled grey line through Ticket, Code, Review, Deploy; an orange arm on Code; tiles zip then pile at Review.", "evidence": ["ev-stages"] },
      { "assertion": "Reconstruction rebuilds the line around four properties.", "visual": "A strand pulls straight out of the knot and closes into a pink loop with agents passing work, a person delegating intent, an eye and pulse, a guardrail and log.", "evidence": ["ev-quote"] },
      { "assertion": "The four properties are the paper's own words.", "visual": "The old line fades back; a verbatim excerpt rises; its four phrases and the four loop tags highlight together.", "evidence": ["ev-quote"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Stage spine and pull quote", "metaphor": "none",
      "mechanics": "Three typeset stage words, a bracket, then the quote",
      "scores": { "intent": 2, "mapping": 1, "evidence": 3, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["custom:pull-quote"], "composition": "single", "animation": "progressive-reveal",
        "scores": { "perception": 2, "accuracy": 3, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Faster arm versus rebuilt loop", "metaphor": "old production line versus rebuilt loop",
      "mechanics": "Split frame: work tiles rush through a faster arm then stall at review on a tangled line; a rebuilt loop circulates tiles evenly with four tagged mechanisms that light up with the quote",
      "rationale": "It makes the paper's contrast visible and sketchable (arm plus pile versus clean loop), and ties each of the quote's four phrases to a drawn mechanism, which the typeset stage words could not; it beats the 11-star racing concept on accuracy because nothing implies a measured speed-up.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 3, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "custom:split-frame-metaphor", "custom:pull-quote"], "composition": "juxtaposed", "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Turbo arm race", "metaphor": "souped-up arm racing a rebuilt line",
      "mechanics": "Both lines race; the turbo arm overheats and jams while the loop laps it",
      "scores": { "intent": 2, "mapping": 2, "evidence": 1, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "superposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 1, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "old production line versus rebuilt loop",
    "mapping": [
      { "source": "faster robot arm bolted onto one station", "target": "augmentation and automation of an existing step" },
      { "source": "tangled line with the same stations", "target": "the pre-AI workflow, unchanged" },
      { "source": "pile of tiles waiting at review", "target": "handoffs that still wait for a person" },
      { "source": "agents passing work along the loop", "target": "machine-to-machine interaction" },
      { "source": "person handing intent into the loop", "target": "delegation" },
      { "source": "eye, pulse, guardrail and log", "target": "continuous monitoring and auditable constraints" }
    ],
    "mechanics": [
      "composition: split frame, old line left and rebuilt loop right",
      "animation: tiles zip then stall on the old line and circulate evenly on the loop",
      "transition: a strand of the old knot straightens and closes into the loop as the old line dims, then quote and tags highlight together"
    ]
  },
  "layout": "custom: split frame with a verbatim quote band",
  "interaction": "None beyond Next and Back.",
  "band": { "id": "quote", "role": "outside framing before the process band" },
  "reconsider": ["Reopen if the cited abstract changes wording or a newer version changes the three stages."],
  "spatial": {
    "candidate": false,
    "reason": "The contrast is topological: a tangled line against a closed loop. Both are fully legible in plan view, and there is no hidden part or occluded path to reveal."
  },
  "visualization": {
    "engines": { "considered": ["flow", "hierarchy"], "reason": "The old line and the rebuilt loop are a conceptual contrast with no quantities. Flow ribbons would imply volumes, and a tree cannot represent the return path of the loop." },
    "takeaway": "Speeding up the old line keeps the old line; rebuild it around delegation, machine-to-machine work, monitoring and auditable limits.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions, not gh-aw internals.",
    "data": "None: conceptual illustration with a verbatim quote.",
    "intent": ["comparison"],
    "patterns": ["contrast"],
    "inventory": "Title uses a conveyor and gate, #process a drill and station, #workflow-spark pipes, #factory-metaphor a zoom; a tangled line versus a loop differs from all."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 3, "grounding": 3, "significance": 3, "metaphor": 3, "delight": 2, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the split frame the four phrases are just words; the loop gives each a mechanism.",
      "substitution": "PASS: the four tags are the cited abstract's exact phrases.",
      "causality": "PASS: no numeric claim; the pile and loop are conceptual and the slide says so in notes.",
      "diversity": "PASS: only tangled-line versus loop image in the deck.",
      "encoding": "PASS: no data encoded; tile counts are decorative."
    }
  }
}
```
