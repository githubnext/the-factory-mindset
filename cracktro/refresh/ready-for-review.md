---
name: cracktro-refresh-ready-for-review
description: Recompute the measured data on the cracktro "Agents review first. Humans meet a clean pull request." slide and update deck.js.
---

# Refresh "Agents review first. Humans meet a clean pull request."

Host plan for slide `#ready-for-review` in `cracktro/`. It reuses the skill's read-only helper
`.agents/skills/cracktro/refresh/pr-review-squared.mjs` (same signals as the gh-aw slide `#pull-request-review-squared`
it was remade from). Load `.agents/skills/cracktro/SKILL.md` first. Never read `cracktro/deck.js` whole; `grep -n`, then
`view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide's flow | Signal mined |
|---|---|---|---|
| `.github/workflows/pr-code-quality-reviewer.md` | `github/gh-aw` | agent reviewer on ready for review | reviews with footer `🔎 *Code quality review by` |
| `.github/workflows/mattpocock-skills-reviewer.md` | `github/gh-aw` | agent reviewer on ready for review | reviews with footer `🧠 *Reviewed using Matt Pocock` |
| `.github/workflows/test-quality-sentinel.md` | `github/gh-aw` | agent reviewer on ready for review | reviews with footer `🧪 *Test quality analysis by` |
| `.github/workflows/pr-sous-chef.md` | `github/gh-aw` | draft PR applies all reviews (nudges Copilot) | `@copilot` comments with marker `gh-aw-workflow-call-id: github/gh-aw/pr-sous-chef` |
| Copilot coding agent (not a workflow) | `github/gh-aw` | applies the reviews | PR commits with first author `Copilot` after the first nudge |

## 1. Slide

- Marker: `// ---------- slide: ready-for-review ----------` (`grep -n "slide: ready-for-review" cracktro/deck.js`).
- CSS prefix `s-rfr-`; group `process`. The flow (draft PR, five reviewer lanes, final agentic step) is illustrative and
  has no data; do not touch it.
- Measured data lives in that block only:
  1. `const peak = rv(4, ...)`: the big number `"1.8 h"` (`s-rfr-num`), the two `s-rfr-src` lines
     (`MEASURED · github/gh-aw PRs merged 15 Oct – 13 Nov 2026 · snapshot 14 Nov 2026`,
     `One repository, not a controlled comparison · n = 678 reviewed PRs`) and the `s-rfr-fn` footnote
     (`Also: 938 of 1,263 merged PRs checked by agents first · 1,337 reviews · 965 Copilot fix commits`).
  2. `SAY[4]`: repeats the median, window, snapshot and the footnote counts.
  3. `notes:` What line: median, window and snapshot.
- Also in `cracktro/slides.md` section `{#ready-for-review}`: Summary, last caption, last Steps bullet and Reading.
- Also `.cracktro-work/stories/ready-for-review.json` evidence `e2`/`e3` and the Story block below.

## 2. Window & snapshot

- Rolling 30 days of **merge date**, inclusive, ending the day before the snapshot (UTC).
- Roll forward: `END = snapshot − 1 day`, `START = END − 29 days`. Snapshot = the day you run the query.
- Baseline: START 2026-10-15, END 2026-11-13, snapshot 2026-11-14 (taken from the gh-aw slide at
  github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c).

## 3. Sources

- Repo `github/gh-aw`, merged pull requests only.
- Reviewers trigger on `pull_request: types: [ready_for_review]` and are identified by the footer in their `.md`
  (table above). The slide's Show evidence panel quotes `pr-code-quality-reviewer.md` lines 4-8 at the pinned commit.
- Ready for review: the PR's last `READY_FOR_REVIEW_EVENT`; merge: `mergedAt`.

## 4. Queries

Read-only, needs `gh auth status` OK; about 4 minutes and ~45 GraphQL calls:

```bash
REPO=github/gh-aw node .agents/skills/cracktro/refresh/pr-review-squared.mjs START END > /tmp/rfr.json
# no dates = rolling 30 days ending yesterday UTC; RAW=/tmp/rfr-raw.json also dumps raw PR nodes
```

| JSON | Definition | Slide (14 Nov) | Recompute later |
|---|---|---|---|
| `readyToMergeHours.median` (`n`) | last ready for review → merge, footer-reviewed PRs | 1.8 h (678) | 1.8 h (688) |
| `merged` | merged PRs in window | 1,263 | 1,281 |
| `checked` | footer review or reviewer "completed" comment | 938 | 942 |
| `reviews.total` | footer reviews | 1,337 | 1,357 |
| `fixCommits` | first-author `Copilot` commits after the first nudge | 965 | 993 |

