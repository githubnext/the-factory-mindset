---
name: cracktro-refresh-steady-throughput
description: Story dossier for "Meter the ramps and more cars leave the same road."; an illustrative traffic simulation, no measured data to refresh.
---

# Refresh "Meter the ramps and more cars leave the same road."

Illustrative simulation, not measured data. Both exit numbers come from Cracktro's built-in 1D PDE traffic model
(`cracktro/pde1d.js`) with fixed parameters and a fixed seed, so nothing needs refreshing. Recheck the quoted figures
only if the model, its parameters, the seed or the hold time change: run the slide's still (it fast-forwards both roads to
model time 24) and read both exit readouts and the takeaway delta. At the last check the still showed 3,530 veh/h
unmetered and 5,430 veh/h metered (+54%, about half again); Summary, Captions and Reading quote those rounded values.

## Story

```json story
{
  "id": "steady-throughput",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["cracktro/slides/steady-throughput.md", "cracktro/refresh/the-steady-factory.md", "Rank review 2026-12-21: captions claimed about 50% more throughput while the captured frame showed about +19%"],
    "problem": "Once checks are trusted, teams are tempted to let every agent push work in at once, and do not see that a burst of merges lowers what the shared bottleneck delivers.",
    "outcome": "Viewers see two identical roads with identical demand diverge: the flooded one jams end to end, the metered one has an exit rate about half again as high.",
    "mechanism": "A second-order macroscopic traffic model; ramp meters use integral feedback on downstream density to hold each merge below critical density, so the road stays near capacity instead of collapsing into stop-and-go waves.",
    "beneficiaries": "Developers and engineering leaders deciding how fast to release agent pull requests into review.",
    "success": ["A viewer can sketch the pink jammed road above the green metered road", "A viewer can say why metering wins: a flooded merge breaks down and discharges below capacity"],
    "questions": ["Why not let every agent push work in at once?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Fast-forward to the converged model state on the takeaway step so captions, readouts and the delta agree; added on-stage SIMULATED label; moved the takeaway off the toolbar; action title" },
      { "when": "2026-12-21", "change": "Rank round 2: on-road exit counters tally cars out per road; on-stage mapping labels (ramp = agent work queue, merge = review, meter = paced release); steady-state rates hidden as question marks until the takeaway; the opening still holds at model time 12; a note explains the emptier metered road; title Meter the ramps and more cars leave the same road." },
      { "when": "2026-12-21", "change": "Exit counters and rate bars hidden until the takeaway so the question marks are a real prediction; the note now says a short wait at the ramp, no jam on the road, because metered cars do stop at the signal." }
    ]
  },
  "evidence": [
    { "id": "ev-model", "level": "mechanism", "claim": "The model solves a Saint-Venant-form traffic law with ramp sources and ALINEA-style integral ramp metering on downstream density.", "source": "cracktro/pde1d.js:113" },
    { "id": "ev-sim", "level": "context", "claim": "Simulated, illustrative: at the held model state the unmetered exit carries about 3,500 veh/h and the metered exit about 5,400 veh/h.", "source": "cracktro/pde1d.js:241" }
  ],
  "narrative": {
    "patterns": ["trade-off"],
    "thesis": "In this model metering intake moves more cars through the same road: flooded merges break down, metered merges keep the road near capacity. By analogy, release agent work at the rate review can absorb.",
    "structure": "parallel",
    "techniques": ["juxtaposition", "extended-metaphor", "specificity"],
    "limits": ["Illustrative simulation, not calibrated to a real freeway or to any measured review queue", "The +54% gain belongs to this parameter set; the factory link is an analogy, not a result", "The +54% compares exit rates at steady state; the cumulative counters include the warm-up, so they differ less", "The effect is shown only by this model; no independent traffic source is cited"],
    "beats": [
      { "assertion": "Same road, same demand: flooded on-ramps collapse the whole road into stop-and-go traffic.", "visual": "Top road turns pink from the merges back; both exit rates show as question marks", "evidence": ["ev-model"] },
      { "assertion": "Metered ramps keep the road near capacity and the exit rate is about half again as high.", "visual": "Model fast-forwards to its steady state; exit rates and counters appear; the takeaway with the simulated delta replaces the lede", "evidence": ["ev-sim"] }
    ]
  },
  "concepts": [
    {
      "stars": 7, "name": "Two queue bars", "metaphor": "none",
      "mechanics": "Bar pair of simulated pull requests merged per day under burst and steady release",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["bar-chart"], "composition": "single", "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 2, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "name": "Toll plaza", "metaphor": "toll plaza",
      "mechanics": "Cars pile up at a single toll gate under bursts while a paced lane keeps moving",
      "scores": { "intent": 2, "mapping": 2, "evidence": 1, "surprise": 2, "comprehension": 2, "originality": 2, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "juxtaposed", "animation": "ambient",
        "scores": { "perception": 2, "accuracy": 1, "memorability": 2, "accessibility": 2, "originality": 2, "performance": 2 } }
    },
    {
      "stars": 11, "selected": true, "name": "Twin highways with ramp meters", "metaphor": "freeway ramp metering",
      "mechanics": "Live PDE traffic simulation of two identical roads, one flooded and one metered, with exit throughput readouts and a fast-forward to steady state",
      "rationale": "A real flow model makes the counter-intuitive point visible: letting more in at once delivers less. Wins over the toll plaza because the readouts come from the model, not from drawing choices.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["custom:traffic-simulation", "big-number", "custom:exit-counter"], "composition": "juxtaposed", "animation": "custom:continuous",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "freeway ramp metering",
    "mapping": [
      { "source": "on-ramp platoon", "target": "burst of agent pull requests" },
      { "source": "merge breakdown and stop-and-go wave", "target": "review queue jam" },
      { "source": "ramp meter", "target": "scheduled, rate-limited agent release" },
      { "source": "cars out of the exit", "target": "pull requests that land" }
    ],
    "mechanics": [
      "visualization: per-cell density drives car speed colour from green to pink",
      "revelation: the takeaway step fast-forwards the model to its steady state and quotes the simulated delta",
      "composition: identical roads stacked so only the meter differs"
    ]
  },
  "layout": "Side-by-side race / strike-out",
  "interaction": "The Σ explainer opens the model equations; no interaction is needed for the point.",
  "band": { "id": "steady", "role": "answers the band question with a flow lesson before the tortoise-and-hare race" },
  "reconsider": ["Reopen if the model parameters, seed or hold time change the quoted exit numbers."],
  "spatial": {
    "candidate": false,
    "reason": "Both roads need equal lengths and visible gaps between cars, plus comparable exit counts. A perspective road would compress the far cars, where the jam forms."
  },
  "visualization": {
    "engines": { "considered": ["dynamics", "plot"], "reason": "The question is how a queue evolves, which suits dynamics, but its models are planar flows or stocks rather than cars on 300 discrete cells. A cellular traffic simulation produces the outflow, and a time plot would hide the jam that explains it." },
    "takeaway": "Same road, same demand: metered intake has an exit rate about half again as high.",
    "audience": "GitHub Universe mainstage; knows pull requests and Actions, not traffic engineering.",
    "data": "Two simulated roads, 300 cells each; exit throughput is a rolling average of outflow, shown in veh/h, fast-forwarded and held at model time 24 for the takeaway and stills.",
    "intent": ["comparison", "temporal"],
    "patterns": ["contrast"],
    "inventory": "Band neighbours: the-steady-factory (two funnels), tortoise-and-hare (race), subscriptions-to-goodness, eat-the-toil; this is the only simulation and the only traffic image."
  },
  "review": {
    "stage": "plan", "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 3, "grounding": 2, "significance": 2, "metaphor": 3, "delight": 3, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the metered road the slide only shows a jam, not the remedy",
      "substitution": "PASS: the numbers come from this model's converged state, not from another slide",
      "causality": "PASS: the gain is claimed for the simulation only; the factory lesson is framed as analogy",
      "diversity": "PASS: only traffic simulation in the band",
      "encoding": "PASS: readouts and delta are read from the same held frame the captions describe"
    }
  }
}
```
