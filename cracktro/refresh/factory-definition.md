---
name: cracktro-refresh-factory-definition
description: Recheck the "Humans set intent and sign off; agents do the work in between." definition slide against the talk's definition and the gh-aw review model.
---

# Refresh "Humans set intent and sign off; agents do the work in between."

Conceptual diagram, no measured values. The conveyor, its four stations and the shipped stack are illustrative;
nothing on stage is a number to refresh. Recheck the wording if the talk's definition of a software factory or the
gh-aw review model changes.

## Sources

- The talk's definition slide ("The Factory Mindset.pptx", user-supplied brief): "A software factory is made of
  human agent processes."
- [Safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/): the agent job runs read-only and a separate
  job turns its output into declared writes such as a pull request, which people then review and merge.

## Update and validate

If the definition or the station split changes, update `STATIONS`-related labels, the step descriptions (`SAY`) and
notes in `cracktro/deck/factory-definition.js`, and `cracktro/slides/factory-definition.md` (Summary, Captions,
Steps) together.

```sh
node --check cracktro/deck/factory-definition.js
node .agents/skills/cracktro/card/finish.mjs factory-definition --shared --story cracktro/refresh/factory-definition.md
```

## Story

```json story
{
  "id": "factory-definition",
  "workflows": ["software-factory-definition"],
  "status": "illustrative",
  "intent": {
    "source": "inferred",
    "provenance": ["The Factory Mindset.pptx definition slide", "https://github.github.com/gh-aw/reference/safe-outputs/"],
    "problem": "After hearing that agents are power tools, the audience still pictures either a lone developer with a tool or agents running everything unattended.",
    "outcome": "Viewers can say where people sit in a software factory: deciding intent and signing off, with agents doing the repeatable work in between.",
    "mechanism": "A process strings stations together: a person states intent, agents draft and check a pull request, and a person reviews it before it ships.",
    "beneficiaries": "Developers and engineering leaders deciding how to put agents into their delivery process.",
    "success": ["Viewers can name the two human stations and the agent stations between them after the slide."],
    "questions": ["Is a software factory just more agents?", "Where do people stay in the loop?"],
    "evolution": [{"when": "2026-12-21", "change": "Remade from a four-box dashed loop into a factory-floor conveyor with human bookends."}]
  },
  "evidence": [
    {"id": "definition", "level": "context", "claim": "The talk defines a software factory as made of human agent processes.", "source": "The Factory Mindset.pptx definition slide (user-supplied brief)"},
    {"id": "review", "level": "mechanism", "claim": "gh-aw agents run read-only; a separate safe-outputs job opens the pull request; human sign-off is this factory definition's rule, since safe outputs can also be configured to merge.", "source": "https://github.github.com/gh-aw/reference/safe-outputs/"}
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "In a software factory humans set intent and sign off, and agents do the repeatable drafting and checking in between.",
    "structure": "recognition",
    "techniques": ["extended-metaphor", "specificity", "juxtaposition"],
    "limits": ["Illustrative line, not a measured process; real factories add more stations and send work back.", "Two agent stations stand for any number of agent steps."],
    "beats": [
      {"assertion": "Humans set intent.", "evidence": ["definition"], "visual": "A person drops an intent card onto the conveyor; agent arms and inspector are dimmed down the line."},
      {"assertion": "Agents do the work in between.", "evidence": ["definition", "review"], "visual": "The belt indexes; two Copilot arms dip to draft a PR and add a green check."},
      {"assertion": "Humans sign off before anything ships.", "evidence": ["review"], "visual": "The human inspector stamps each PR reviewed and it rolls onto the shipped stack."}
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Four-station loop", "metaphor": "none",
      "mechanics": "A dashed loop of four boxes (intent, draft, check, review) with person and agent icons and a token going round.",
      "scores": {"intent": 2, "mapping": 2, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3},
      "visual": {"techniques": ["flow-diagram"], "composition": "single", "animation": "outcome-loop", "scores": {"perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3}}
    },
    {
      "stars": 9, "name": "Human-bookended conveyor", "metaphor": "factory floor conveyor with robot arms and a human inspector",
      "mechanics": "A person drops intent cards on a belt, two Copilot robot arms draft and check them, a human inspector stamps them reviewed and they roll onto a shipped stack; braces name the owners.",
      "selected": true,
      "rationale": "Beats the four-box loop because who stands where on the line is the definition itself, readable as a thumbnail; beats the relay race because a production line matches the factory language of the talk.",
      "scores": {"intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 2, "feasibility": 3},
      "visual": {"techniques": ["illustration", "flow-diagram"], "composition": "single", "animation": "outcome-loop", "scores": {"perception": 3, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 2, "performance": 3}}
    },
    {
      "stars": 11, "name": "Relay race", "metaphor": "relay race",
      "mechanics": "A human runner hands the baton to agent runners who pass it on to a human anchor who crosses the finish line.",
      "scores": {"intent": 2, "mapping": 2, "evidence": 1, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2},
      "visual": {"techniques": ["illustration"], "composition": "single", "animation": "staged-transition", "scores": {"perception": 2, "accuracy": 1, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2}}
    }
  ],
  "metaphor": {
    "world": "factory floor conveyor with robot arms and a human inspector",
    "mapping": [
      {"source": "operator dropping a card on the belt", "target": "a person stating intent"},
      {"source": "robot arms on the gantry", "target": "agents drafting and checking a pull request"},
      {"source": "inspector's reviewed stamp", "target": "human code review and sign-off"},
      {"source": "shipped stack", "target": "reviewed features delivered"}
    ],
    "mechanics": ["animation: the belt indexes station to station while arms and stamp dip", "revelation: each step lights the next owner and its brace", "composition: humans at both ends, agents in the middle"]
  },
  "layout": "Physical metaphor on canvas",
  "interaction": "none",
  "band": {"id": "definition", "role": "Define the software factory after the Agents are Power Tools band, before #review-the-process transforms an existing process."},
  "spatial": {
    "candidate": false,
    "reason": "The argument is order: person, agents, person. A side-on belt preserves that left-to-right order, while perspective would make one of the two people look less important."
  },
  "visualization": {
    "engines": { "considered": ["flow"], "reason": "The definition concerns who holds each station, not how much work passes. A flow layout would need volumes that do not exist and would push the people at both ends into labels." },
    "takeaway": "People own intent and sign-off; agents do the repeatable work between them.",
    "audience": "Universe developers and engineering leaders who know PRs and review, not gh-aw internals.",
    "data": "None; conceptual definition only.",
    "intent": ["flow"],
    "patterns": ["reveal"],
    "inventory": "#factory-metaphor uses machine tools stamping PRs on a belt with no people; this slide is about where the people stand on the line."
  },
  "review": {
    "stage": "plan", "reviewer": "self",
    "scores": {"intent": 3, "mechanism": 2, "grounding": 2, "significance": 2, "metaphor": 3, "delight": 2, "visual": 3, "originality": 2, "honesty": 3, "coherence": 3},
    "tests": {
      "removal": "Without the human bookends the belt is just automation; their positions carry the definition.",
      "substitution": "A loop diagram states it but does not show people physically at both ends of the work.",
      "causality": "No impact claimed; the slide shows roles in a process only.",
      "diversity": "Loop diagram, conveyor and relay race are three different mechanics.",
      "encoding": "Position and colour encode ownership (purple people at the ends, blue agents between); no quantities are drawn."
    }
  },
  "reconsider": ["The talk's definition changes.", "The deck adds a slide showing agents also reviewing, which would change the sign-off station."]
}
```
