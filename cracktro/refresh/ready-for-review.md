---
name: cracktro-refresh-ready-for-review
description: Recompute the measured data on the cracktro "Let agents play the review rounds. Aim for one human step." slide and update its deck file.
---

# Refresh "Let agents play the review rounds. Aim for one human step."

Host plan for slide `#ready-for-review` in `cracktro/`. It reuses the skill's read-only helper
`.agents/skills/cracktro/refresh/pr-review-squared.mjs` (same signals as the gh-aw slide `#pull-request-review-squared`
it was remade from). Load `.agents/skills/cracktro/SKILL.md` first. Edit `cracktro/deck/ready-for-review.js`; `grep -n`, then
`view_range`.

## Workflows mined

| Workflow file | Repo | Role in the slide's flow | Signal mined |
|---|---|---|---|
| `.github/workflows/pr-code-quality-reviewer.md` | `github/gh-aw` | agent reviewer on ready for review | reviews with footer `🔎 *Code quality review by` |
| `.github/workflows/mattpocock-skills-reviewer.md` | `github/gh-aw` | agent reviewer on ready for review | reviews with footer `🧠 *Reviewed using Matt Pocock` |
| `.github/workflows/test-quality-sentinel.md` | `github/gh-aw` | agent reviewer on ready for review | reviews with footer `🧪 *Test quality analysis by` |
| `.github/workflows/pr-sous-chef.md` | `github/gh-aw` | PR Sous Chef node and its feedback loop (asks Copilot to address the reviews; the loop is illustrative) | `@copilot` comments with marker `gh-aw-workflow-call-id: github/gh-aw/pr-sous-chef` |
| Copilot coding agent (not a workflow) | `github/gh-aw` | addresses the reviews | PR commits with first author `Copilot` after the first nudge |

## 1. Slide

- File: `cracktro/deck/ready-for-review.js` (CSS prefix `s-rfr-`, group `review`). Both rallies (before lane, agents-first
  lane, round counts 4 and 1, five reviewer rail, three passes) are illustrative and have no data; do not touch them.
- Measured data lives in that file only:
  1. `const measured = rv(4, ...)`: the number `"1.8 h"` (`s-rfr-num`), the two `s-rfr-src` lines
     (`Measured: github/gh-aw PRs merged 15 Oct – 13 Nov 2026 · snapshot 14 Nov 2026 · n = 678 agent-reviewed PRs`,
     `One repository · no baseline without agents, not a controlled comparison`); the
     secondary counts (938 of 1,263 checked, 1,337 reviews, 965 Copilot fix commits) live only in `notes` and the
     slide Reading, not on stage.
  2. `SAY[4]`: repeats the median, n, window and snapshot.
  3. `notes:` What line: median, n, window, snapshot and the secondary counts.
- Also in `cracktro/slides/ready-for-review.md`: Summary, last caption, last Steps bullet and Reading.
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
2. Measured number: `readyToMergeHours.median`, one decimal + ` h` (`"1.8 h"`). The lede follows it in the same text
   line, so it moves with the number.
3. Source lines: window `D Mon – D Mon YYYY`, snapshot date, `n = <readyToMergeHours.n>`. Keep the caveat
   `One repository, not a controlled comparison`.
4. Footnote: `checked` of `merged`, `reviews.total`, `fixCommits`, thousands comma.
5. Rewrite the same numbers and dates in `SAY[4]`, `notes`, the slides.md section and the dossier. Keep "Illustrative"
   in notes (must match `/illustrative|synthetic|simulated/i`).
6. If a reviewer footer changed, update `REVIEWERS` in the helper or copy it to `cracktro/refresh/` and edit there.

## 6. Validation

```bash
node --check cracktro/deck/ready-for-review.js
node .agents/skills/cracktro/scaffold.mjs --reading          # do not commit captions.js unless asked
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank .cracktro-work/stories/ready-for-review.json
node .agents/skills/cracktro/refresh/evidence.mjs            # the Show evidence excerpt still matches its pinned lines
node .agents/skills/cracktro/serve.mjs --port 0              # then, with the printed URL:
node .agents/skills/cracktro/verify/overflow.mjs <url> ready-for-review
node .agents/skills/cracktro/verify/shoot.mjs <url> ready-for-review --theme light --out "$TMPDIR/rfr"
```