The "Recompute later" column is the helper run against the baseline window after the snapshot: late-arriving PR
metadata and the helper's definitions (`checked`, `fixCommits` were not recorded for the original mining) shift counts.
When rolling the window, use the helper's numbers for everything and say so in the commit message.

## 5. Update steps

1. Run the query for the new window; keep `/tmp/rfr.json`.
2. Big number: `readyToMergeHours.median`, one decimal + ` h` (`"1.8 h"`). If it reaches two digits, check the lede at
   x 440 still clears the number (run overflow.mjs).
3. Source lines: window `D Mon – D Mon YYYY`, snapshot date, `n = <readyToMergeHours.n>`. Keep the caveat
   `One repository, not a controlled comparison`.
4. Footnote: `checked` of `merged`, `reviews.total`, `fixCommits`, thousands comma.
5. Rewrite the same numbers and dates in `SAY[4]`, `notes`, the slides.md section and the dossier. Keep "Illustrative"
   in notes (must match `/illustrative|synthetic|simulated/i`).
6. If a reviewer footer changed, update `REVIEWERS` in the helper or copy it to `cracktro/refresh/` and edit there.

## 6. Validation

```bash
node --check cracktro/deck.js
node .agents/skills/cracktro/scaffold.mjs --reading          # do not commit captions.js unless asked
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank .cracktro-work/stories/ready-for-review.json
node .agents/skills/cracktro/refresh/evidence.mjs            # the Show evidence excerpt still matches its pinned lines
node .agents/skills/cracktro/serve.mjs --port 0              # then, with the printed URL:
node .agents/skills/cracktro/verify/overflow.mjs <url> ready-for-review
node .agents/skills/cracktro/verify/shoot.mjs <url> ready-for-review --theme light --out "$TMPDIR/rfr"
```

- Final step: the number, lede, source lines and footnote do not overlap Mona or the deck chrome bottom-left.
- Stop the preview server afterwards.

## 7. Pitfalls

- `merged:A..B` is inclusive; the helper steps 3-day windows and clips the last one to END.
- The median is over footer-reviewed PRs only (`n`), not all merged PRs; say `n` on the slide.
- Only first-author `Copilot` commits count as fixes; co-author trailers do not.
- Count reviews by footer, never by the reviewers' run-started/completed comments.
- `truncated` lists PRs that hit a page cap; spot-check if it grows beyond a handful.
- No baseline without agent review exists for gh-aw: never turn the number into a before/after claim.

## Story

