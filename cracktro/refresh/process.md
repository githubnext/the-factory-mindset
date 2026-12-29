---
name: cracktro-refresh-process
description: Story dossier for the "Agents are power tools. Workflows bolt them to the line." band opener; conceptual, no measured data to refresh.
---

# Refresh "Agents are power tools. Workflows bolt them to the line."

Conceptual band opener. It shows no data values, so there is nothing to recompute. Recheck only that the six pins
still name the band's slides in order (`automation-ci-cd`, `agents-on-actions`, `controlled-explosions`,
`safety-and-control`, `starts-with-a-prompt`, `workflow-spark`) and that their one-line claims match those slides.

## Story

```json story
{
  "id": "process",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["Band header 'Agents are Power Tools' (kicker 'Coding to designing', question 'How do agents become part of a production line?')", "cracktro/slides/automation-ci-cd.md", "cracktro/slides/safety-and-control.md"],
    "problem": "Viewers use agents as hand-held tools in chat and cannot picture one running unattended on their delivery line.",
    "outcome": "Viewers hold one image for the band: an agent bolted into a guarded station on the CI/CD rails they already run.",
    "mechanism": "An agentic workflow runs a coding agent on GitHub Actions from a prompt, with the agent sandboxed and read-only, and only declared outputs applied by a separate job.",
    "beneficiaries": "Developers and engineering leaders who run Actions and are weighing agents in their process.",
    "success": ["A viewer can sketch the drill clamped over a belt with a shield and an exit gate", "A viewer can name the parts the band will cover"],
    "questions": ["How do agents become part of a production line?", "What keeps an unattended agent safe?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Runtime band header with a six-card agenda grid remade as an authored station-on-a-belt illustration" }
    ]
  },
  "evidence": [
    { "id": "ev-ci", "level": "context", "claim": "CI/CD on Actions already automates the scripted steps; judgment work is still manual.", "source": "cracktro/slides/automation-ci-cd.md:1" },
    { "id": "ev-engine", "level": "mechanism", "claim": "Agentic workflows run on Actions with a choice of engine; guardrails stay when the engine changes.", "source": "cracktro/slides/agents-on-actions.md:1" },
    { "id": "ev-safety", "level": "mechanism", "claim": "The agent runs sandboxed and read-only; only declared outputs are applied by a separate job.", "source": "cracktro/slides/safety-and-control.md:1" },
    { "id": "ev-prompt", "level": "mechanism", "claim": "A workflow starts from a prompt captured as a skill, and its first version is a spark to iterate.", "source": "cracktro/slides/starts-with-a-prompt.md:1" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "Agents are power tools; an agentic workflow bolts one into a guarded station on the CI/CD line you already run, so pull requests flow past it without anyone holding it.",
    "structure": "tension",
    "techniques": ["extended-metaphor", "foreshadowing"],
    "limits": ["Conceptual picture, not data: tile counts and belt speed are drawing choices", "A person still reviews the pull requests the station emits"],
    "beats": [
      { "assertion": "An agent today is a power tool held by hand.", "visual": "A loose Copilot drill wobbles beside a belt with an empty, dashed station.", "evidence": ["ev-ci"] },
      { "assertion": "A workflow bolts the agent to the line, so pull requests move past it unattended.", "visual": "The drill swings into the clamp; the belt starts; PRs turn amber under the bit and green once past the exit gate.", "evidence": ["ev-engine", "ev-prompt"] },
      { "assertion": "The station's parts are the band: rails, clamp, shield, exit gate, work order, v1.", "visual": "Six numbered pins land in 1–6 order on the belt, clamp, shield, gate, clipboard and v1 tag.", "evidence": ["ev-ci", "ev-engine", "ev-safety", "ev-prompt"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Six-card agenda", "metaphor": "none",
      "mechanics": "Title, question and a grid of the band's six slide cards",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["custom:card-grid"], "composition": "panels", "animation": "staged-transition",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Drill bolted to the line", "metaphor": "power tool mounted in a production station",
      "mechanics": "A loose drill swings into a clamp over a conveyor; the belt starts; numbered pins name the station's parts as the band's slides",
      "rationale": "One sketchable image answers the band question directly, and its parts (rails, clamp, shield, gate, work order, v1) map one-to-one onto the band, so the agenda lives inside the picture instead of a card grid.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "custom:numbered-pins"], "composition": "custom:station-on-belt", "animation": "custom:clamp-in",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Drill rampage tamed", "metaphor": "runaway tool caught by a factory cell",
      "mechanics": "A drill tears loose across the stage drilling holes in pull requests until a cage drops, rails lock it and it settles onto a belt",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "superposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "power tool mounted in a production station",
    "mapping": [
      { "source": "hand-held power drill", "target": "a coding agent used interactively" },
      { "source": "conveyor rails", "target": "GitHub Actions CI/CD the team already runs" },
      { "source": "clamp that fits any drill", "target": "the workflow's choice of engine" },
      { "source": "blast shield", "target": "the sandboxed, firewalled agent run" },
      { "source": "exit gate", "target": "safe outputs: only declared writes, applied by a separate job" },
      { "source": "work order", "target": "the prompt that defines the job" }
    ],
    "mechanics": [
      "transition: the loose drill swings into the clamp and bolts appear",
      "animation: the belt starts and PRs turn green after the exit gate",
      "composition: numbered pins attach the band's slides to station parts"
    ]
  },
  "layout": "custom: one mounted tool over a full-width belt with pinned callouts",
  "interaction": "None beyond Next and Back, which clamp the drill and pin the band map.",
  "band": { "id": "process", "role": "opens the Agents are Power Tools band with its question and a map of its slides" },
  "reconsider": ["Reopen if the band's slides change order or the safe-outputs model changes."],
  "spatial": {
    "candidate": false,
    "reason": "A mount could be shown by orbiting the station, but the clamp, drill and belt already sit in one side-on plane with nothing concealed, so 3D would cost time without revealing a part."
  },
  "visualization": {
    "engines": { "considered": ["hierarchy", "flow"], "reason": "The idea is one tool mounted in a line. There are no weights or volumes, so a tree or ribbon would replace the physical act of clamping with boxes. The mounted drill is drawn directly." },
    "takeaway": "Workflows turn a hand-held agent into a guarded station on the line you already run.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: conceptual illustration.",
    "intent": ["hierarchy"],
    "patterns": ["journey"],
    "inventory": "Neighbours: #automation-ci-cd and #safety-and-control are diagrams; #factory-metaphor zooms drill to factory. This opener is the only mounted-tool station."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 3, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 2, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the clamp-in the band question has no visual answer and the agenda reverts to cards.",
      "substitution": "PASS: shield and exit gate are specific to gh-aw's sandbox and safe outputs.",
      "causality": "PASS: no causal or numeric claim; output PRs still go to review.",
      "diversity": "PASS: only mounted-tool station in the deck.",
      "encoding": "PASS: no data encoded; colour marks reviewed-ready PRs and the band accent."
    }
  }
}
```