- Final step: the number, lede and source lines stay under the divider and clear of the deck chrome bottom-left.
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
    "gh-aw cracktro #pull-request-review-squared @030f5fb",
    "github/gh-aw .github/workflows/pr-sous-chef.md @2a5ba15"
  ],
  "status": "measured",
  "intent": {
    "source": "prompt",
    "provenance": [
      "The Factory Mindset.pptx slide 8, The Ready for Review Process: draft PR, agent work and PR comments (first loop), ready for review, parallel reviewers (codes, tests, security, maintainability, specs), draft PR applies all reviews, final agentic step, finished PR + evidence",
      "gh-aw cracktro #pull-request-review-squared at github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c: reviewer workflows on ready_for_review plus PR Sous Chef nudging the Copilot coding agent; measured strip for PRs merged 15 Oct to 13 Nov 2026, snapshot 14 Nov 2026",
      "Rank reviewer fix for the source slide: one accent, stat tiles muted to a footnote, title Agents review first, so humans meet a clean pull request",
      "User revision: ready for review transitions the slide from draft PR to ready PR; then PR Sous Chef eats the reviews from the reviewers; there is a feedback loop from PR Sous Chef to the reviewers"
    ],
    "problem": "Human reviewers spend their attention on drafts that still have nits, missing tests and unaddressed comments.",
    "outcome": "A person reviews a pull request that agents have already reviewed and fixed, with the evidence attached.",
    "mechanism": "Marking a draft pull request ready for review changes its state to ready and triggers agentic reviewer workflows in parallel; PR Sous Chef asks the Copilot coding agent to address their reviews; in the picture agents then recheck the fixes until the pull request converges, before a person merges.",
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
      },
      {
        "when": "2026-12-29",
        "change": "4 against 1 made the largest marks; tables with nets added; the bracket removed and the measured 1.8 h reduced to a ruled-off line"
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
    },
    {
      "id": "e5",
      "level": "mechanism",
      "claim": "PR Sous Chef is a gh-aw agentic workflow, scheduled every 5 minutes, that nudges idle pull requests with unanswered reviews by asking the Copilot coding agent to address them.",
      "source": "github/gh-aw@2a5ba1586b945be10bb89cafa0c65a45e9847e6d .github/workflows/pr-sous-chef.md (name: PR Sous Chef; on.schedule: every 5m); refresh/pr-review-squared.md lists its @copilot nudges"
    }
  ],
  "narrative": {
    "patterns": [
      "transformation",
      "prevention"
    ],
    "thesis": "Let agents play the review rounds between reviewers and PR Sous Chef, and aim for one human step on a clean PR; on gh-aw, ready for review to merge took a median 1.8 h (no baseline without agents).",
    "structure": "tension",
    "techniques": [
      "juxtaposition",
      "extended-metaphor",
      "specificity"
    ],
    "beats": [
      {
        "assertion": "Before agents, a person is pulled into every review round (illustrative).",
        "evidence": [
          "e4"
        ],
        "visual": "top lane: the PR bounces like a rally ball between author and human reviewer rails; Mona pops at each human touch; counter climbs to 4, labelled illustrative"
      },
      {
        "assertion": "Ready for review is a state change that starts the agents.",
        "evidence": [
          "e1"
        ],
        "visual": "bottom lane: the same PR pill flips from dashed grey Draft to solid green Ready; Show evidence opens the ready_for_review trigger"
      },
      {
        "assertion": "In this picture agents play the rounds: reviewers and PR Sous Chef trade the PR until it converges.",
        "evidence": [
          "e1",
          "e5",
          "e3"
        ],
        "visual": "purple rally between 5 agent reviewers and PR Sous Chef rails, three passes, converged tick; human counter stays 0"
      },
      {
        "assertion": "The goal: a person steps in once, on a clean pull request.",
        "evidence": [
          "e5"
        ],
        "visual": "green line to a single large Mona; counter 1 human touch against 4 above"
      },
      {
        "assertion": "Measured: median 1.8 h from ready for review to merge, with no baseline without agents.",
        "evidence": [
          "e2",
          "e3"
        ],
        "visual": "one small line under a divider, separate from the rallies: 1.8 h with source, n, window and caveat; 4 and 1 stay the largest marks"
      }
    ],
    "limits": [
      "one repository, not a controlled comparison",
      "no measured baseline without agent review: the before lane and its four human rounds are illustrative, not a measured comparison",
      "the five reviewer lanes are illustrative; gh-aw runs three reviewer workflows at the pinned commit",
      "the three review passes are illustrative; in gh-aw PR Sous Chef nudges the Copilot coding agent rather than editing the PR itself",
      "the recheck loop is illustrative: at 030f5fb the code quality reviewer runs on ready_for_review or a slash command, not after each fix",
      "human touches were not counted; one human step is the goal, not a finding",
      "the x axis counts review rounds, not time"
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
      "mechanics": "one pull request flips from draft to ready, five inspection stations work in parallel, the PR Sous Chef rework station loops the part back to inspection until it passes, and the finished part reaches a person; a bracket spans ready to merged and lands the measured median",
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
      }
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
    },
    {
      "stars": 11,
      "name": "Review rally",
      "metaphor": "table-tennis rally",
      "mechanics": "two juxtaposed rallies on one grid of review rounds: before, the PR bounces between author and a human, Mona popping up at every return; agents first, the same PR flips Draft to Ready and rallies between agent reviewers and PR Sous Chef until it converges, then a single Mona; counters read 4 vs 1 human touches; a small ruled-off line gives the measured 1.8 h median",
      "scores": {
        "intent": 3,
        "mapping": 3,
        "evidence": 3,
        "surprise": 3,
        "comprehension": 3,
        "originality": 3,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "custom:rally-strip",
          "big-number"
        ],
        "composition": "juxtaposed",
        "animation": "progressive-reveal",
        "scores": {
          "perception": 3,
          "accuracy": 2,
          "memorability": 3,
          "accessibility": 3,
          "originality": 3,
          "performance": 3
        }
      },
      "selected": true,
      "rationale": "Beats the inspection line because the image itself carries the point: four human faces in a rally against one at the end is sketchable at thumbnail size, the flow detail survives as the agents' rally, and the before lane is labelled illustrative instead of faking a measured baseline the data does not have."
    }
  ],
  "metaphor": {
    "world": "Table-tennis rally",
    "mapping": [
      {
        "source": "pull request",
        "target": "the ball"
      },
      {
        "source": "author and human reviewer, or agent reviewers and PR Sous Chef",
        "target": "the two players at either end of the table"
      },
      {
        "source": "a review round",
        "target": "one return across the table"
      },
      {
        "source": "merge by a person",
        "target": "the point is won"
      }
    ],
    "mechanics": [
      "composition: two lanes juxtaposed on the same grid of rounds so faces can be counted against each other",
      "animation: the ball travels the zigzag and each touch pops in when it lands",
      "revelation: the agents' lane appears only after the before rally; the single person appears last",
      "evidence: a ruled-off line under the rallies states the measured median"
    ]
  },
  "layout": "Side-by-side race / strike-out",
  "interaction": "press once per stage; Show evidence by the agent reviewers opens the ready_for_review trigger of gh-aw's code quality reviewer",
  "band": {
    "id": "review",
    "role": "How the factory reviews its own output: the pull request from #safety-and-control flips to ready, agents play the review rounds through PR Sous Chef, aiming for one human step; hands off to #feedback-loops"
  },
  "spatial": {
    "candidate": false,
    "reason": "The rally is back-and-forth between two sides, followed by one human touch. A side view shows each return; depth would make rounds harder to count."
  },
  "visualization": {
    "engines": { "considered": ["plot", "flow"], "reason": "Only one median was measured, so there is no distribution for plot, and the rally's rounds are illustrative, so flow widths would be false precision. The median stays a labelled number beside the rally." },
    "takeaway": "Let agents play the review rounds and aim for one human step on a clean pull request: median 1.8 h from ready for review to merge on gh-aw, with no baseline without agents.",
    "audience": "Universe mainstage developers and engineering leaders who know pull requests and Actions, not gh-aw internals.",
    "data": "One measured median (1.8 h, n = 678) and three secondary counts (notes and reading only) for github/gh-aw PRs merged 15 Oct - 13 Nov 2026; both rallies and their round counts are illustrative.",
    "intent": [
      "comparison",
      "flow"
    ],
    "patterns": [
      "contrast",
      "journey"
    ],
    "inventory": "Neighbours: #review-the-process (loom opener), #feedback-loops (control loop + line chart), #aspire-qa-loops (bars inside a loop), #how-prs-land (histograms). No other rally or juxtaposed touch-count strip in the deck; the 1.8 h line is the only measured mark here; the big 4 and 1 are illustrative counts."
  },
  "review": {
    "stage": "slide",
    "reviewer": "self",
    "scores": {
      "intent": 3,
      "mechanism": 3,
      "grounding": 3,
      "significance": 2,
      "metaphor": 3,
      "delight": 3,
      "visual": 3,
      "originality": 3,
      "honesty": 3,
      "coherence": 3
    },
    "notes": "Plan/self: both rallies are labelled illustrative on stage; the only measured mark is the 1.8 h median with window, snapshot, n and the caveat 'no baseline without agents, not a controlled comparison'; touches are distinguished by shape and face, not colour alone; secondary counts stay in notes and reading.",
    "tests": {
      "removal": "Remove the before lane and the slide loses its contrast but still reads as agents rallying the PR before one human touch plus one measured median.",
      "substitution": "A rally fits: a review round is a return across the table, and the person's effort is how often they must return the ball.",
      "causality": "No causal claim: the before lane is illustrative and the median describes gh-aw's process, not an improvement over a measured baseline.",
      "diversity": "Four concepts differ in technique and composition: tiles on a dashboard, a sequential flow, a superposed strip-plot race and a juxtaposed rally strip.",
      "encoding": "Position on a shared grid of rounds (not time) encodes each touch; face markers count human touches; counters state 4 vs 1 as illustrative; only the big number and bracket carry measured meaning."
    }
  },
  "reconsider": [
    "a measured baseline without agent review becomes available",
    "the median shifts materially on refresh"
  ]
}
```
