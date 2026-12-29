---
name: cracktro-refresh-starts-with-a-prompt
description: Story dossier for "Every factory starts as a prompt you stop retyping."; conceptual, no measured data to refresh.
---

# Refresh "Every factory starts as a prompt you stop retyping."

Conceptual slide. It shows no data values, so there is nothing to recompute. Recheck only that gh-aw still documents
`skills:` frontmatter (installed in the activation job before the agent runs) and `create-pull-request` safe outputs,
and that the cracktro skill still ships `SKILL.md` with `name` and `description` frontmatter. The retyped copies and the
weekly machine are illustrative and labelled so on stage; the example file `.github/workflows/refresh-deck.md` is only in the notes.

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
    "success": ["A viewer can sketch the pile of bubbles, the SKILL.md plate and the clock machine", "A viewer can name skills:, schedule and the pull request as the three parts that make it a factory"],
    "questions": ["Where does a factory start?", "How does a chat become repeatable?", "Who types the prompt once it is automated?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Three side-by-side panels (chat, skill, workflow) remade as one object transforming in place: bubble, hardened SKILL.md, part bolted onto a weekly clock emitting a PR" },
      { "when": "2026-12-29", "change": "Made the retyping physical: identical bubbles drop into a slumping pile, a press squashes it into the SKILL.md plate, and the plate drops into a much larger clock machine; file path, repository name, loader list and safe-output labels moved to the notes" },
      { "when": "2026-12-29", "change": "The clock hand stops and rests on Monday; one pull request per full turn, labelled week 1 and week 2; crushed bubbles stay visible under the plate" }
    ]
  },
  "evidence": [
    { "id": "ev-prompt", "level": "context", "claim": "This slide was produced from the chat request 'Add a slide on how the factory is built'.", "source": "user request, quoted in intent.provenance" },
    { "id": "ev-skill", "level": "mechanism", "claim": "The deck is built by the cracktro agent skill, a SKILL.md with scripts, checks and guides, pinned per release.", "source": ".github/cracktro.md:1" },
    { "id": "ev-skills-fm", "level": "mechanism", "claim": "gh-aw frontmatter skills: installs skills in the activation job before the agent runs.", "source": "github/gh-aw docs/src/content/docs/reference/frontmatter.md L350-L356 @030f5fb" },
    { "id": "ev-safe", "level": "mechanism", "claim": "The agent cannot write directly; a create-pull-request safe output opens a PR that a person reviews.", "source": "https://github.github.com/gh-aw/reference/safe-outputs/" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "A factory starts as a chat prompt you notice you are retyping: harden it into a skill anyone can reuse, then bolt it to a scheduled workflow that ends in a pull request you review.",
    "structure": "tension",
    "techniques": ["extended-metaphor", "foreshadowing"],
    "limits": ["Conceptual picture: retyped copies, weekly cadence and the workflow file are illustrative", "A person still reviews every pull request the workflow opens"],
    "beats": [
      { "assertion": "Every factory starts as a prompt you keep retyping.", "visual": "The same chat bubble drops again and again into a slumping pile; the bottom one is marked the real prompt.", "evidence": ["ev-prompt"] },
      { "assertion": "Capturing what worked as a skill makes it reusable by anyone, including through an agent that supports skills.", "visual": "A press squashes the pile into one bolted SKILL.md plate, with crushed bubbles still under it.", "evidence": ["ev-skill"] },
      { "assertion": "An agentic workflow puts that skill on a schedule and can only hand back a pull request.", "visual": "The plate drops into the skills: slot of a large weekly clock machine; one pull request per full turn, week 1 then week 2, lands on the You review tray and the hand rests on Monday.", "evidence": ["ev-skills-fm", "ev-safe"] }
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
      "stars": 9, "selected": true, "name": "Pile, press and clock machine", "metaphor": "retyped chat pressed into a part for a clockwork machine",
      "mechanics": "Identical bubbles pile up and slump; a press squashes them into the SKILL.md plate; the plate drops into a weekly clock machine that puts out one PR each Monday onto a review tray",
      "rationale": "One object changes state in place, so the audience watches reuse and automation happen to the same prompt; the growing pile makes the cost of retyping visible, and the slot, clock and tray map onto skills:, schedule and the reviewed pull request.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 3, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["custom:morph-transformation", "custom:clockwork-machine", "illustration"], "composition": "custom:transformation-in-place", "animation": "custom:state-morph",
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
    "world": "retyped chat pressed into a part for a clockwork machine",
    "mapping": [
      { "source": "identical speech bubbles in a slumping pile", "target": "a one-off chat prompt you keep retyping" },
      { "source": "the pile pressed into a bolted plate", "target": "SKILL.md: a reusable agent skill" },
      { "source": "slot in the top of the machine", "target": "the workflow's skills: frontmatter" },
      { "source": "weekly clock hand", "target": "on: schedule trigger" },
      { "source": "card landing on the review tray", "target": "create-pull-request safe output and human review" }
    ],
    "mechanics": [
      "transition: the press squashes the pile to the plate's height, then lifts as the bolts pop in",
      "animation: the clock hand sweeps one full turn per week, stops on Monday while that week's PR drops, and rests there after week 2",
      "composition: only two frontmatter keys label the machine, skills: at the slot and on: schedule: weekly under the clock"
    ]
  },
  "layout": "custom: one large object transforming in place, one caption on the left",
  "interaction": "None beyond Next and Back, which press the pile into the plate and then drop it into the machine.",
  "band": { "id": "process", "role": "the work-order pin of the band: shows where a workflow's prompt comes from" },
  "reconsider": ["Reopen if gh-aw renames skills: frontmatter or safe outputs, or if the deck refresh workflow ships for real (then cite it instead of the illustrative file)."],
  "spatial": {
    "candidate": false,
    "reason": "One object changes form in the same place. Its text must stay readable throughout, which favours a flat front view."
  },
  "visualization": {
    "engines": { "considered": ["flow"], "reason": "One prompt changes form over time; there is no split, merge or quantity. A flow diagram would show three separate nodes and lose the identity of the object that is pressed." },
    "takeaway": "A factory is a prompt you stopped retyping: skill first, then schedule, ending in a reviewed PR.",
    "audience": "Universe mainstage developers and leaders who know PRs, Actions and Copilot chat but not gh-aw internals.",
    "data": "None: conceptual illustration with real prompt and skill names.",
    "intent": ["flow"],
    "patterns": ["transformation"],
    "inventory": "Neighbours: #process has a drill on a PR belt, #title intent cards through a gate, #workflow-spark pipes, #factory-mindset a press. This slide is the only pile of repeated prompts and the only clock machine."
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
