---
name: cracktro-refresh-workflow-spark
description: Story dossier for "Read the traces: version two fetches once, not three times."; synthetic trace of the weekly deck refresh, no measured data to refresh.
---

# Refresh "Read the traces: version two fetches once, not three times."

Illustrative slide. The run traces of the weekly deck refresh are synthetic and labelled SYNTHETIC on stage: three
charts (PR volume, PR size, merge time) each fetching the same week of pull requests, then one shared fetch. There is
nothing to recompute. Recheck only that the safety rail still matches `#safety-and-control` (read-only agent, a
person reviews the pull request) and that `#starts-with-a-prompt` still introduces the weekly refresh.

## Story

```json story
{
  "id": "workflow-spark",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["Original slide 'Version one is a spark.' (Iterate. Measure. Optimize.)", "Rank review rubric 3: before/after pipes, fetch counter 3 -> 1", "cracktro/slides/starts-with-a-prompt.md", "cracktro/slides/safety-and-control.md"],
    "problem": "Viewers expect an agentic workflow to be right first time and do not know how to tell whether a working version wastes effort.",
    "outcome": "Viewers treat version one as a spark: read its traces, change one thing, check the output still matches and count again, without ever loosening safety.",
    "mechanism": "A workflow run leaves a trace of every tool call; comparing traces exposes repeated work such as identical fetches, which version two shares through one snapshot.",
    "beneficiaries": "Developers and engineering leaders starting their first agentic workflows on Actions.",
    "success": ["A viewer can sketch three pipes collapsing into one with a counter reading 1", "A viewer can say what stays fixed between versions: read-only agent, human review"],
    "questions": ["How do I know version one is wasting work?", "How do I know version two is better?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Table of 'Fetch PRs' chips remade as a before/after pipe diagram with a fetch counter; heading now states the finding" }
    ]
  },
  "evidence": [
    { "id": "ev-refresh", "level": "context", "claim": "The deck's weekly refresh is an agentic workflow that rebuilds evidence charts from pull request data.", "source": "cracktro/slides/starts-with-a-prompt.md:1" },
    { "id": "ev-safety", "level": "mechanism", "claim": "The agent runs read-only; writes go through declared outputs and a person reviews the pull request.", "source": "cracktro/slides/safety-and-control.md:1" },
    { "id": "ev-trace", "level": "activity", "claim": "Synthetic trace: three charts each fetch the same week of pull requests; version two fetches once and reuses the snapshot.", "source": "cracktro/refresh/workflow-spark.md:1" }
  ],
  "narrative": {
    "patterns": ["evolution", "discovery"],
    "thesis": "Version one of an agentic workflow is a spark: read its traces to find waste, change one thing and count again. Here three identical fetches become one, while safety never changes.",
    "structure": "recognition",
    "techniques": ["juxtaposition", "callback", "specificity"],
    "limits": ["Synthetic trace, not a measured run: the fetch counts illustrate the method", "Only one optimization is shown; real tuning repeats the loop"],
    "beats": [
      { "assertion": "Version one runs, but it is a spark and may waste work.", "visual": "Three grey pipes from a pile of PRs to three charts, each fetch valve throwing sparks; counter reads 3 under a v1 tag.", "evidence": ["ev-refresh", "ev-trace"] },
      { "assertion": "The trace shows every chart fetching the same pull requests.", "visual": "Identical 'fetch PRs · last 7 days' labels highlighted on all three pipes, marked '= same'.", "evidence": ["ev-trace"] },
      { "assertion": "Version two fetches once into a shared snapshot; the charts still match and safety is unchanged.", "visual": "Old pipes fade to ghosts, one blue pipe feeds a snapshot that fans out to the charts, counter drops 3 to 1, tag reads v2, checks on charts, safety rail fixed.", "evidence": ["ev-trace", "ev-safety"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Trace table", "metaphor": "none",
      "mechanics": "Two rows of action chips, first run and next run, with a fetch total column",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["table"], "composition": "juxtaposed", "animation": "progressive-reveal",
        "scores": { "perception": 2, "accuracy": 3, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Three pipes become one", "metaphor": "plumbing from a pile of pull requests to three charts",
      "mechanics": "Three parallel fetch pipes with sparking valves collapse into one pipe and a shared snapshot that fans out; a fetch counter counts down 3 to 1 beside a v1/v2 tag",
      "rationale": "The waste and the fix are one sketchable image: three pipes versus one, with the count beside it. It carries the opener's v1 tag and sparks, keeps the before visible as ghosts, and the fixed safety rail makes 'never experimental' literal. Beats the race concept because it shows where the waste is, not just that v2 is faster.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 2, "feasibility": 3 },
      "visual": { "techniques": ["flow-diagram", "big-number"], "composition": "superposed", "animation": "staged-transition",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 2, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Spark to engine", "metaphor": "a sputtering spark plug tuned into a running engine",
      "mechanics": "A spark plug misfires three times per cycle; a tuning dial turns after reading an oscilloscope trace; the engine settles into one clean firing per cycle",
      "scores": { "intent": 2, "mapping": 2, "evidence": 1, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration", "line-chart"], "composition": "superposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "plumbing from a pile of pull requests to three charts",
    "mapping": [
      { "source": "pile of tiles", "target": "last week's pull requests on GitHub" },
      { "source": "pipe with a valve", "target": "one fetch from the GitHub API" },
      { "source": "sparks at the valve", "target": "wasted, repeated work in version one" },
      { "source": "snapshot tank", "target": "the shared in-run copy version two reuses" },
      { "source": "v1/v2 tag", "target": "the workflow version, the opener's v1 tag" }
    ],
    "mechanics": [
      "visualization: pipe count and the counter both encode fetches per run",
      "transition: three pipes fade to ghosts as one pipe and a snapshot take over",
      "revelation: the trace labels show the three requests are identical"
    ]
  },
  "layout": "Transform pipeline",
  "interaction": "None beyond Next and Back: read the trace, then ship version two.",
  "band": { "id": "process", "role": "closes the Agents are Power Tools band as the v1 tag pinned on the opener's station" },
  "reconsider": ["Reopen if a measured trace comparison from a real workflow becomes available to replace the synthetic one."],
  "spatial": {
    "candidate": false,
    "reason": "Pipes could overlap in space, but the audience has to count three and then one. Separate flat pipes keep that count immediate."
  },
  "visualization": {
    "engines": { "considered": ["flow", "matrix"], "reason": "Three fetches becoming one is a merge, so flow is close, but the run is synthetic and equal ribbon widths add nothing. A matrix of fetches and charts shows reuse but not removal; pipes show the redundant ones going away." },
    "takeaway": "Reading the traces turns three identical fetches into one while the charts and safety stay the same.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "Synthetic run trace of the weekly deck refresh, labelled SYNTHETIC on stage.",
    "intent": ["comparison"],
    "patterns": ["contrast", "transformation"],
    "inventory": "Neighbours: #starts-with-a-prompt is a three-panel prompt-to-workflow diagram; #process is a station illustration; this is the band's only before/after count."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 3, "grounding": 2, "significance": 2, "metaphor": 3, "delight": 2, "visual": 3, "originality": 2, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the pipes collapsing the finding is a slogan again.",
      "substitution": "PASS: shared fetch of the same PRs is specific to this refresh workflow.",
      "causality": "PASS: no measured or causal claim; the trace is labelled synthetic.",
      "diversity": "PASS: only before/after pipe diagram in the band.",
      "encoding": "PASS: pipe count and counter agree (3 then 1); waste is marked by sparks and labels, not colour alone."
    }
  }
}
```
