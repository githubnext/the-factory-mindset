---
name: cracktro-refresh-the-steady-factory
description: Story dossier for the "Bursts can jam the review queue. A steady tap ships every day." band opener; conceptual, no measured data to refresh.
---

# Refresh "Bursts can jam the review queue. A steady tap ships every day."

Conceptual band opener. It shows no data values, so there is nothing to recompute. Tile counts, slot counts and drip
timing are drawing choices. Recheck only that the band still argues steady, scheduled agents over bursts
(`steady-throughput`, `tortoise-and-hare`, `freight-not-race-cars`, `subscriptions-to-goodness`, `eat-the-toil`).

## Story

```json story
{
  "id": "the-steady-factory",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["Band header 'The Steady Factory' (kicker 'Bursts to subscriptions', subtitle 'Stop chasing bursts. Run slow, steady agents you can predict and manage.', question 'Why do steady, manageable agents beat an uncontrolled swarm?')", "cracktro/slides/steady-throughput.md", "cracktro/slides/tortoise-and-hare.md", "cracktro/slides/subscriptions-to-goodness.md"],
    "problem": "Once checks are trusted, the tempting move is to unleash many agents at once, and viewers do not see that human review is a bottleneck a burst can overwhelm.",
    "outcome": "Viewers hold one image for the band: the same reviewers at the neck of two funnels, jammed by a burst and kept flowing by a steady daily tap.",
    "mechanism": "Scheduled agentic workflows on GitHub Actions run a few agents on a timetable, so pull requests arrive at the rate the team can review instead of all at once.",
    "beneficiaries": "Developers and engineering leaders who review agent pull requests and decide how many agents to run.",
    "success": ["A viewer can sketch the jammed funnel beside the dripping tap", "A viewer can say why steady beats a swarm: the review neck is fixed"],
    "questions": ["Why do steady, manageable agents beat an uncontrolled swarm?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Runtime band header with a five-card agenda grid remade as an authored two-funnel illustration" },
      { "when": "2026-12-29", "change": "Both sides now start with the same agents and the same 21 pull requests in identical tanks, so only the release rate differs; tagged Conceptual, not measured on stage" }
    ]
  },
  "evidence": [
    { "id": "ev-traffic", "level": "context", "claim": "In this deck's own traffic simulation (a model, not field data), metered flow sustains more throughput than unmetered platoons that break down.", "source": "cracktro/slides/steady-throughput.md:1" },
    { "id": "ev-wip", "level": "context", "claim": "DORA guidance: with too much work and too few people, spreading people over many tasks makes tasks take longer; it advises work-in-process limits set by team capacity.", "source": "https://github.com/dora-team/dora.dev/blob/8c9e06600f83981adb75c72e532b9a232f2421fd/hugo/content/capabilities/wip-limits/index.md", "uncertainty": "general guidance on team work; it does not measure pull request review queues" },
    { "id": "ev-subs", "level": "mechanism", "claim": "Scheduled agentic workflows deliver small, regular improvements instead of one giant pull request.", "source": "cracktro/slides/subscriptions-to-goodness.md:1" }
  ],
  "narrative": {
    "patterns": ["trade-off"],
    "thesis": "Review capacity is limited: a burst of agent pull requests can jam it, while a daily flow sized to the reviewers is easier to keep up with. In this picture the burst ships one and the tap ships seven.",
    "structure": "parallel",
    "techniques": ["extended-metaphor", "juxtaposition", "foreshadowing"],
    "limits": ["Conceptual picture, not data: tile counts, slots and drip rate are drawing choices", "Real review capacity varies by team and pull request size", "Illustration with stated assumptions. The 1 versus 7 merged assumes conflicts and rework slow the burst; review capacity alone would not produce that gap", "ev-wip is guidance about team work in process; it does not measure agent pull requests or review queues"],
    "beats": [
      { "assertion": "Burst or tap, the same pull requests reach the same reviewers.", "visual": "Two identical funnels whose necks are flanked by the same reviewer icons; above each, the same three agents and the same tank of 21 pull requests.", "evidence": ["ev-wip"] },
      { "assertion": "In this picture a burst wedges the neck and the overflow goes stale.", "visual": "The left tank floor slides open; tiles jam crosswise in the neck, heap up and spill pink onto the floor; one ships.", "evidence": ["ev-traffic", "ev-wip"] },
      { "assertion": "In this picture a steady tap ships one a day.", "visual": "The tap opens; seven tiles pass the right neck one at a time and land green Monday to Sunday; fourteen wait in the tank.", "evidence": ["ev-subs", "ev-traffic"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Five-card agenda", "metaphor": "none",
      "mechanics": "Title, question and a grid of the band's five slide cards",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["custom:card-grid"], "composition": "panels", "animation": "staged-transition",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 7, "name": "Metered on-ramp", "metaphor": "ramp signal holding an orderly queue beside a jammed gate",
      "mechanics": "A single on-ramp light releases one car at a time while a swarm piles at a closed gate",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["illustration"], "composition": "juxtaposed", "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 2, "memorability": 2, "accessibility": 2, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Two funnels, one review neck", "metaphor": "funnels sharing the same narrow neck",
      "mechanics": "The same 21 pull requests drop at once into one funnel that jams and spills, and pass one a day through a tap into an identical funnel that keeps shipping",
      "rationale": "Beats the on-ramp because #steady-throughput already shows ramp metering in traffic; the funnel names the real bottleneck (the same reviewers), reads at thumbnail size as jam versus flow, and the dripping tap sets up subscriptions.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "custom:funnel-metaphor"], "composition": "juxtaposed", "animation": "staged-transition",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "PR avalanche", "metaphor": "an avalanche burying the review desk",
      "mechanics": "A mountain of pull requests slides down onto a single reviewer's desk while a conveyor beside it delivers one parcel a day",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "superposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "funnels sharing the same narrow neck",
    "mapping": [
      { "source": "narrow neck of the funnel", "target": "the team's human review capacity" },
      { "source": "the tank floor sliding open", "target": "agents opening all their pull requests in a burst" },
      { "source": "tiles still in the right tank", "target": "work that waits for its scheduled run" },
      { "source": "tiles wedged crosswise in the neck", "target": "reviewers swamped by conflicting, overlapping pull requests" },
      { "source": "tiles spilled on the floor", "target": "stale, conflicting or unread pull requests that never merge" },
      { "source": "a tap on a valve", "target": "a scheduled agentic workflow run at a set rate" },
      { "source": "slots marked Monday to Sunday", "target": "predictable daily delivery" }
    ],
    "mechanics": [
      "animation: the burst falls, wedges the neck and spills beside the funnel",
      "transition: the tap opens and lets through one tile at a time",
      "composition: identical agents, tanks and funnels side by side so only the release rate differs"
    ]
  },
  "layout": "Side-by-side race / strike-out",
  "interaction": "None beyond Next and Back, which drop the burst and then open the tap.",
  "band": { "id": "steady", "role": "opens The Steady Factory band with its claim and question" },
  "reconsider": ["Reopen if the band stops arguing for scheduled, metered agents or if #steady-throughput changes metaphor."],
  "spatial": {
    "candidate": false,
    "reason": "The two necks must look identical for the argument to hold. Viewed side by side and flat they are the same width; perspective would make one look narrower."
  },
  "visualization": {
    "engines": { "considered": ["flow", "dynamics"], "reason": "Arrival against capacity could be simulated or drawn as ribbons, but this opener is conceptual and the band's later slides carry the simulation. Computed rates here would look measured, so two matching necks show the mechanism." },
    "takeaway": "Review capacity is limited; a burst can jam it, a flow sized to it is easier to keep up with.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: conceptual illustration.",
    "intent": ["flow", "comparison"],
    "patterns": ["contrast"],
    "inventory": "Neighbours: #steady-throughput is a traffic simulation, #tortoise-and-hare a race, #freight-not-race-cars a cumulative chart. This opener is the only funnel."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 3, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 2, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the shared neck the claim loses its reason; steady would just look slower.",
      "substitution": "PASS: the neck labelled as the same reviewers ties it to pull request review, not generic throughput.",
      "causality": "PASS: no numeric claim; jam versus flow is conceptual and backed by the band's own slides.",
      "diversity": "PASS: only funnel in the deck; traffic and race stay with their slides.",
      "encoding": "PASS: no data encoded; green marks merged, pink marks spilled, both also labelled."
    }
  }
}
```
