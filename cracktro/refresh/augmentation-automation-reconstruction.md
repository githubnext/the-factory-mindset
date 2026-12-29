---
name: cracktro-refresh-augmentation-automation-reconstruction
description: Story dossier for the "Faster arms on an old line are still the old line. Rebuild the line." quote slide; conceptual, no measured data to refresh.
---

# Refresh "Faster arms on an old line are still the old line. Rebuild the line."

Conceptual quote slide. It shows no data values, so there is nothing to recompute. Recheck only that the on-slide excerpt
and the full sentence in the notes are still verbatim in the abstract of arXiv:2605.29207 (cite the version shown, v2) and that the four phrases pinned to the line are still
the abstract's own.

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
    "success": ["A viewer can sketch a faster arm on a tangled line, then the same line pulled straight", "A viewer can name the four properties of the rebuilt line"],
    "questions": ["Is a faster tool enough?", "What does a rebuilt line have that the old one lacks?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Remade from three typeset stage words and a pull quote into a split frame: faster arm on a tangled line versus a rebuilt loop" },
      { "when": "2026-12-29", "change": "The knot now pulls straight into the loop; the last step fades the old line and shows a shorter verbatim excerpt with a short citation, full sentence kept in the notes" },
      { "when": "2026-12-29", "change": "Split frame and loop replaced by one line: the tangled track itself pulls straight and carries the same nine parcels through Deploy; eye and pulse dropped; the quote is laid along the line with each phrase pinned to a part; a stage strip shows that augmentation and automation share the first picture" },
      { "when": "2026-12-29", "change": "A hand-held arm and a fixed arm now tell augmentation and automation apart; Review and its person stay on the rebuilt line and tick every parcel; the old tangle stays faintly visible; the four phrases arrive in sequence and only the last keeps the highlight" }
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
      { "assertion": "A faster arm on the old line still feeds the same queue at review.", "visual": "Full width: tangled grey track through Ticket, Code, Review, Deploy; a person holds an orange arm at Ticket, a fixed one sits on Code; nine parcels race then pile at Review; one bar spans stages 1 and 2.", "evidence": ["ev-stages"] },
      { "assertion": "Reconstruction rebuilds the line itself, and the waiting work gets through.", "visual": "The bar moves to stage 3; the same track pulls straight into a pink line Review slides onto it with a person, and the same nine parcels leave it ticked, run through Deploy and stack up.", "evidence": ["ev-quote"] },
      { "assertion": "The rebuilt line has four properties, in the paper's own words.", "visual": "A verbatim excerpt arrives along the line one phrase at a time, each pinned to a part: person, two agents, lamps, rails with nine logged ticks.", "evidence": ["ev-quote"] }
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
      "stars": 9, "selected": true, "name": "Faster arm, then the line pulled straight", "metaphor": "old production line rebuilt straight",
      "mechanics": "One line: nine parcels rush past a hand-held and a fixed arm then stall at review on a tangled track; the same track pulls straight and carries them through Review and Deploy, then the quote is pinned to its parts",
      "rationale": "It makes the paper's contrast visible and sketchable (arm plus pile, then a straight line and an empty queue), and ties each of the quote's four phrases to a drawn mechanism, which the typeset stage words could not; it beats the 11-star racing concept on accuracy because nothing implies a measured speed-up.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 3, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "custom:straightened-line", "custom:pull-quote"], "composition": "single", "animation": "morph",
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
    "world": "old production line rebuilt straight",
    "mapping": [
      { "source": "arm held by a person at one station", "target": "augmentation of an existing step" },
      { "source": "arm bolted onto one station", "target": "automation of an existing step" },
      { "source": "Review gate with a person on the straight line", "target": "human review that stays after the rebuild" },
      { "source": "tangled line with the same stations", "target": "the pre-AI workflow, unchanged" },
      { "source": "pile of tiles waiting at review", "target": "handoffs that still wait for a person" },
      { "source": "two agents passing work along the line", "target": "machine-to-machine interaction" },
      { "source": "person at the head of the line", "target": "delegation" },
      { "source": "lamps over the track", "target": "continuous monitoring" },
      { "source": "rails with one logged tick per parcel", "target": "auditable constraints" }
    ],
    "mechanics": [
      "composition: one full-width line under a three-stage strip",
      "animation: nine parcels race then stall on the old track, and run through Review and Deploy on the straight one",
      "transition: the old track itself straightens, then the quote pins one phrase at a time to a part of it"
    ]
  },
  "layout": "custom: one full-width line with the verbatim quote laid along it",
  "interaction": "None beyond Next and Back.",
  "band": { "id": "quote", "role": "outside framing before the process band" },
  "reconsider": ["Reopen if the cited abstract changes wording or a newer version changes the three stages."],
  "spatial": {
    "candidate": false,
    "reason": "The contrast is topological: a tangled line, then the same line straight. Both are fully legible in plan view, and there is no hidden part or occluded path to reveal."
  },
  "visualization": {
    "engines": { "considered": ["flow", "hierarchy"], "reason": "The old line and the rebuilt line are a conceptual contrast with no quantities. Flow ribbons would imply volumes, and a tree cannot show one track changing shape." },
    "takeaway": "Speeding up the old line keeps the old line; rebuild it around delegation, machine-to-machine work, monitoring and auditable limits.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions, not gh-aw internals.",
    "data": "None: conceptual illustration with a verbatim quote.",
    "intent": ["comparison"],
    "patterns": ["contrast"],
    "inventory": "Title uses a conveyor and gate, #process a drill and station, #workflow-spark pipes, #factory-metaphor a zoom; a tangled line that pulls straight differs from all."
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
