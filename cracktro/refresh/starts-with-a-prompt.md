---
name: cracktro-refresh-starts-with-a-prompt
description: Story dossier for "Every factory starts as a prompt you stop retyping."; conceptual, no measured data to refresh.
---

# Refresh "Every factory starts as a prompt you stop retyping."

Conceptual slide. It shows no data values, so there is nothing to recompute. Recheck only that gh-aw still documents
`skills:` frontmatter (installed in the activation job before the agent runs) and `create-pull-request` safe outputs,
and that the cracktro skill still ships `SKILL.md` with `name` and `description` frontmatter. The retyped copies, the
workflow file `.github/workflows/refresh-deck.md` and its weekly cadence are illustrative and labelled so on stage.

## Story

```json story
{
  "id": "starts-with-a-prompt",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["User request 'Add a slide on how the factory is built' (the prompt shown on stage)", "cracktro/slides/starts-with-a-prompt.md", "Rank review 2026-12-21: transformation fix"],
    "problem": "Viewers think a software factory is a platform project they must design up front, not something that grows out of chat they already do.",
    "outcome": "Viewers recognise the prompt they keep retyping as the seed of a factory and know the two moves: harden it into a skill, then schedule it.",
    "mechanism": "A chat prompt that works is captured as an agent skill (SKILL.md plus scripts and guides); an agentic workflow installs that skill through skills: frontmatter, runs on a trigger and may only open a pull request through safe outputs.",
    "beneficiaries": "Developers and engineering leaders who already use Copilot chat and GitHub Actions.",
    "success": ["A viewer can sketch the bubble hardening into a bolted SKILL.md card", "A viewer can name skills:, schedule and the pull request as the three parts that make it a factory"],
    "questions": ["Where does a factory start?", "How does a chat become repeatable?", "Who types the prompt once it is automated?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Three side-by-side panels (chat, skill, workflow) remade as one object transforming in place: bubble, hardened SKILL.md, part bolted onto a weekly clock emitting a PR" }
    ]
  },
  "evidence": [
    { "id": "ev-prompt", "level": "context", "claim": "This slide was produced from the chat request 'Add a slide on how the factory is built'.", "source": "cracktro/slides/starts-with-a-prompt.md:1" },
    { "id": "ev-skill", "level": "mechanism", "claim": "The deck is built by the cracktro agent skill, a SKILL.md with scripts, checks and guides, pinned per release.", "source": ".github/cracktro.md:1" },
    { "id": "ev-skills-fm", "level": "mechanism", "claim": "gh-aw frontmatter skills: installs skills in the activation job before the agent runs.", "source": "github/gh-aw docs/src/content/docs/reference/frontmatter.md L350-L356 @030f5fb" },
    { "id": "ev-safe", "level": "mechanism", "claim": "The agent cannot write directly; a create-pull-request safe output opens a PR that a person reviews.", "source": "cracktro/slides/safety-and-control.md:1" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "A factory starts as a chat prompt you notice you are retyping: harden it into a skill anyone can load, then bolt it to a scheduled workflow that ends in a pull request you review.",
    "structure": "tension",
    "techniques": ["extended-metaphor", "foreshadowing"],
    "limits": ["Conceptual picture: retyped copies, weekly cadence and the workflow file are illustrative", "A person still reviews every pull request the workflow opens"],
    "beats": [
      { "assertion": "Every factory starts as a prompt you keep retyping.", "visual": "The real chat bubble and two dashed copies labelled Week 1-3.", "evidence": ["ev-prompt"] },
      { "assertion": "Capturing what worked as a skill makes it reusable by anyone or any agent.", "visual": "The copies collapse into one bubble that hardens into a bolted SKILL.md card.", "evidence": ["ev-skill"] },
      { "assertion": "An agentic workflow bolts that skill to a schedule and can only hand back a pull request.", "visual": "A skills: coupling joins the card to a weekly clock; a PR slides down a safe-outputs chute into a review tray.", "evidence": ["ev-skills-fm", "ev-safe"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Three panels", "metaphor": "none",
      "mechanics": "Chat, skill folder and workflow file side by side, joined by Reuse and Automate arrows",
      "scores": { "intent": 3, "mapping": 1, "evidence": 3, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["flow-diagram", "code-listing"], "composition": "sequential", "animation": "progressive-reveal",
        "scores": { "perception": 2, "accuracy": 3, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Bubble hardens and gets bolted to a clock", "metaphor": "soft speech turned into a machined part on a clockwork machine",
      "mechanics": "Retyped bubbles collapse into one that hardens into SKILL.md; a skills: coupling bolts it to a weekly clock whose hand drops PRs down a chute into a review tray",
      "rationale": "One object changes state in place, so the audience watches reuse and automation happen to the same prompt; the clock and chute map exactly onto schedule and safe outputs, and it differs from the deck's belts, drill and press by using a clock and a chute instead of a conveyor.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 3, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["custom:morph-transformation", "custom:clockwork-machine", "code-listing"], "composition": "custom:transformation-in-place", "animation": "custom:state-morph",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Prompt fossil", "metaphor": "a chat message cooling from lava into a cast mould that stamps PRs",
      "mechanics": "A glowing chat message cools and cracks into a mould; a weekly hammer strikes it and PRs pop out",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "superposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "soft speech turned into a machined part on a clockwork machine",
    "mapping": [
      { "source": "soft speech bubble retyped each week", "target": "a one-off chat prompt" },
      { "source": "bubble hardened into a bolted card", "target": "SKILL.md: a reusable agent skill" },
      { "source": "coupling bolts", "target": "the workflow's skills: frontmatter" },
      { "source": "weekly clock hand", "target": "on: schedule trigger" },
      { "source": "chute into a review tray", "target": "create-pull-request safe output and human review" }
    ],
    "mechanics": [
      "transition: copies collapse and the bubble's corners square while bolts pop in",
      "animation: the clock hand sweeps on the deck clock and drops a PR each turn",
      "composition: frontmatter keys label the machine's parts directly"
    ]
  },
  "layout": "custom: one object transforming left, machine bolted on to the right",
  "interaction": "None beyond Next and Back, which harden the bubble and then bolt it to the clock.",
  "band": { "id": "process", "role": "the work-order pin of the band: shows where a workflow's prompt comes from" },
  "reconsider": ["Reopen if gh-aw renames skills: frontmatter or safe outputs, or if the deck refresh workflow ships for real (then cite it instead of the illustrative file)."],
  "spatial": {
    "candidate": false,
    "reason": "The same object keeps its place while its outline and label change. Its text must stay readable throughout, which favours a flat front view."
  },
  "visualization": {
    "engines": { "considered": ["flow"], "reason": "One prompt changes form over time; there is no split, merge or quantity. A flow diagram would show three separate nodes and lose the identity of the object that hardens." },
    "takeaway": "A factory is a prompt you stopped retyping: skill first, then schedule, ending in a reviewed PR.",
    "audience": "Universe mainstage developers and leaders who know PRs, Actions and Copilot chat but not gh-aw internals.",
    "data": "None: conceptual illustration with real prompt and skill names.",
    "intent": ["flow"],
    "patterns": ["transformation"],
    "inventory": "Neighbours: #process has a drill on a PR belt, #title intent cards through a gate, #workflow-spark pipes, #factory-mindset a press. This slide is the only in-place morph and the only clock-and-chute."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 3, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 3, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the morph the reuse step is a second panel, the template the review rejected.",
      "substitution": "PASS: skills:, schedule and create-pull-request label the exact gh-aw parts.",
      "causality": "PASS: no causal or numeric claim; output PRs still go to review.",
      "diversity": "PASS: no belt, drill, press, gate or pipes; clock and chute are unique in the deck.",
      "encoding": "PASS: no data encoded; blue marks the skill, green the scheduled output."
    }
  }
}
```
