---
name: cracktro-refresh-tortoise-and-hare
description: Story dossier for the "One steady agent merges as much as twelve." race; illustrative, no measured data to refresh.
---

# Refresh "One steady agent merges as much as twelve. The swarm's extra PRs just pile up."

Illustrative race, labelled on stage. It shows no measured values: twelve agents, ten pull requests each,
one review per beat in both lanes, the 110 left waiting (120 opened minus 10 merged) and the eleven-second clock are drawing
choices. Recheck only that the band still argues steady, scheduled agents over bursts and
that the review gate remains the shared bottleneck in `the-steady-factory` and `steady-throughput`.

## Story

```json story
{
  "id": "tortoise-and-hare",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["Talk brief: The Steady Factory band, 'slow and steady wins the race' beat", "cracktro/slides/tortoise-and-hare.md", "cracktro/slides/the-steady-factory.md"],
    "problem": "Once checks are trusted, viewers assume more agents means more shipped work and miss that human review is the shared, fixed gate.",
    "outcome": "Viewers remember the same ten merges in both lanes, and 110 pull requests still waiting at review in the swarm's.",
    "mechanism": "One agent on a schedule opens small pull requests at the rate a reviewer can skim, so each clears review and merges on a beat.",
    "beneficiaries": "Developers and engineering leaders who review agent pull requests and decide how many agents to run.",
    "success": ["A viewer can sketch the PR tower at the gate beside the equal rows of merges", "A viewer can say review capacity, not agent count, sets throughput"],
    "questions": ["Why not unleash a swarm of agents once the checks are trusted?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Proverb title, La Fontaine quote, closing line and scattered swarm annotations removed; one PR tower at the gate versus one blue finish, labelled illustrative" },
      { "when": "2026-12-21", "change": "The same reviewer pace now clears both lanes and is printed at the gate: ten merges each, 110 waiting for the swarm; finishing means nothing left to review; new title" },
      { "when": "2026-12-30", "change": "The waiting grid became a crooked heap of exactly 110 cards against the reviewer; each lane's agent, pull requests, reviewer and merges share one line; 'one review per beat, both lanes' is printed at the gate" }
    ]
  },
  "evidence": [
    { "id": "ev-band", "level": "context", "claim": "The band opener shows a burst jamming the same review neck a steady tap keeps flowing.", "source": "cracktro/slides/the-steady-factory.md:1" },
    { "id": "ev-traffic", "level": "context", "claim": "In the band's traffic simulation, metered flow sustains more throughput than unmetered platoons.", "source": "cracktro/slides/steady-throughput.md:1" }
  ],
  "narrative": {
    "patterns": ["trade-off"],
    "thesis": "At the same reviewer pace a swarm of twelve agents merges no more than one steady agent; everything extra waits at review.",
    "structure": "parallel",
    "techniques": ["juxtaposition", "irony", "callback"],
    "limits": ["Illustrative race, not a measurement: agent counts, card counts, merges and timing are drawing choices", "Assumes the same reviewer pace in both lanes and review as the constraint; if reviewers have slack, more agents do help", "Real review capacity varies by team and pull request size"],
    "beats": [
      { "assertion": "The swarm bursts far ahead.", "visual": "Twelve pink agents sprint toward the review gate while one blue agent has barely left the start.", "evidence": ["ev-band"] },
      { "assertion": "At review the swarm's extra pull requests only wait.", "visual": "One card merges per beat; the rest heap up against the reviewer in a crooked pile that pushes the agents back, with a live waiting count.", "evidence": ["ev-band", "ev-traffic"] },
      { "assertion": "The steady agent's small PRs are reviewed, then merged, at the same pace, and nothing is left waiting.", "visual": "One small PR at a time leaves the blue agent along its lane, is checked by the reviewer on that line and lands beyond as a merge; the blue trail then crosses the finish.", "evidence": ["ev-traffic"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Two KPI cards", "metaphor": "none",
      "mechanics": "Side-by-side cards for swarm and steady with merged counts",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["custom:card-grid"], "composition": "panels", "animation": "staged-transition",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Swimlane race with a PR tower at the gate", "metaphor": "a race through one narrow review gate",
      "mechanics": "Two lanes share one review gate; at one shared reviewer pace each lane merges ten; the swarm's other 110 pull requests pile up while the steady agent finishes",
      "rationale": "Beats the fable illustration because the shared gate names the real bottleneck and the tower reads at thumbnail size; the fable needed a proverb, a quote and labels that split focus.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 2, "feasibility": 3 },
      "visual": { "techniques": ["swimlane", "unit-chart", "illustration"], "composition": "juxtaposed", "animation": "playhead",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 2, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Tortoise and hare fable", "metaphor": "La Fontaine's hare asleep while the tortoise wins",
      "mechanics": "Drawn hare naps at the jam, tortoise crosses the line, proverb and quote close the scene",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 2, "comprehension": 2, "originality": 2, "feasibility": 3 },
      "visual": { "techniques": ["illustration"], "composition": "superposed", "animation": "progressive-reveal",
        "scores": { "perception": 2, "accuracy": 1, "memorability": 2, "accessibility": 2, "originality": 2, "performance": 3 } }
    }
  ],
  "metaphor": {
    "world": "a race through one narrow review gate",
    "mapping": [
      { "source": "the dashed gate both lanes cross", "target": "the team's human code review" },
      { "source": "twelve pink runners", "target": "many agents opening pull requests at once" },
      { "source": "the tower of cards at the gate", "target": "the review queue of unread agent pull requests" },
      { "source": "one blue runner at a constant pace", "target": "one scheduled agent opening small pull requests" },
      { "source": "PRs that turn into merges past the gate, on a beat", "target": "predictable, steady merged throughput" }
    ],
    "mechanics": [
      "animation: the swarm bursts, then the crooked heap grows from the reviewer and pushes the swarm back while one card per beat merges",
      "animation: the blue trail advances at a constant rate and opens a PR every beat; each merges only after its check at the gate",
      "composition: both lanes share one gate and one finish line and one reviewer pace so only the number of agents differs"
    ]
  },
  "layout": "custom: swimlane race",
  "interaction": "None: the race runs by itself; Next advances to the next slide.",
  "band": { "id": "steady", "role": "second slide of The Steady Factory: dramatizes why a burst loses to a steady agent" },
  "reconsider": ["Reopen if the band opener stops using the review gate as the bottleneck or if measured review-queue data becomes available."],
  "spatial": {
    "candidate": false,
    "reason": "Progress is horizontal position in parallel lanes. A flat view keeps the lanes comparable; perspective would favour the nearer runner."
  },
  "visualization": {
    "engines": { "considered": ["plot", "dynamics"], "reason": "Finish order against review capacity could be a cumulative plot or a queue model. The race is illustrative, so lanes with a pile at the shared gate show the blockage without implying measured rates." },
    "takeaway": "Review capacity, not agent count, sets throughput: twelve agents merge the same ten as one and leave 110 waiting.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: illustrative race, labelled on stage.",
    "intent": ["comparison", "flow"],
    "patterns": ["contrast"],
    "inventory": "Neighbours: #the-steady-factory is two funnels, #steady-throughput a traffic simulation, #freight-not-race-cars a cumulative chart. This is the only swimlane race."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 3, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 2, "visual": 3, "originality": 2, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the shared gate the steady agent would just look slower.",
      "substitution": "PASS: the gate is labelled Review and the cards carry pull request icons, tying it to code review.",
      "causality": "PASS: no numeric claim; the race is labelled illustrative and backed by the band's own slides.",
      "diversity": "PASS: only swimlane race in the band.",
      "encoding": "PASS: no data encoded; pink swarm and blue steady are also labelled by lane and outcome."
    }
  }
}
```
