---
name: cracktro-refresh-continuous-ai
description: Conceptual continuation of the CI/CD conveyor. No measurements to refresh.
---

# Refresh "Reasoning enters the production line."

Keep Build, Test and Deploy recognizable from the previous slide. Reasoning and Review must be legible before Next. Advance once: both outlines become presses and the pink box stops at Review. Back restores the outlines and the box at Reasoning. Replay with reduced motion and check both states without transitions.

## Story

```json story
{
  "id": "continuous-ai",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["User brief: conceptual reasoning on the CI/CD conveyor", "cracktro/slides/automation-ci-cd.md"],
    "problem": "What happens to work that needs judgment?",
    "outcome": "Viewers can explain why agent reasoning still needs review.",
    "mechanism": "Fill the two empty stations and stop the work at Review.",
    "beneficiaries": "Developers and engineering leaders using CI/CD.",
    "success": ["Viewers identify reasoning as the new capability and review as the safeguard."],
    "questions": ["What can an agent add to the line?", "Why stop at Review?"],
    "evolution": []
  },
  "evidence": [
    {"id":"ev-line","level":"context","claim":"The CI/CD illustration leaves two stations open for judgment work.","source":"cracktro/deck/automation-ci-cd.js"},
    {"id":"ev-review","level":"context","claim":"Agents can be wrong, so the proposed process includes review.","source":"User brief for Continuous AI."}
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "Continuous AI brings reasoning onto the line without removing the need for review.",
    "structure": "tension",
    "techniques": ["extended-metaphor"],
    "limits": ["Conceptual stations, not a required execution order or a guarantee of correctness."],
    "beats": [
      {"assertion":"Agent reasoning fits on the existing line.","visual":"The two dashed stations now read Reasoning and Review.","evidence":["ev-line"]},
      {"assertion":"The agent can be wrong.","visual":"The pink box stops at Review and the risk line appears.","evidence":["ev-review"]}
    ]
  },
  "concepts": [
    {"stars":11,"name":"Inside the press","metaphor":"cutaway machine","mechanics":"Follow the work through a 3D press.","scores":{"intent":2,"mapping":2,"evidence":2,"surprise":3,"comprehension":1,"originality":3,"feasibility":1}},
    {"stars":9,"selected":true,"name":"The missing stations","metaphor":"conveyor","mechanics":"Fill the outlines and move one box to Review.","rationale":"The same presses answer the preceding question without a camera move or a new metaphor.","scores":{"intent":3,"mapping":3,"evidence":3,"surprise":2,"comprehension":3,"originality":2,"feasibility":3}},
    {"stars":5,"name":"Hand-off","metaphor":"relay","mechanics":"Pass a baton from agent to reviewer.","scores":{"intent":2,"mapping":2,"evidence":2,"surprise":1,"comprehension":2,"originality":1,"feasibility":3}}
  ],
  "metaphor": {
    "world": "conveyor",
    "mapping": [
      {"source":"belt","target":"existing CI/CD infrastructure"},
      {"source":"pink box","target":"judgment work"},
      {"source":"station stop","target":"review of agent output"}
    ],
    "mechanics": ["composition: align the five presses", "transition: stop the pink box at Review"]
  },
  "layout": "custom: press line",
  "interaction": "Next installs both presses and moves work to Review. Back restores the starting position.",
  "band": {"id":"process","role":"Introduce agent reasoning and the need for review."},
  "reconsider": ["Revisit if the preceding conveyor changes."],
  "spatial": {"candidate":false,"reason":"A straight horizontal path keeps both labels visible without changing viewpoint."},
  "engines": {"considered":["diagram","3d"],"reason":"The stepper drives the existing conveyor geometry in SVG. Automatic routing or depth would break the visual match to the preceding presses."},
  "review": {
    "stage":"plan","reviewer":"self",
    "scores":{"intent":3,"mechanism":3,"grounding":2,"significance":3,"metaphor":3,"delight":2,"visual":2,"originality":2,"honesty":3,"coherence":3},
    "tests":{
      "removal":"Without the stop, the line suggests agent output proceeds unchecked.",
      "substitution":"A relay loses the empty stations established on the previous slide.",
      "causality":"The possibility of error motivates review without promising review catches every error."
    }
  }
}
```
