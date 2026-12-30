---
name: cracktro-refresh-continuous-ai
description: Illustrative checkout example for Continuous AI; no measurements to refresh.
---

# Refresh "Reasoning enters the production line."

Keep the example hypothetical. Check that shipping is free at $50 or more, the buggy code uses `> 50`, and the proposed patch changes only the test input. Recheck the review boundary against #agents-on-actions when workflow permissions change.

## Story

```json story
{
  "id": "continuous-ai",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["User brief: CI/CD to Continuous AI, the difference and the risks", "cracktro/slides/automation-ci-cd.md"],
    "problem": "A passing check can look like proof that an agent fixed the bug.",
    "outcome": "Viewers distinguish an agent's proposal from a verified repair.",
    "mechanism": "An agent inspects a boundary failure but changes the test input rather than the comparison.",
    "beneficiaries": "Developers and engineering leaders using CI/CD.",
    "success": ["Viewers identify the missing $50 check and name a review safeguard."],
    "questions": ["What can reasoning add to a failed run?", "Which behavior does the patch actually change?"],
    "evolution": []
  },
  "evidence": [
    {"id":"ev-agent","level":"mechanism","claim":"An agent can propose a pull request for review.","source":"cracktro/slides/agents-on-actions.md:5"},
    {"id":"ev-case","level":"context","claim":"For a strict greater-than comparison, $51 passes and $50 fails.","source":"Illustrative checkout rule in this refresh plan, not a production incident."}
  ],
  "narrative": {
    "patterns": ["irony"],
    "thesis": "Continuous AI can investigate a failure and propose a fix, but a passing test can still leave the customer paying shipping.",
    "structure": "tension",
    "techniques": ["extended-metaphor"],
    "limits": ["Hypothetical example, not a measured failure rate or an automatic deployment."],
    "beats": [
      {"assertion":"An agent can investigate a test failure and propose a patch.","visual":"The belt stops at Test; Agent and Review occupy the two open stations.","evidence":["ev-agent"]},
      {"assertion":"Changing the input hides the bug.","visual":"The pull request reveals $50 becoming $51 and a requirement for review.","evidence":["ev-case"]}
    ]
  },
  "concepts": [
    {"stars":11,"name":"Inside the press","metaphor":"cutaway machine","mechanics":"A 3D camera follows a parcel into the test press.","scores":{"intent":2,"mapping":2,"evidence":2,"surprise":3,"comprehension":1,"originality":3,"feasibility":1}},
    {"stars":9,"selected":true,"name":"The one-dollar patch","metaphor":"stopped factory conveyor","mechanics":"A failed parcel stops deployment. The reviewer opens the proposed patch.","rationale":"The fixed belt recalls the earlier CI/CD scene while a single dollar exposes the lost check more clearly than a cutaway or a receipt.","scores":{"intent":3,"mapping":3,"evidence":3,"surprise":3,"comprehension":3,"originality":2,"feasibility":3}},
    {"stars":5,"name":"Receipt","metaphor":"checkout receipt","mechanics":"Compare two shopping totals.","scores":{"intent":2,"mapping":1,"evidence":2,"surprise":1,"comprehension":3,"originality":1,"feasibility":3}}
  ],
  "metaphor": {
    "world": "stopped factory conveyor",
    "mapping": [
      {"source":"stamping presses","target":"scripted CI/CD jobs"},
      {"source":"crossed parcel","target":"failed test"},
      {"source":"inspection station","target":"human review of the patch"}
    ],
    "mechanics": ["composition: fixed presses echo the CI/CD belt", "transition: inspection reveals the changed test"]
  },
  "layout": "custom: stopped belt and pull request",
  "interaction": "Next reveals the test edit and guardrails. Back hides them.",
  "band": {"id":"process","role":"Bridge scripted CI/CD to the agent permission model."},
  "reconsider": ["Revisit when the CI/CD conveyor or the review boundary in #agents-on-actions changes."],
  "spatial": {"candidate":false,"reason":"A flat inspection keeps the exact dollar change and the paused press readable together."},
  "engines": {"considered":["diagram","3d"],"reason":"Fixed press positions match the preceding conveyor. A routed diagram or camera would move the landmarks and obscure the test edit."},
  "review": {
    "stage":"plan","reviewer":"self",
    "scores":{"intent":3,"mechanism":3,"grounding":2,"significance":3,"metaphor":3,"delight":2,"visual":2,"originality":2,"honesty":3,"coherence":3},
    "tests":{
      "removal":"Without the changed input viewers cannot tell why the passing test is misleading.",
      "substitution":"A generic warning loses the precise boundary the customer relies on.",
      "causality":"The comparison explains both outcomes without claiming observed agent behavior."
    }
  }
}
```
