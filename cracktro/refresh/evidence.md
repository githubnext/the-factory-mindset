---
name: cracktro-refresh-evidence
description: Story dossier and refresh plan for the "gh-aw is built by its own factory" band opener; its readings are copied from the band's measured slides.
---

# Refresh "gh-aw is built by its own factory. Yet people adopt 3 outputs in 100."

Band opener for the gh-aw builds gh-aw band. It measures nothing itself. Only the adoption reading is on the slide; the
other three stay in the notes and Reading, each with its own period, because one range over four periods would mislead.
Snapshot, never live. To refresh, first refresh those slides with their own plans, then recopy the values into
`cracktro/deck/evidence.js`, the Reading table, and the slide list's Summary and Captions:

| Value | Where in `evidence.js` | Copied from | Refresh plan |
|---|---|---|---|
| Adopted, delivered, period | `DELIVERED`, `ADOPTED`, the dial's readout, the source line | `cracktro/deck/delivered-is-not-adopted.js` (`DELIVERED`, the `human` row) | `cracktro/refresh/delivered-is-not-adopted.md` |
| Median merge, median lines | `notes`, `reading` | `cracktro/deck/how-prs-land.js` (`CHARTS[0].wf`, `CHARTS[1].wf`) | `cracktro/refresh/how-prs-land.md` |
| Daily workflows, peak hour | `notes`, `reading` | `cracktro/deck/week-of-daily-runs.js` (sum and max of `WD`) | `cracktro/refresh/week-of-daily-runs.md` |
| Go Fan commits | `notes`, `reading` | `cracktro/deck/workflows-evolve.js` (`DATES.length`) | `cracktro/refresh/workflows-evolve.md` |

If the adopted share stops rounding to 3 in 100, update the heading's last line and the adopt readout too.

## Story

