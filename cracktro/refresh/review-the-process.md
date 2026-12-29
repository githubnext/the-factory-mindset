---
name: cracktro-refresh-review-the-process
description: Story dossier for the "Don't replace your process. Weave agents into it." band opener; conceptual, no measured data to refresh.
---

# Refresh "Don't replace your process. Weave agents into it."

Conceptual band opener. It shows no data values, so there is nothing to recompute. Recheck only that the loom's
labelled processes still match the talk (chat prompts, review, triage, docs, releases), that review is still the band's
worked example, and that the band's slides (`ready-for-review`, `feedback-loops`, `aspire-qa-loops`,
`trust-your-process`) still follow it.

## Story

```json story
{
  "id": "review-the-process",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["Band header 'Transform your process' (kicker 'Replacing to weaving', subtitle 'Start from where you are. Weave agents into your existing process.', question 'Where do agents fit into the processes you already run?')", "cracktro/slides/ready-for-review.md", "cracktro/slides/trust-your-process.md"],
    "problem": "Viewers assume adopting agents means replacing the processes they already run with a new agent pipeline.",
    "outcome": "Viewers hold one image for the band: their existing processes stay on the loom and an agent thread is woven into them, starting with review.",
    "mechanism": "Reuse the prompt already typed in chat as an automated agent step inside existing processes, beginning with pull request review.",
    "beneficiaries": "Developers and engineering leaders who run review, triage, docs and releases on GitHub and are weighing agents.",
    "success": ["A viewer can sketch a loom with one green thread woven through the review threads", "A viewer can say why the band starts from review"],
    "questions": ["Where do agents fit into the processes you already run?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Runtime band header with a four-card agenda remade as an authored loom illustration" }
    ]
  },
  "evidence": [
    { "id": "ev-ready", "level": "mechanism", "claim": "Agents review a pull request before humans see it; ready for review is the hand-off.", "source": "cracktro/slides/ready-for-review.md:1" },
    { "id": "ev-loops", "level": "mechanism", "claim": "Closing the feedback loop keeps agent work converging on intent.", "source": "cracktro/slides/feedback-loops.md:1" },
    { "id": "ev-trust", "level": "mechanism", "claim": "Checks added to the existing process build enough trust for a quick human skim.", "source": "cracktro/slides/trust-your-process.md:1" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "Don't replace your process; weave agents into it. Your processes are the warp and stay put; start with review, then the same weave reaches triage, docs and releases.",
    "structure": "tension",
    "techniques": ["extended-metaphor", "foreshadowing"],
    "limits": ["Conceptual picture, not data: thread counts and row counts are drawing choices", "Weaving into review does not remove the human reviewer"],
    "beats": [
      { "assertion": "The processes you already run are the warp, and your team has already woven cloth on it.", "visual": "A loom of five labelled warp bundles with grey cloth at the fell line.", "evidence": ["ev-ready"] },
      { "assertion": "An agent is a new thread in the same cloth, starting from the chat prompt and woven through review.", "visual": "A Copilot shuttle lays a green weft over and under chat and review; review is ringed.", "evidence": ["ev-ready", "ev-loops"] },
      { "assertion": "The same weave reaches the rest of your processes.", "visual": "Dashed green rows continue across triage, docs and releases; the band question appears.", "evidence": ["ev-trust"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Four-card agenda", "metaphor": "none",
      "mechanics": "Title, subtitle and four cards for the band's slides",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["custom:card-grid"], "composition": "panels", "animation": "staged-transition",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Loom weave", "metaphor": "weaving a new thread into cloth on an existing loom",
      "mechanics": "A Copilot shuttle lays one green weft over and under the existing process warp, ringing review, then dashed rows extend to the rest",
      "rationale": "Warp versus weft is the exact contrast the band names (replacing to weaving): the warp never moves, and a thread is added to the same cloth. It beats the bulldozer runner-up because it shows the positive move, not only the anti-pattern, and the review ring hands off to the band.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "custom:loom-weave"], "composition": "single", "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Bulldozer versus needle", "metaphor": "demolishing a building versus threading a needle",
      "mechanics": "A bulldozer labelled 'new agent pipeline' flattens a row of process buildings, then rewinds while a needle stitches an agent thread through them instead",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "juxtaposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "weaving a new thread into cloth on an existing loom",
    "mapping": [
      { "source": "warp threads held on the loom", "target": "the processes a team already runs: chat, review, triage, docs, releases" },
      { "source": "cloth already woven", "target": "work the team already does in those processes" },
      { "source": "shuttle", "target": "the agent (Copilot) carrying the thread" },
      { "source": "green weft passing over and under", "target": "an agent step woven into the existing process, not replacing it" },
      { "source": "first rows through review", "target": "review as the worked example of this band" }
    ],
    "mechanics": [
      "animation: the shuttle travels back and forth laying the green thread",
      "composition: the weft goes over and under the same warp, continuing the grey cloth",
      "revelation: dashed rows extend the weave to the other processes with the band question"
    ]
  },
  "layout": "custom: loom across the stage with a side column for warp, weft and the band question",
  "interaction": "None beyond Next and Back, which weave the agent thread and then extend it.",
  "band": { "id": "review", "role": "opens the Transform your process band with its claim and question" },
  "reconsider": ["Reopen if the band stops using review as its worked example or its slides change."],
  "spatial": {
    "candidate": false,
    "reason": "Over-under weaving is genuinely three-dimensional, but the message is that the existing threads stay while one new colour joins them. That is clearest looking straight at the cloth."
  },
  "visualization": {
    "engines": { "considered": ["matrix", "hierarchy"], "reason": "Warp and weft look like a matrix, but crossings hold no values, and the four processes have no additive hierarchy. An engine would add meaning to cells that are only texture." },
    "takeaway": "Keep your processes; weave an agent thread into them, starting with review.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: conceptual illustration.",
    "intent": ["hierarchy"],
    "patterns": ["transformation"],
    "inventory": "Neighbours: #factory-definition before and #ready-for-review after are diagrams; #process is a drill on a belt; #factory-metaphor zooms drill to factory. This is the only textile image."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 2, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 2, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the loom the replacing-to-weaving claim is only a sentence.",
      "substitution": "PASS: warp versus weft is specific to adding into an existing structure rather than replacing it.",
      "causality": "PASS: no causal or numeric claim.",
      "diversity": "PASS: only loom or textile image in the deck.",
      "encoding": "PASS: no data encoded; green marks the agent thread, the band accent marks the heading."
    }
  }
}
```
