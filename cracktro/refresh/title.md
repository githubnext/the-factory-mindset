---
name: cracktro-refresh-title
description: Story dossier for the title slide "Turn intent into reviewed changes. Build the factory." (The factory mindset); conceptual, no measured data to refresh.
---

# Refresh "Turn intent into reviewed changes. Build the factory."

Conceptual title slide. It shows no data values, so there is nothing to recompute. Recheck only that the talk title
("The factory mindset", also the layout's `social-title`), the event marks and the action line still match `.github/cracktro.md` and `cracktro/slides/factory-mindset.md`.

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
    "outcome": "Viewers see the whole talk in one picture while the title is up: intent goes in, a pull-request gate checks it, a merged change comes out.",
    "mechanism": "Agentic workflows turn stated intent into pull requests that pass checks and review before a person merges them.",
    "beneficiaries": "Developers and engineering leaders at GitHub Universe deciding whether to build software factories.",
    "success": ["A viewer can sketch the factory, its door and its pull-request gate after the talk", "A viewer can repeat the action line"],
    "questions": ["What does the factory mindset change about how I ship?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Remade from a topic wordmark over the event's streaming tile hero into an action line over a conveyor that turns intent cards into merged ducky/Mona features" },
      { "when": "2026-12-29", "change": "Recomposed as one oversized factory silhouette: one intent card in, a dominant pull-request gate, one merged change out; stacked cards and inner copy removed" },
      { "when": "2026-12-29", "change": "Slab under the belt, second chimney, shutter, inner arrow and oversized smoke removed; the gate now fills most of the building; the card goes in ragged and comes out crisp" }
    ]
  },
  "evidence": [
    { "id": "ev-social", "level": "context", "claim": "The talk's message: stop manually translating intent into code; engineer processes that create trusted features.", "source": ".github/cracktro.md:7" },
    { "id": "ev-review", "level": "mechanism", "claim": "Agent work reaches people as pull requests that pass checks and review before merge.", "source": "cracktro/slides/ready-for-review.md:1" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "Turn intent into reviewed changes: build the factory.",
    "structure": "in-medias-res",
    "techniques": ["extended-metaphor", "motif", "specificity"],
    "limits": ["Conceptual picture, not data: one card in and one card out is a drawing choice, not a ratio", "A person still reviews and merges at the gate"],
    "beats": [
      { "assertion": "The talk is the factory mindset: turn intent into reviewed changes by building the factory.", "visual": "Wordmark assembles letter by letter; the action line rises under it.", "evidence": ["ev-social"] },
      { "assertion": "Intent goes through a pull-request gate and comes out as a merged change.", "visual": "A ragged Intent card rides the belt through the door of a black factory silhouette. A person stands in the pull-request gate that fills most of the building. Checks light, the person raises a green approval, and only then does the card go crisp; it leaves on the right as one green Merged card; the hold shows the next intent in the doorway.", "evidence": ["ev-review", "ev-social"] }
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
      "stars": 9, "selected": true, "name": "One factory, one gate", "metaphor": "factory with a review gate",
      "mechanics": "One ragged intent card enters a factory and stops at a person in a large pull-request gate; checks pass, the person raises an approval, the card goes crisp; one merged change leaves on the same belt",
      "rationale": "A single oversized shape reads from the back row and in a photograph; the gate is the only saturated part of the building, so the trust step the audience already knows is what they remember.",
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
    "world": "factory with a review gate",
    "mapping": [
      { "source": "ragged card on the belt", "target": "a rough stated intent such as an issue or request" },
      { "source": "gate with a checks light and a person holding up an approval", "target": "the pull request with CI checks and human review before merge" },
      { "source": "crisp green card leaving the building", "target": "a merged change shipped by the process" },
      { "source": "moving belt", "target": "a repeatable process that keeps running without hand-typing" }
    ],
    "mechanics": [
      "animation: the card rides the belt through the building and loses its ragged edge when the reviewer raises the approval",
      "composition: door on the left, a gate that fills most of the building, merged change outside on the right, all on one belt",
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
    "engines": { "considered": ["flow"], "reason": "The title states a direction, intent in and a merged change out, with no quantity to lay out. A flow engine would add data semantics to an opening image." },
    "takeaway": "Build the factory that turns intent into reviewed changes.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: conceptual illustration.",
    "intent": ["flow"],
    "patterns": ["transformation"],
    "inventory": "Neighbours: the next slides are a phone session and a prompt; #factory-definition and #factory-metaphor reuse the factory motif; the finale draws an outlined plant with windows, this one a solid silhouette."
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
