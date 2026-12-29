---
name: cracktro-refresh-feedback-loops
description: Story dossier for the "An agent without a sensor drifts; wire CI and reviewers back in and it lands." slide; illustrative control-loop picture, no measured data to refresh.
---

# Refresh "An agent without a sensor drifts; wire CI and reviewers back in and it lands."

Illustrative slide. The drift and landing traces are drawn shapes, labelled ILLUSTRATIVE on stage; they encode no
measured values, so there is nothing to recompute. Recheck only that the sensors named (CI, tests, agent reviewers,
evals) still match the review loop shown on `cracktro/slides/ready-for-review.md`.

## Story

```json story
{
  "id": "feedback-loops",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["The Factory Mindset.pptx feedback loops slide", "cracktro/slides/ready-for-review.md"],
    "problem": "Viewers expect a sharper prompt to keep an agent on track, and treat reliability as a property of the model.",
    "outcome": "Viewers remember one image: an agent with no sensor wanders off the intent line; tethered to CI and reviewers it snaps back and lands.",
    "mechanism": "A sensor (CI, tests, agent reviewers, evals) measures the gap between intent and output; that error drives the next round, mostly proportionally, so the run overshoots, damps and settles.",
    "beneficiaries": "Developers and engineering leaders wiring agents into repositories with existing CI and review.",
    "success": ["A viewer can sketch the drifting dot and the spring that pulls it back", "A viewer names which sensor their agent is missing"],
    "questions": ["Why does an agent drift?", "What pulls it back to the intent?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Remade from a block diagram plus step-response chart and PID strip into one tethered agent on an intent rail; PID moved to notes" }
    ]
  },
  "evidence": [
    { "id": "ev-review-loop", "level": "mechanism", "claim": "Agent reviewers loop on a pull request before a person reviews it once.", "source": "cracktro/slides/ready-for-review.md:1" },
    { "id": "ev-control", "level": "context", "claim": "Closed-loop control measures output against a setpoint and corrects in proportion to the error; open-loop control does not measure output.", "source": "cracktro/slides/feedback-loops.md:1" }
  ],
  "narrative": {
    "patterns": ["transformation", "prevention"],
    "thesis": "An agent left open loop drifts off its intent; tie it to CI, tests, reviewers and evals and the measured error pulls it back until it lands. Reliability lives in the loop.",
    "structure": "reversal",
    "techniques": ["extended-metaphor", "juxtaposition", "callback"],
    "limits": ["Illustrative shapes, not measured traces", "Real loops can also thrash if the correction is too strong; kept in notes"],
    "beats": [
      { "assertion": "With no sensor an agent drifts further each round.", "visual": "Agent marker leaves the intent rail; orange round dots wander upward to drifted off intent.", "evidence": ["ev-control"] },
      { "assertion": "A sensor measures the gap: the error.", "visual": "A green trolley on the rail ties to the drifted agent with a stretched spring; orange bracket labels the error.", "evidence": ["ev-review-loop", "ev-control"] },
      { "assertion": "Closed loop, the error pulls it back: overshoot, damp, land.", "visual": "Agent reruns on its spring; green dots wiggle smaller and land on the target ring.", "evidence": ["ev-review-loop", "ev-control"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Block diagram and step response", "metaphor": "none",
      "mechanics": "Textbook controller, plant and sensor blocks beside an output-over-rounds chart",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 1, "comprehension": 2, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["flow-diagram", "line-chart"], "composition": "juxtaposed", "animation": "progressive-reveal",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 2, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Agent on a spring tether", "metaphor": "a drifting cart tethered to a rail",
      "mechanics": "One agent marker drifts off the intent rail; a sensor trolley and spring snap it back with damped wiggles",
      "rationale": "One physical image carries the whole idea (drift, measured gap, pull-back, overshoot, settle) without a second lesson; the runner-up block diagram teaches vocabulary, not the feeling of drift.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 3, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "dot-plot", "line-chart"], "composition": "superposed", "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Kite in a storm", "metaphor": "a kite flown with and without a line",
      "mechanics": "A Copilot kite blows away in gusts until a CI string pulls it steady",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "single", "animation": "outcome-loop",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "a drifting cart tethered to a rail",
    "mapping": [
      { "source": "the rail", "target": "intent, the spec in the issue" },
      { "source": "the cart drifting off the rail", "target": "an agent's output drifting round after round" },
      { "source": "the sensor trolley and spring", "target": "CI, tests, agent reviewers and evals measuring output" },
      { "source": "spring stretch", "target": "the error, intent minus output" }
    ],
    "mechanics": [
      "animation: the agent travels round by round, leaving dots that drift or wiggle back",
      "composition: the open-loop drift stays as a ghost under the closed-loop landing",
      "revelation: each Next adds one part: drift, sensor, pull-back"
    ]
  },
  "layout": "Physical metaphor on canvas",
  "interaction": "None beyond Next and Back.",
  "band": { "id": "review", "role": "generalises the review loop into a control loop" },
  "reconsider": ["Reopen if measured drift or convergence data for agent runs becomes available."],
  "spatial": {
    "candidate": false,
    "reason": "Drift is distance from one rail in one direction. A flat view shows that deviation as height; adding depth would make it ambiguous."
  },
  "visualization": {
    "engines": { "considered": ["dynamics"], "reason": "Dynamics could integrate a controlled system, and drift with correction is its question. The shapes on stage are illustrative though, and a solved model would suggest calibration, so the tether makes only the qualitative contrast." },
    "takeaway": "Without a sensor the agent drifts; with one it snaps back and lands.",
    "audience": "Universe mainstage developers and leaders who know CI and PR review.",
    "data": "None: illustrative shapes labelled on stage.",
    "intent": ["temporal"],
    "patterns": ["contrast"],
    "inventory": "Neighbours: #ready-for-review is a rally-lane diagram with a measured number; #aspire-qa-loops is a trace. The tether is the only physical metaphor in the band."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 3, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 3, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the spring the pull-back has no visible cause.",
      "substitution": "PASS: sensors are the talk's own CI, tests, agent reviewers and evals.",
      "causality": "PASS: no measured causal claim; shapes are labelled illustrative.",
      "diversity": "PASS: only tethered physical metaphor in the band.",
      "encoding": "PASS: vertical distance from the rail encodes the error only, illustratively."
    }
  }
}
```