```json story
{
  "id": "ready-for-review",
  "workflows": [
    "pull-request-review-squared (gh-aw)"
  ],
  "sources": [
    "pptx slide 8",
    "gh-aw cracktro #pull-request-review-squared @030f5fb"
  ],
  "status": "measured",
  "intent": {
    "source": "prompt",
    "provenance": [
      "The Factory Mindset.pptx slide 8, The Ready for Review Process: draft PR, agent work and PR comments (first loop), ready for review, parallel reviewers (codes, tests, security, maintainability, specs), draft PR applies all reviews, final agentic step, finished PR + evidence",
      "gh-aw cracktro #pull-request-review-squared at github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c: reviewer workflows on ready_for_review plus PR Sous Chef nudging the Copilot coding agent; measured strip for PRs merged 15 Oct to 13 Nov 2026, snapshot 14 Nov 2026",
      "Rank reviewer fix for the source slide: one accent, stat tiles muted to a footnote, title Agents review first, so humans meet a clean pull request"
    ],
    "problem": "Human reviewers spend their attention on drafts that still have nits, missing tests and unaddressed comments.",
    "outcome": "A person reviews a pull request that agents have already reviewed and fixed, with the evidence attached.",
    "mechanism": "Marking a draft pull request ready for review triggers agentic reviewer workflows in parallel; their reviews are applied to the draft (gh-aw nudges the Copilot coding agent to fix them) and a final agentic step consolidates before a person merges.",
    "beneficiaries": "Maintainers and reviewers who merge pull requests; contributors whose pull requests merge sooner.",
    "success": [
      "Most merged pull requests are checked by agents before a person merges them",
      "Short time from ready for review to merge (implicit)"
    ],
    "questions": [
      "How long does a pull request take from ready for review to merge when agents review first?",
      "How many merged pull requests went through agent review?"
    ],
    "evolution": [
      {
        "when": "by github/gh-aw@030f5fb",
        "change": "Grumpy Code Reviewer and PR Nitpick Reviewer consolidated into one PR Code Quality Reviewer"
      }
    ]
  },
  "evidence": [
    {
      "id": "e1",
      "level": "mechanism",
      "claim": "gh-aw's PR Code Quality Reviewer is an agentic workflow triggered by pull_request ready_for_review.",
      "source": "github/gh-aw@030f5fb .github/workflows/pr-code-quality-reviewer.md lines 4-8"
    },
    {
      "id": "e2",
      "level": "outcome",
      "claim": "Median time from the last ready for review to merge, over merged PRs with an agent review footer.",
      "value": "1.8 h (n = 678)",
      "source": "GitHub API, github/gh-aw pull requests, reviews and timeline; gh-aw cracktro #pull-request-review-squared notes",
      "window": "PRs merged 15 Oct - 13 Nov 2026",
      "snapshot": "14 Nov 2026",
      "uncertainty": "One repository, not a controlled comparison; no baseline without agent review. A recompute on a later day gives median 1.8 h, n = 688, because late-arriving data shifts counts."
    },
    {
      "id": "e3",
      "level": "activity",
      "claim": "938 of 1,263 merged PRs were checked by agents first, with 1,337 reviews and 965 Copilot fix commits.",
      "value": "938/1,263",
      "source": "gh-aw cracktro #pull-request-review-squared notes",
      "window": "PRs merged 15 Oct - 13 Nov 2026",
      "snapshot": "14 Nov 2026",
      "uncertainty": "Original definitions of checked and fix commits were not recorded; the refresh helper gives 942 checked of 1,281 and 993 fix commits on a later recompute."
    },
    {
      "id": "e4",
      "level": "context",
      "claim": "gh-aw runs three reviewer workflows (code quality, skills-based, test quality) rather than the five lanes on the pptx slide.",
      "source": "github/gh-aw@030f5fb .github/workflows"
    }
  ],
  "narrative": {
    "patterns": [
      "prevention",
      "transformation"
    ],
    "thesis": "Agents do the first review pass in parallel and apply it, so a person meets a clean pull request: on gh-aw a median 1.8 h from ready for review to merge.",
    "structure": "tension",
    "techniques": [
      "specificity",
      "callback"
    ],
    "beats": [
      {
        "assertion": "An agent's draft pull request loops with its comments until it is in shape.",
        "evidence": [
          "e1"
        ],
        "visual": "draft PR card with the first loop: agent work and PR comments orbit"
      },
      {
        "assertion": "Ready for review starts reviewers in parallel.",
        "evidence": [
          "e1",
          "e4"
        ],
        "visual": "fan-out to five purple reviewer bars filling at their own pace; Show evidence opens the ready_for_review trigger"
      },
      {
        "assertion": "The draft applies every review and a final agentic step consolidates.",
        "evidence": [
          "e3"
        ],
        "visual": "fan-in; five purple marks light on the draft PR; final agentic step card"
      },
      {
        "assertion": "Only then does a person appear, on a clean pull request.",
        "evidence": [
          "e2"
        ],
        "visual": "green finished PR with evidence ticks; Mona reviews and merges"
      },
      {
        "assertion": "Measured: median 1.8 h from ready for review to merge.",
        "evidence": [
          "e2",
          "e3"
        ],
        "visual": "blue bracket from ready for review to merged; one accented number with source, caveat and a muted footnote"
      }
    ],
    "limits": [
      "one repository, not a controlled comparison",
      "the five reviewer lanes are illustrative; gh-aw runs three reviewer workflows",
      "no measured baseline without agent review, so no before/after"
    ]
  },
  "concepts": [
    {
      "stars": 5,
      "name": "Stat tiles",
      "metaphor": "none",
      "mechanics": "the gh-aw strip: six measured counts in tiles under a static review diagram",
      "scores": {
        "intent": 2,
        "mapping": 2,
        "evidence": 3,
        "surprise": 1,
        "comprehension": 2,
        "originality": 1,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "big-number",
          "table"
        ],
        "composition": "dashboard",
        "animation": "none",
        "scores": {
          "perception": 2,
          "accuracy": 3,
          "memorability": 1,
          "accessibility": 3,
          "originality": 1,
          "performance": 3
        }
      }
    },
    {
      "stars": 7,
      "name": "Inspection line",
      "metaphor": "factory inspection line",
      "mechanics": "one pull request travels the pptx stages left to right; five inspection stations work in parallel, the part is reworked, and the finished part reaches a person; a bracket spans ready to merged and lands the measured median",
      "scores": {
        "intent": 3,
        "mapping": 3,
        "evidence": 3,
        "surprise": 2,
        "comprehension": 3,
        "originality": 2,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "flow-diagram",
          "big-number"
        ],
        "composition": "sequential",
        "animation": "progressive-reveal",
        "scores": {
          "perception": 3,
          "accuracy": 3,
          "memorability": 2,
          "accessibility": 3,
          "originality": 2,
          "performance": 3
        }
      },
      "selected": true,
      "rationale": "Keeps the speaker's pptx story intact, puts the human only at the end, and lands one measured number with its window and caveat; the tiles are accurate but forgettable."
    },
    {
      "stars": 9,
      "name": "Review race",
      "metaphor": "relay race",
      "mechanics": "per-PR dots race from ready for review to merge on a time axis, coloured by number of review rounds",
      "scores": {
        "intent": 2,
        "mapping": 2,
        "evidence": 2,
        "surprise": 3,
        "comprehension": 1,
        "originality": 3,
        "feasibility": 1
      },
      "visual": {
        "techniques": [
          "strip-plot",
          "custom:race"
        ],
        "composition": "superposed",
        "animation": "playhead",
        "scores": {
          "perception": 2,
          "accuracy": 2,
          "memorability": 3,
          "accessibility": 1,
          "originality": 3,
          "performance": 1
        }
      }
    }
  ],
  "metaphor": {
    "world": "Factory inspection line",
    "mapping": [
      {
        "source": "draft pull request",
        "target": "part on the line"
      },
      {
        "source": "agent reviewers",
        "target": "parallel inspection stations"
      },
      {
        "source": "draft applies all reviews",
        "target": "rework station"
      },
      {
        "source": "finished PR + evidence",
        "target": "inspected part with its certificate"
      }
    ],
    "mechanics": [
      "composition: stations left to right in the order the part travels",
      "revelation: each station appears only when the part reaches it; the person appears last",
      "evidence: the bracket measures the line from ready for review to merged"
    ]
  },
  "layout": "Transform pipeline",
  "interaction": "press once per stage; Show evidence on the reviewers opens the ready_for_review trigger of gh-aw's code quality reviewer",
  "band": {
    "id": "process",
    "role": "How the factory reviews its own output: the pull request from #safety-and-control goes through agent review before a person; hands off to #feedback-loops"
  },
  "visualization": {
    "takeaway": "Agents review first, so a person meets a clean pull request: median 1.8 h from ready for review to merge on gh-aw.",
    "audience": "Universe mainstage developers and engineering leaders who know pull requests and Actions, not gh-aw internals.",
    "data": "One measured median (1.8 h, n = 678) and three footnote counts for github/gh-aw PRs merged 15 Oct - 13 Nov 2026; the flow is illustrative.",
    "intent": [
      "flow"
    ],
    "patterns": [
      "journey",
      "reveal"
    ],
    "inventory": "story/check.mjs --visuals: flow-diagram already on #safety-and-control; this is the deck's only big-number and only data slide among classified slides; 13 of 18 slides unclassified, so a lower bound."
  },
  "review": {
    "stage": "slide",
    "reviewer": "self",
    "scores": {
      "intent": 3,
      "mechanism": 3,
      "grounding": 3,
      "significance": 2,
      "metaphor": 2,
      "delight": 2,
      "visual": 3,
      "originality": 2,
      "honesty": 3,
      "coherence": 3
    },
    "notes": "Flow labelled illustrative; the number is measured with window, snapshot, n and caveat; secondary counts muted to a footnote; no red versus green.",
    "tests": {
      "removal": "Without the inspection-line framing the slide still reads as a review flow plus one measured median.",
      "substitution": "An inspection line fits: parts are checked at stations and reworked before shipping, as pull requests are reviewed and fixed.",
      "causality": "No causal claim: the median describes gh-aw's process, not an improvement over a baseline.",
      "diversity": "Three concepts differ in technique and composition: tiles on a dashboard, a sequential flow with a big number, and a superposed strip-plot race.",
      "encoding": "Stages are categorical positions; only the big number and the bracket carry measured meaning, the bar fills are illustrative progress."
    }
  },
  "reconsider": [
    "a measured baseline without agent review becomes available",
    "the median shifts materially on refresh"
  ]
}
```