```json story
{
  "id": "evidence",
  "workflows": ["agentic-workflows"],
  "status": "measured",
  "intent": {
    "source": "prompt",
    "provenance": ["Band header 'gh-aw builds gh-aw' (kicker 'Evidence', subtitle 'Measured on its own repository', question 'Does a factory of agentic workflows actually ship, run and get adopted?')", "cracktro/slides/how-prs-land.md", "cracktro/slides/delivered-is-not-adopted.md"],
    "problem": "Viewers have heard the factory claims but have no reason yet to believe a team runs its own project this way, or to know what to look at.",
    "outcome": "Viewers hold one image for the band: gh-aw's self-building loop with one large, nearly empty adoption dial, and expect the next slides to put a number on the other stations.",
    "mechanism": "gh-aw's own agentic workflows open pull requests, run on schedules and deliver outputs to the gh-aw repository, which the team then merges, revises and adopts or not.",
    "beneficiaries": "Developers and engineering leaders deciding whether agentic workflows ship trusted work.",
    "success": ["A viewer can sketch the loop belt through the gh-aw factory with one near-empty dial", "A viewer remembers that the adopt dial barely moved"],
    "questions": ["Does a factory of agentic workflows actually ship, run and get adopted?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Runtime band header with four caption cards remade as an authored ouroboros conveyor with four station meters" },
      { "when": "2026-12-21", "change": "Three counter meters became lamp signposts without numbers; the adoption dial is the one large gauge, with a person, its own period and count" }
    ]
  },
  "evidence": [
    { "id": "ev-ship", "level": "activity", "claim": "Workflow PRs on gh-aw merge in a median 55 min with a median 34 lines changed.", "value": "55 min; 34 lines", "source": "cracktro/deck/how-prs-land.js (GitHub API, cracktro/refresh/how-prs-land.md)", "window": "opened 12 Aug 2025 – 28 Oct 2026", "snapshot": "2026-11-13", "uncertainty": "correlation, not causation: workflows scope their own PRs" },
    { "id": "ev-run", "level": "activity", "claim": "144 gh-aw workflows run on a daily schedule, at most 17 in one UTC hour.", "value": "144 workflows; 17 per hour", "source": "cracktro/deck/week-of-daily-runs.js (.github/workflows schedules, cracktro/refresh/week-of-daily-runs.md)", "window": "compiled schedules at the snapshot (one weekday)", "snapshot": "2026-11-17", "uncertainty": "scheduled, not observed runs; first cron per lock file" },
    { "id": "ev-evolve", "level": "activity", "claim": "Go Fan's workflow file changed through 42 commits in a year.", "value": "42 commits", "source": "cracktro/deck/workflows-evolve.js (git history of go-fan.md, cracktro/refresh/workflows-evolve.md)", "window": "29 Nov 2025 – 17 Nov 2026", "snapshot": "2026-12-02", "uncertainty": "commits, not runs; one workflow" },
    { "id": "ev-adopt", "level": "outcome", "claim": "Of 5,250 retained outputs delivered by gh-aw's workflows, 164 (3 in 100) were adopted by a person.", "value": "164 of 5,250", "source": "cracktro/deck/delivered-is-not-adopted.js (metrics/lifecycle.json, cracktro/refresh/delivered-is-not-adopted.md)", "window": "17 Nov – 3 Dec 2026", "snapshot": "2026-12-07", "uncertainty": "partial coverage: 717 unknown and 65 pending outputs are not zeros" }
  ],
  "narrative": {
    "patterns": ["irony"],
    "thesis": "gh-aw is built by its own factory of agentic workflows; its stations say the line ships, runs and keeps evolving, yet people adopt only 3 in 100 of the outputs it delivers.",
    "structure": "reversal",
    "techniques": ["extended-metaphor", "foreshadowing", "juxtaposition"],
    "limits": ["Each reading is copied from a later slide with its own window and snapshot; they are not one shared period", "Belt speed and box count are drawing choices, not data", "Adoption excludes 717 unknown and 65 pending outputs, which are not zeros"],
    "beats": [
      { "assertion": "gh-aw is both the factory and its product: each build feeds the next.", "visual": "Repo boxes loop through the gh-aw factory, leave purple and return grey as raw material; three unlit signposts and one large adoption dial, reading a question mark, stand over the belt.", "evidence": ["ev-ship", "ev-run"] },
      { "assertion": "The line ships, runs and keeps evolving.", "visual": "The Ships, Runs and Evolves lamps light green; no numbers.", "evidence": ["ev-ship", "ev-run", "ev-evolve"] },
      { "assertion": "Yet people adopt only 3 in 100 delivered outputs.", "visual": "The signposts step back with their lamps still green; the needle barely leaves zero on its 0–100 scale: 3 in 100, 164 of 5,250 outputs in 17 days, most never put to a person (3,825 of 5,250), beside one person.", "evidence": ["ev-adopt"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Four caption cards", "metaphor": "none",
      "mechanics": "Title, subtitle and four bordered cards naming the band's slides",
      "scores": { "intent": 2, "mapping": 1, "evidence": 1, "surprise": 0, "comprehension": 3, "originality": 0, "feasibility": 3 },
      "visual": { "techniques": ["custom:card-grid"], "composition": "panels", "animation": "staged-transition",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 0, "accessibility": 3, "originality": 0, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Ouroboros line with one adoption dial", "metaphor": "self-feeding production line with one station gauge",
      "mechanics": "A loop belt carries gh-aw boxes through the gh-aw factory and back; three signpost lamps light, then a large 0–100 adoption dial swings to 3",
      "rationale": "It shows the band's premise (gh-aw builds gh-aw) and its punchline (adoption is low) in one sketchable image. Only adoption, a true share, gets a dial and a number, so unlike units never share a scale or a period.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 3, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "custom:dial-gauge"], "composition": "custom:ouroboros-conveyor-with-stations", "animation": "custom:needle-sweep",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Snake factory eats its tail", "metaphor": "a factory-shaped snake swallowing its own tail",
      "mechanics": "A segmented snake of PR boxes coils round the stage and swallows its tail; scales light per gauge and the head spits out a few adopted outputs",
      "scores": { "intent": 2, "mapping": 2, "evidence": 1, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "single", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 1, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "self-feeding production line with one station gauge",
    "mapping": [
      { "source": "factory on the belt", "target": "gh-aw's agentic workflows working on the gh-aw repository" },
      { "source": "boxes that leave as the next build and loop back as raw material", "target": "gh-aw building the next version of gh-aw" },
      { "source": "Ships signpost", "target": "how fast workflow PRs merge and how small they are" },
      { "source": "Runs signpost", "target": "how many workflows run on a daily schedule" },
      { "source": "Evolves signpost", "target": "how often one workflow's own file changes" },
      { "source": "Adopted dial", "target": "the share of delivered outputs a person adopted" },
      { "source": "person with one checked box", "target": "the person whose yes makes an output adopted" }
    ],
    "mechanics": [
      "animation: the belt loops boxes through the factory and recolours them as the next build",
      "visualization: the only gauge is a share; the adopt needle sweeps a true 0–100 scale",
      "revelation: the signposts step back, lamps still green, so the near-empty dial is the peak"
    ]
  },
  "layout": "Physical metaphor on canvas",
  "interaction": "None beyond Next and Back: the three lamps, then the adopt dial.",
  "band": { "id": "evidence", "role": "opens the gh-aw builds gh-aw band with its question and names each following slide's station" },
  "reconsider": ["Reopen when any of the four source slides is refreshed or the adopted share no longer rounds to 3 in 100."],
  "spatial": {
    "candidate": false,
    "reason": "The viewer reads one needle on a flat scale. It must face the audience, and the gauge has no inside that matters to the claim."
  },
  "visualization": {
    "engines": { "considered": ["flow", "plot"], "reason": "The opener shows one share, so a single 0–100 dial is enough. The other stations have different units and periods, so a shared plot axis or flow total would be meaningless; the slides that follow carry them." },
    "takeaway": "gh-aw's own factory ships, runs and evolves, yet people adopt only 3 in 100 delivered outputs.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "One value on the slide and three in the notes, copied from the band's measured slides; see the table above.",
    "intent": ["part-to-whole"],
    "patterns": ["contrast", "overview-to-detail"],
    "inventory": "Neighbours: #how-prs-land histograms, #week-of-daily-runs heatmap, #workflows-evolve timeline, #delivered-is-not-adopted ribbons. This opener is the deck's only loop belt and dial."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 2, "grounding": 3, "significance": 3, "metaphor": 3, "delight": 2, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the loop the self-building premise is only a subtitle; without the dial the band's punchline is hidden until its last slide.",
      "substitution": "PASS: the readings and sources are specific to gh-aw's own repository.",
      "causality": "PASS: no causal claim; readings are activity and outcome measures with their limits in the notes and later slides.",
      "diversity": "PASS: no other slide in the band uses a loop or a dial.",
      "encoding": "PASS: counters show values without a shared scale; only the true share is a position on a 0–100 dial; colour is redundant with labels."
    }
  }
}
```
