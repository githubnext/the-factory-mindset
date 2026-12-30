---
name: cracktro-refresh-factory-in-our-pocket
description: Conceptual reading of the speaker's phone story. No measurements to refresh.
---

# Refresh "A factory in our pocket"

Check the handoff against the preceding phone anecdote. The press represents code generation, not elapsed time. Keep the endpoint a pull request awaiting a person, not a release.

## Story

```json story
{
  "id": "factory-in-our-pocket",
  "workflows": ["cloud-agent-session"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["cracktro/slides/phone-agent-session.md", "cracktro/slides/factory-in-our-pocket.md"],
    "problem": "The phone story can sound like a smaller keyboard rather than a different division of work.",
    "outcome": "Developers can name what they delegated and what they kept.",
    "mechanism": "A cloud agent turns a prompt into code in a pull request for human review.",
    "beneficiaries": "Developers and engineering leads deciding where to delegate implementation.",
    "success": ["Viewers can trace the prompt to a pull request and name the reviewer."],
    "questions": ["Who wrote the code?", "Where did the line stop?"],
    "evolution": [{"when": "2026-12-30", "change": "Turned the phone story into a production line that stops for review."}]
  },
  "evidence": [
    {"id": "handoff", "level": "mechanism", "claim": "The speaker assigned the task from a phone and reviewed the cloud agent's pull request.", "source": "cracktro/slides/phone-agent-session.md:5"}
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "We were producing software without writing the code ourselves.",
    "structure": "reversal",
    "techniques": ["specificity"],
    "limits": ["One anecdote, not a throughput comparison or a promise of autonomous delivery."],
    "beats": [
      {"assertion": "We supplied intent from the phone.", "visual": "A prompt sits on a conveyor inside the handset.", "evidence": ["handoff"]},
      {"assertion": "The agent wrote the code and we kept review.", "visual": "The prompt becomes a PR under the cloud agent and stops for us.", "evidence": ["handoff"]}
    ]
  },
  "concepts": [
    {
      "stars": 11, "name": "Cutaway handset", "metaphor": "three-dimensional machine room",
      "mechanics": "A camera dives into a phone to find a miniature machine shop.",
      "scores": {"intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 1, "originality": 3, "feasibility": 1}
    },
    {
      "stars": 9, "name": "Pocket press", "metaphor": "pocket production line", "selected": true,
      "mechanics": "A single prompt passes through a press and stops as a pull request.",
      "rationale": "The landscape phone fits the whole line in one glance and keeps the review stop visible without a camera move.",
      "scores": {"intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3}
    },
    {
      "stars": 5, "name": "Inbox", "metaphor": "none",
      "mechanics": "Two phone messages show a request and its response.",
      "scores": {"intent": 2, "mapping": 2, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3}
    }
  ],
  "metaphor": {
    "world": "pocket production line",
    "mapping": [
      {"source": "incoming workpiece", "target": "our prompt"},
      {"source": "press", "target": "agent writing code"},
      {"source": "inspection stop", "target": "pull request awaiting human review"}
    ],
    "mechanics": ["composition: the entire line fits inside a phone", "animation: the press transforms the workpiece and the belt stops for inspection"]
  },
  "layout": "custom: landscape handset conveyor",
  "interaction": "Next runs the press once. Back restores the prompt.",
  "band": {"id": "phone", "role": "connect the personal phone story to redesigning the production line"},
  "reconsider": ["Revisit if the preceding story no longer includes a human reviewing the agent's pull request."],
  "spatial": {"candidate": true, "recipe": "cutaway-peel", "camera-purpose": "Hold the handset face-on to keep the review stop visible.", "reason": "A 3D cutaway could reveal the machinery but would hide the endpoint. A flat side view keeps all three labels readable."},
  "engines": {"considered": ["diagram", "3d"], "reason": "One workpiece and three fixed stations need no graph layout. CSS grid and a single presenter-triggered transfer keep the press aligned with the handset."},
  "review": {
    "stage": "plan", "reviewer": "self",
    "scores": {"intent": 3, "mechanism": 3, "grounding": 2, "significance": 2, "metaphor": 3, "delight": 2, "visual": 2, "originality": 2, "honesty": 3, "coherence": 3},
    "tests": {
      "removal": "Without the stop the audience could mistake a proposed change for a shipped one.",
      "substitution": "A generic pipeline loses the connection to the phone in the preceding story.",
      "causality": "The slide describes who did the work, not a measured benefit."
    }
  }
}
```
