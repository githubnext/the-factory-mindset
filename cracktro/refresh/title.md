---
name: cracktro-refresh-title
description: Story dossier for the title slide "Stop hand-typing changes. Build the factory that ships them." (The factory mindset); conceptual, no measured data to refresh.
---

# Refresh "Stop hand-typing changes. Build the factory that ships them."

Conceptual title slide. It shows no data values, so there is nothing to recompute. Recheck only that the talk title
("The factory mindset", also the layout's `social-title`), the GitHub Universe hero assets (ducky/Mona tile shapes and
`assets/universe-mona.webp`) and the action line still match `.github/cracktro.md` and `cracktro/slides/factory-mindset.md`.

## Story

```json story
{
  "id": "title",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["The Factory Mindset.pptx title slide", ".github/cracktro.md social-description", "cracktro/slides/factory-mindset.md"],
    "problem": "A title that only names the topic and shows event branding gives the audience no point of view before the talk starts.",
    "outcome": "Viewers see the whole talk in one picture while the title is up: intent goes in, a pull-request gate checks it, merged features come out.",
    "mechanism": "Agentic workflows turn stated intent into pull requests that pass checks and review before a person merges them.",
    "beneficiaries": "Developers and engineering leaders at GitHub Universe deciding whether to build software factories.",
    "success": ["A viewer can sketch cards, gate and duck pile after the talk", "A viewer can repeat the action line"],
    "questions": ["What does the factory mindset change about how I ship?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Remade from a topic wordmark over the event's streaming tile hero into an action line over a conveyor that turns intent cards into merged ducky/Mona features" }
    ]
  },
  "evidence": [
    { "id": "ev-social", "level": "context", "claim": "The talk's message: stop manually translating intent into code; engineer processes that create trusted features.", "source": ".github/cracktro.md:7" },
    { "id": "ev-review", "level": "mechanism", "claim": "Agent work reaches people as pull requests that pass checks and review before merge.", "source": "cracktro/slides/ready-for-review.md:1" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "Stop hand-typing changes: build the factory that turns intent into reviewed, merged features.",
    "structure": "in-medias-res",
    "techniques": ["extended-metaphor", "motif", "specificity"],
    "limits": ["Conceptual picture, not data: card labels are example intents and tile counts are drawing choices", "A person still reviews and merges at the gate"],
    "beats": [
      { "assertion": "The talk is the factory mindset: stop hand-typing changes and build the factory that ships them.", "visual": "Wordmark assembles letter by letter; the action line rises under it.", "evidence": ["ev-social"] },
      { "assertion": "Intent goes through a pull-request gate and comes out as merged features.", "visual": "Mona watches from the left as intent cards ride the belt into a gate with checks, review and merge lamps that light in order. A stationary wall of ducky/Mona silhouettes represents merged features; the hold shows the next card past checks and review, waiting on merge.", "evidence": ["ev-review", "ev-social"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Wordmark over event hero", "metaphor": "none",
      "mechanics": "Keep the Universe tile hero and add the action line under the wordmark",
      "scores": { "intent": 1, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "big-number"], "composition": "superposed", "animation": "staged-transition",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 2, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Tessellation factory line", "metaphor": "conveyor through a review gate",
      "mechanics": "Intent cards on a belt enter a pull-request gate; checks, review and merge lamps light; a stationary wall of ducky and Mona tiles represents the merged output",
      "rationale": "It keeps the GitHub Universe hero (tiles, Mona, wordmark) but makes the tiles the factory's output, so the branding itself carries the thesis; the gate names the trust step the audience already knows.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration"], "composition": "single", "animation": "staged-transition",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Keyboard buried by ducks", "metaphor": "hand-typing versus the plant",
      "mechanics": "A lone keyboard types one tile at a time while a factory beside it floods the stage with merged ducky tiles",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "juxtaposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "conveyor through a review gate",
    "mapping": [
      { "source": "card on the belt", "target": "a stated intent such as an issue or request" },
      { "source": "gate with checks, review and merge lamps", "target": "the pull request with CI checks, review and merge" },
      { "source": "a wall of ducky and Mona tiles", "target": "merged features shipped by the process" },
      { "source": "moving belt", "target": "a repeatable process that keeps running without hand-typing" }
    ],
    "mechanics": [
      "animation: cards ride the belt and vanish into the gate as lamps light in turn",
      "composition: Mona and intent on the left, gate in the centre, stationary output wall on the right",
      "typography: the action line sits under the talk-title wordmark"
    ]
  },
  "layout": "Transform pipeline",
  "interaction": "None; Next goes to the next slide.",
  "band": { "id": "intro", "role": "opens the talk with its title and point of view" },
  "reconsider": ["Reopen if the talk title, event branding or the human review step changes."],
  "spatial": {
    "candidate": false,
    "reason": "Large type and the line behind it must read immediately from the back of the room. A 3D scene would compete with the title and hides nothing worth revealing."
  },
  "visualization": {
    "engines": { "considered": ["flow"], "reason": "The title states a direction, intent in and merged features out, with no quantity to lay out. A flow engine would add data semantics to an opening image." },
    "takeaway": "Build the factory that turns intent into reviewed, merged features instead of hand-typing changes.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: conceptual illustration.",
    "intent": ["flow"],
    "patterns": ["transformation"],
    "inventory": "Neighbours: the next slides are a phone session and a prompt; #factory-definition and #factory-metaphor reuse the factory motif with different stations and a zoom."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 2, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 3, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the gate the tiles revert to event branding with no link to reviewed work.",
      "substitution": "PASS: the PR gate with checks, review and merge and the Universe tiles are specific to this talk and event.",
      "causality": "PASS: no causal or numeric claim; the intent labels are examples.",
      "diversity": "PASS: only title slide; the factory motif returns later with a different composition.",
      "encoding": "PASS: no data is encoded; tile count is a drawing choice."
    }
  }
}
```
