---
name: cracktro-refresh-continuous-ai
description: Conceptual continuation of the CI/CD conveyor. No measurements to refresh.
---

# Refresh "Reasoning enters the production line."

Compare the opening frame with the final CI/CD hold: the same conveyor, dashed stations, Cleanup parcel, pile and burdened person. Advance once: Cleanup becomes the goal under Reasoning. Advance again: the press stamps Proposal and the box stops beside the reviewer, not in Shipped. Back restores Goal, then Cleanup and both outlines. Check all three states with reduced motion. The closing question about limiting damage leads into #controlled-explosions.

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
    "mechanism": "Hand the agent a goal, then stop its proposal at Review for a human decision.",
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
      {"assertion":"We know the goal but not the steps.","visual":"Cleanup has just left the pink pile. The person still carries a load.","evidence":["ev-line"]},
      {"assertion":"An agent can work out the steps.","visual":"The outlines fill in and the same box becomes Goal under Reasoning.","evidence":["ev-line","ev-review"]},
      {"assertion":"The agent can miss important context, so we decide.","visual":"Reasoning stamps Proposal. It stops at Review beside the person, now upright.","evidence":["ev-review"]}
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
      {"source":"pink box","target":"the goal we hand to the agent"},
      {"source":"new stamp","target":"the proposal the agent hands back"},
      {"source":"station stop","target":"review of agent output"}
    ],
    "mechanics": ["composition: align the five presses", "transition: stop the pink box at Review"]
  },
  "layout": "custom: press line",
  "interaction": "Next moves Cleanup to Reasoning as the goal. Next stamps Proposal and stops it at Review. Back reverses one beat at a time.",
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
