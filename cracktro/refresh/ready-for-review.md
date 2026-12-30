---
name: cracktro-refresh-ready-for-review
description: Check the workflow evidence behind the illustrative review rally.
---

# Refresh "Let agents play the review rounds. Aim for one human step."

Check the pinned `github/gh-aw` workflows below for the `ready_for_review` trigger and PR Sous Chef's handoff to Copilot.
If either changes, update the evidence and narration in `cracktro/deck/ready-for-review.js`,
`cracktro/slides/ready-for-review.md` and the story below. Keep both rallies illustrative and end on the human review.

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
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": [
      "The Factory Mindset.pptx slide 8, The Ready for Review Process: draft PR, agent work and PR comments (first loop), ready for review, parallel reviewers (codes, tests, security, maintainability, specs), draft PR applies all reviews, final agentic step, finished PR + evidence",
      "gh-aw cracktro #pull-request-review-squared at github/gh-aw@030f5fbce12609d01383913e50703ca804ef3b7c: reviewer workflows on ready_for_review plus PR Sous Chef nudging the Copilot coding agent",
      "User revision: ready for review transitions the slide from draft PR to ready PR; then PR Sous Chef eats the reviews from the reviewers; there is a feedback loop from PR Sous Chef to the reviewers"
    ],
    "problem": "Human reviewers spend their attention on drafts that still have nits, missing tests and unaddressed comments.",
    "outcome": "A person reviews a pull request that agents have already reviewed and fixed, with the evidence attached.",
    "mechanism": "Marking a draft pull request ready for review changes its state to ready and triggers agentic reviewer workflows in parallel; PR Sous Chef asks the Copilot coding agent to address their reviews; in the picture agents then recheck the fixes until the pull request converges, before a person merges.",
    "beneficiaries": "Pull request authors and reviewers.",
    "success": [
      "Agents address open reviews before a person reviews the clean pull request."
    ],
    "questions": [
      "What starts the reviewers?",
      "Who addresses their feedback?"
    ],
    "evolution": [
      {
        "when": "by github/gh-aw@030f5fb",
        "change": "Grumpy Code Reviewer and PR Nitpick Reviewer consolidated into one PR Code Quality Reviewer"
      },
      {
        "when": "2026-12-29",
        "change": "The two tables contrast four illustrative human rounds with one final human review."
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
    "thesis": "Let agents play the review rounds between reviewers and PR Sous Chef, and aim for one human step on a clean PR.",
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
          "e5"
        ],
        "visual": "purple rally between 5 agent reviewers and PR Sous Chef rails, three passes, converged tick; human counter stays 0"
      },
      {
        "assertion": "The goal: a person steps in once, on a clean pull request.",
        "evidence": [
          "e5"
        ],
        "visual": "green line to a single large Mona; counter 1 human touch against 4 above"
      }
    ],
    "limits": [
      "Both rallies and their round counts are illustrative.",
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
      "name": "Review table",
      "metaphor": "none",
      "mechanics": "Rows compare who handles each review round, with a human touch count for each rally.",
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
      "mechanics": "one pull request flips from draft to ready, five inspection stations work in parallel, the PR Sous Chef rework station loops the part back to inspection until it passes, and the finished part reaches a person",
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
      "stars": 11,
      "name": "Review rally",
      "metaphor": "table-tennis rally",
      "mechanics": "two juxtaposed rallies on one grid of review rounds: before, the PR bounces between author and a human, Mona popping up at every return; agents first, the same PR flips Draft to Ready and rallies between agent reviewers and PR Sous Chef until it converges, then a single Mona; counters read 4 vs 1 human touches",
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
      "rationale": "Four human faces against one make the contrast visible even at thumbnail size, while the rally shows the feedback loop."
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
      "evidence: Show evidence opens the reviewer trigger"
    ]
  },
  "layout": "Physical metaphor on canvas: two stacked review rallies",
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
    "engines": {
      "considered": [
        "plot",
        "flow"
      ],
      "reason": "The rallies illustrate individual returns, not quantities flowing between stages."
    },
    "takeaway": "Let agents play the review rounds between reviewers and PR Sous Chef, and aim for one human step on a clean PR.",
    "audience": "Universe mainstage developers and engineering leaders who know pull requests and Actions, not gh-aw internals.",
    "data": "Both rallies and their touch counts are illustrative.",
    "intent": [
      "comparison",
      "flow"
    ],
    "patterns": [
      "contrast",
      "journey"
    ],
    "inventory": "Neighbours: #review-the-process (loom opener), #feedback-loops (control loop), #aspire-qa-loops (bars inside a loop). Only this slide uses a review rally."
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
    "notes": "Both rallies are labelled illustrative. Faces distinguish human touches without relying on colour.",
    "tests": {
      "removal": "Remove the before lane and the slide loses its contrast but still reads as agents rallying the PR before one human touch.",
      "substitution": "A rally fits: a review round is a return across the table, and the person's effort is how often they must return the ball.",
      "causality": "One human review is a goal, not a finding.",
      "diversity": "A comparison table, a sequential inspection line and two juxtaposed rallies.",
      "encoding": "Position on a shared grid of rounds (not time) encodes each touch; face markers count human touches; counters state 4 vs 1 as illustrative."
    }
  },
  "reconsider": [
    "The reviewer trigger or PR Sous Chef handoff changes."
  ]
}
```
