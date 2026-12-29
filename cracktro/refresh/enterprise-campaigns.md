---
name: cracktro-refresh-enterprise-campaigns
description: Story dossier for "Change one campaign; eleven factories follow. The unenrolled repo never connects."; illustrative rollout, no measured data to refresh.
---

# Refresh "Change one campaign; eleven factories follow. The unenrolled repo never connects."

Illustrative, simulated rollout. The twelve repos, the 1 / 3 / 11 gate stages and the campaigns are drawing choices,
labelled on stage as illustrative; nothing is measured, so there is nothing to recompute. Recheck only that gh cao
(Central Agentic Ops) is still described as a GitHub Next research prototype and that its campaign, dispatcher/worker
and staged-promotion (review, limited live, scheduled live) concepts still match the gh-cao docs pinned in the
evidence below (`README.md`, `docs/rollout-and-routing.md`, `docs/orchestrators-and-workers.md`).

## Story

```json story
{
  "id": "enterprise-campaigns",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["cracktro/slides/enterprise-campaigns.md", "cracktro/slides/factory-of-factories.md", "gh-aw cracktro #centralized-campaigns and #dispatcher-and-worker slides"],
    "problem": "Once every repository has its own factory, enterprise concerns such as compliance, security and quality would have to be set up and changed by hand in each one.",
    "outcome": "Viewers hold one image: a control repo hub behind a gate wall that widens in stages until every enrolled repo is reached, while one padlocked repo never connects.",
    "mechanism": "A control repo (gh cao) holds centralized campaigns; its dispatcher sends one worker per repository with a one-mission prompt; a campaign is promoted from review to limited live to scheduled live; only enrolled repositories are reached.",
    "beneficiaries": "Engineering leaders and platform teams who own many repositories.",
    "success": ["A viewer can sketch the hub, the widening gate and the padlocked repo", "A viewer can say how risk is staged: review, limited live, scheduled live", "A viewer can say that enrolment is the opt-in"],
    "questions": ["How do you keep compliance, security and quality consistent across many repo factories without editing each one?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Control-repo card plus 4x3 repo-card grid remade as a hub inside a widening gate wall with a padlocked unenrolled repo" },
      { "when": "2026-12-29", "change": "Left column cut to the one edited campaign and a counter; ring enlarged, status text and pips removed; the unenrolled repo stands behind a heavy striped barrier" }
    ]
  },
  "evidence": [
    { "id": "ev-camp", "level": "mechanism", "claim": "Each campaign is promoted from review to limited live to scheduled live; review output goes to a review repository, not the target, and scheduled live starts with max_repos kept small.", "source": "https://github.com/githubnext/gh-cao/blob/4a2f286e8fe306aa959054086a99cd3d52702c9a/docs/rollout-and-routing.md?plain=1#L12-L27" },
    { "id": "ev-enrol", "level": "mechanism", "claim": "CAO operates from a control repository across explicitly enrolled repositories; it is a research prototype whose features and interfaces may change.", "source": "https://github.com/githubnext/gh-cao/blob/4a2f286e8fe306aa959054086a99cd3d52702c9a/README.md?plain=1#L5-L16" },
    { "id": "ev-worker", "level": "mechanism", "claim": "The orchestrator dispatches workers installed in the control-plane repository; each worker receives one target and performs one bounded mission.", "source": "https://github.com/githubnext/gh-cao/blob/4a2f286e8fe306aa959054086a99cd3d52702c9a/docs/orchestrators-and-workers.md?plain=1#L33-L37 and L72-L74" },
    { "id": "ev-fof", "level": "context", "claim": "Every repository has its own, differing factory.", "source": "cracktro/slides/factory-of-factories.md:1" }
  ],
  "narrative": {
    "patterns": ["prevention", "accumulation"],
    "thesis": "Change one campaign in a control repo and it reaches every enrolled factory through gates that widen in stages; a repo that never enrolled is never touched.",
    "structure": "aristotelian",
    "techniques": ["extended-metaphor", "foreshadowing"],
    "limits": ["Illustrative: repos, counts (1, 3, 11) and campaigns are invented, not operational data", "gh cao is a research prototype; interfaces may change", "The single gate per campaign simplifies how promotion is configured", "Review and live also differ in where outputs are written; scheduled live normally starts with a small max_repos rather than every enrolled repo."],
    "beats": [
      { "assertion": "Enterprise concerns live once, in a control repo.", "visual": "Hub inside a closed gate wall; one Security campaign card on the left, two siblings as icons; repo L behind a striped, padlocked barrier.", "evidence": ["ev-enrol", "ev-fof"] },
      { "assertion": "Rollout risk is staged by a widening gate.", "visual": "One edited line sends a pulse from the hub; the wall opens to one repo (review), three (limited live), then all eleven (scheduled live) as workers turn repos green and the counter climbs.", "evidence": ["ev-camp", "ev-worker"] },
      { "assertion": "Change it once and every enrolled factory follows; the unenrolled repo never connects.", "visual": "Compliance and Quality replay the gates while workers revisit the eleven repos; L stays unreached behind the barrier.", "evidence": ["ev-camp", "ev-enrol"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Repo card grid", "metaphor": "none",
      "mechanics": "Control repo card wires to a 4x3 grid of repo cards whose slots turn green",
      "scores": { "intent": 2, "mapping": 1, "evidence": 3, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["flow-diagram", "small-multiples"], "composition": "juxtaposed", "animation": "progressive-reveal",
        "scores": { "perception": 2, "accuracy": 3, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 7, "name": "Canal locks", "metaphor": "a canal with three locks raising boats",
      "mechanics": "A campaign boat rises through three locks, each releasing more boats into repo docks",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 2, "comprehension": 2, "originality": 2, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "sequential", "animation": "staged-transition",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 2, "accessibility": 2, "originality": 2, "performance": 2 } }
    },
    {
      "stars": 11, "selected": true, "name": "Widening gate", "metaphor": "a hub inside a gate wall whose opening widens like a shutter",
      "mechanics": "The gate wall around the control repo opens to one repo, then three, then all enrolled; workers ride spokes through the opening; a heavy barrier keeps one sector shut",
      "rationale": "Beats canal locks because the opening's width is the rollout scope, so stage and reach are one encoding, and the permanent barrier shows non-enrolment directly; a ring around a hub differs from the opener's budding fan and the grid of #factory-of-factories.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 3, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["custom:hub-and-spoke", "custom:widening-gate"], "composition": "custom:radial", "animation": "staged-transition",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    }
  ],
  "metaphor": {
    "world": "a hub inside a gate wall whose opening widens like a shutter",
    "mapping": [
      { "source": "the hub", "target": "the control repo (gh cao) and its dispatcher" },
      { "source": "the width of the gate opening", "target": "the promotion stage: review, limited live, scheduled live" },
      { "source": "a spoke with a travelling dot", "target": "one worker sent to one repo with one mission" },
      { "source": "the striped, padlocked barrier", "target": "a repository that is not enrolled and never connects" }
    ],
    "mechanics": [
      "animation: the wall opens wider each step and workers travel the newly reachable spokes",
      "transition: repos turn green as workers finish",
      "composition: repos ring a central hub, with one sector permanently closed"
    ]
  },
  "layout": "Router / hub fan-out",
  "interaction": "None beyond Next and Back, which widen the gate one stage per step and replay it for the other campaigns.",
  "band": { "id": "scale", "role": "closes the Scale the factory band by answering how many factories stay consistent" },
  "reconsider": ["Reopen if gh cao changes its promotion stages or enrolment model, or if #scale-the-factory adopts a radial hub image."],
  "spatial": {
    "candidate": false,
    "reason": "The gate ring and the repos outside it must be visible together at every stage. A plan view shows who is inside; an oblique one would hide repos behind the ring."
  },
  "visualization": {
    "engines": { "considered": ["flow", "sets"], "reason": "Enrolled versus unenrolled is set membership and dispatch is a flow, but the counts are illustrative. Proportional ribbons or exact intersections would overstate them; the gate opening shows staged reach directly." },
    "takeaway": "One campaign change reaches every enrolled repo in staged widening steps; unenrolled repos are never touched.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None measured: illustrative counts labelled on stage.",
    "intent": ["flow"],
    "patterns": ["accumulation"],
    "inventory": "Neighbours: #scale-the-factory is a budding fan of factories, #factory-of-factories a 128-cell grid with a zoomed factory. This slide is the only hub inside a gate ring."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 3, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 3, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the gate the rollout is instant and the staged risk disappears.",
      "substitution": "PASS: the welded sector ties the image to enrolment, not generic broadcasting.",
      "causality": "PASS: no measured or causal claim; counts are labelled illustrative.",
      "diversity": "PASS: only hub-in-a-ring image in the deck.",
      "encoding": "PASS: opening width encodes stage scope; green means a worker finished; labels name each stage and the count."
    }
  }
}
```
