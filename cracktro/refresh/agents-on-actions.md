---
name: cracktro-refresh-agents-on-actions
description: Recheck the engine list, guardrails and billing statements on the "Swap Copilot for Claude in one line. The firewall, token and gate stay bolted on." slide against the GitHub Agentic Workflows documentation.
---

# Refresh "Swap Copilot for Claude in one line. The firewall, token and gate stay bolted on."

Conceptual illustration, no measured values. Nothing on stage is a number to refresh; recheck the documented
facts when the gh-aw documentation changes. One Show evidence excerpt is pinned in `cracktro/deck/agents-on-actions.js`:
the built-in engines table (`reference/engines.md` L14-L20) on the frontmatter card; re-pin it with the evidence tool.
Billing stays in the speaker notes only.

## Sources

- [AI Engines](https://github.github.com/gh-aw/reference/engines/): Copilot is the default (`engine: copilot`
  or omit `engine`); Claude Code (`engine: claude`), OpenAI Codex (`engine: codex`) and Pi (`engine: pi`) are
  built in. "An engine runs a workflow's Markdown instructions with its configured tools, sandbox, and safe
  outputs." "Switching engines may require different credentials, models, tools, and network rules."
- [Safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/): the agent job runs read-only; a
  separate job applies declared writes.
- [Billing](https://github.github.com/gh-aw/reference/billing/): Actions minutes for compute; inference costs
  depend on the engine (Copilot AI Credits with organization billing, providers bill their own API keys).
- [Network permissions](https://github.github.com/gh-aw/reference/network/): the agent runs behind an
  allow-listed firewall.

## Update and validate

If an engine is renamed, deprecated or replaced, update the two `engine(...)` blocks and the frontmatter card in `cracktro/deck/agents-on-actions.js`,
its step descriptions, notes and engine evidence excerpt, and `cracktro/slides/agents-on-actions.md` (Summary, Captions, Steps) together.

```sh
node --check cracktro/deck/agents-on-actions.js
node .agents/skills/cracktro/card/finish.mjs agents-on-actions --shared --story cracktro/refresh/agents-on-actions.md
```

## Story

```json story
{
  "id": "agents-on-actions",
  "workflows": [
    "gh-aw-engines"
  ],
  "status": "illustrative",
  "intent": {
    "source": "inferred",
    "provenance": [
      "https://github.github.com/gh-aw/reference/engines/",
      "https://github.github.com/gh-aw/reference/safe-outputs/",
      "https://github.github.com/gh-aw/reference/billing/"
    ],
    "problem": "Teams fear each new coding agent means a new platform with its guardrails rebuilt from scratch.",
    "outcome": "They can try another engine inside the Actions workflow and guardrails they already trust.",
    "mechanism": "gh-aw compiles a workflow to GitHub Actions; the engine frontmatter field selects the coding agent, while the firewall, read-only token and safe-outputs job belong to the workflow and wrap every engine.",
    "beneficiaries": "Engineering leaders choosing agents and the developers who run them.",
    "success": [
      "Viewers can say what changes (the engine and who bills inference) and what stays (Actions, guardrails, compute minutes)."
    ],
    "questions": [
      "Do I need a new platform per agent?",
      "Does swapping the engine reset the security?",
      "Who bills what?"
    ],
    "evolution": [
      {
        "when": "2026-12-21",
        "change": "Remade from a card grid into a swappable engine bay."
      },
      {
        "when": "2026-12-21",
        "change": "Rebuilt as a top-down car: engine swaps in an unchanged chassis whose firewall cage, read-only fuel line and safe-outputs gate stay lit; billing moved to Show evidence."
      },
      {
        "when": "2026-12-21",
        "change": "Rebuilt as a side-view engine hoist: one frontmatter line lifts Copilot out and drops Claude Code into the same bay while the bolted-on firewall bulkhead, read-only repo line and safe-outputs gate stay put; dropped the cage wording, engine rack and billing from the stage."
      },
      {
        "when": "2026-12-29",
        "change": "Engine and engine: line enlarged and tinted orange as the only changing parts; leader lines, the shared guardrail label and glows removed; on-stage qualifier added for credentials, models and allow-list."
      },
      {
        "when": "2026-12-29",
        "change": "The safe-outputs gate and pull request are larger and stacked beside the car, clear of the toolbar."
      },
      {
        "when": "2026-12-29",
        "change": "The workflow card no longer dims at the last step, and the pull request is described as the output this workflow declares."
      }
    ]
  },
  "evidence": [
    {
      "id": "engines",
      "level": "mechanism",
      "claim": "Copilot is the default engine; Claude Code, OpenAI Codex and Pi are selectable built-in engines.",
      "source": "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/engines.md L14-L20 (Show evidence)"
    },
    {
      "id": "frame",
      "level": "mechanism",
      "claim": "An engine runs with the workflow's configured tools, sandbox and safe outputs; switching may change credentials, models, tools and network rules.",
      "source": "https://github.github.com/gh-aw/reference/engines/ intro"
    },
    {
      "id": "guards",
      "level": "mechanism",
      "claim": "The agent runs firewalled with read-only access by default, and a separate job applies declared, checked writes.",
      "source": "https://github.github.com/gh-aw/reference/safe-outputs/ and /reference/network/"
    },
    {
      "id": "billing",
      "level": "context",
      "claim": "Actions minutes pay for runner compute; Copilot inference can bill org AI Credits when central billing is configured, otherwise providers bill their API keys directly.",
      "source": "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/billing.md L14-L22 (speaker notes)"
    }
  ],
  "narrative": {
    "patterns": [
      "trade-off"
    ],
    "thesis": "Change one engine: line and another coding agent drops into the same Actions run. The firewall, read-only token and safe-outputs gate stay, so only declared outputs leave: here, a pull request.",
    "structure": "recognition",
    "techniques": [
      "extended-metaphor",
      "juxtaposition",
      "specificity"
    ],
    "limits": [
      "Switching engines can need different credentials, models, tools and network allow-list entries.",
      "Model choice depends on engine, account access and policy.",
      "Claude Code stands in for any alternative; Codex and Pi are in Show evidence and notes.",
      "Billing differs by engine; it is in the notes, not on stage.",
      "The pull request is the output this workflow declares; safe outputs can declare others.",
      "A new engine still needs its provider, credentials and network rules reviewed."
    ],
    "beats": [
      {
        "assertion": "The engine is one frontmatter line; Copilot is the default.",
        "evidence": [
          "engines"
        ],
        "visual": "Side view of a car's open engine bay under an overhead hoist rail labelled GitHub Actions; Copilot sits in the bay; a frontmatter card reads engine: copilot; the pull request waits unlit above the rear gate."
      },
      {
        "assertion": "Change the line and only the engine moves; the guardrails stay bolted on.",
        "evidence": [
          "engines",
          "frame",
          "guards"
        ],
        "visual": "The line flips to engine: claude; the hoist lifts Copilot out and rolls it away, Claude Code rolls in and drops into the same bay; the blue firewall bulkhead, read-only repo token and safe-outputs gate do not move. The card adds: Credentials, models and network allow-list may change too."
      },
      {
        "assertion": "Whatever engine runs, only the outputs this workflow declares pass the checked gate: here, a pull request.",
        "evidence": [
          "guards"
        ],
        "visual": "Claude Code fires, output runs along the exhaust, the gate turns green and checked, and the pull request lights."
      }
    ]
  },
  "concepts": [
    {
      "stars": 5,
      "name": "Engine list into Actions box",
      "metaphor": "none",
      "mechanics": "Four engine cards route into one Actions card with a guardrail row and two cost cards.",
      "scores": {
        "intent": 2,
        "mapping": 1,
        "evidence": 2,
        "surprise": 1,
        "comprehension": 3,
        "originality": 1,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "flow-diagram",
          "table"
        ],
        "composition": "single",
        "animation": "progressive-reveal",
        "scores": {
          "perception": 2,
          "accuracy": 2,
          "memorability": 1,
          "accessibility": 3,
          "originality": 1,
          "performance": 3
        }
      }
    },
    {
      "stars": 9,
      "name": "Top-down chassis swap",
      "metaphor": "vehicle chassis with hot-swappable engine cartridges",
      "mechanics": "Top-down car: engine blocks slide between a rack and one caged bay at the nose; the cage, the read-only fuel line and the rear safe-outputs gate never move and glow after the swap; the run exits only through the gate to a pull request.",
      "scores": {
        "intent": 3,
        "mapping": 3,
        "evidence": 2,
        "surprise": 2,
        "comprehension": 3,
        "originality": 2,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "illustration"
        ],
        "composition": "single",
        "animation": "staged-transition",
        "scores": {
          "perception": 3,
          "accuracy": 2,
          "memorability": 3,
          "accessibility": 3,
          "originality": 2,
          "performance": 3
        }
      }
    },
    {
      "stars": 9,
      "name": "Engine hoist swap",
      "metaphor": "car engine bay with an overhead engine hoist",
      "mechanics": "One frontmatter line drives an overhead hoist: Copilot lifts out of the open bay and parks, Claude Code rolls along the rail and drops into the same bay; the bolted firewall bulkhead, read-only repo line and rear safe-outputs gate never move; then the engine fires and its exhaust passes the gate as the pull request this workflow declares.",
      "selected": true,
      "rationale": "Beats the top-down car because one physical lift-out/drop-in is the single focal moment, every part is a real car part (the firewall is literally the bulkhead behind the engine bay), and colour separates the one part that changes (orange) from the parts that stay (blue). The close-up bay with a hoist leads into #controlled-explosions, which cuts into the engine itself.",
      "scores": {
        "intent": 3,
        "mapping": 3,
        "evidence": 2,
        "surprise": 3,
        "comprehension": 3,
        "originality": 3,
        "feasibility": 3
      },
      "visual": {
        "techniques": [
          "illustration"
        ],
        "composition": "single",
        "animation": "staged-transition",
        "scores": {
          "perception": 3,
          "accuracy": 3,
          "memorability": 3,
          "accessibility": 3,
          "originality": 3,
          "performance": 3
        }
      }
    },
    {
      "stars": 11,
      "name": "Pit-stop crew",
      "metaphor": "race pit stop",
      "mechanics": "A pit crew swaps engines lap after lap in a car that never leaves the pit-lane safety cage; a lap timeline shows each engine run through the same pit.",
      "scores": {
        "intent": 2,
        "mapping": 2,
        "evidence": 1,
        "surprise": 3,
        "comprehension": 2,
        "originality": 3,
        "feasibility": 1
      },
      "visual": {
        "techniques": [
          "illustration",
          "timeline"
        ],
        "composition": "sequential",
        "animation": "staged-transition",
        "scores": {
          "perception": 2,
          "accuracy": 1,
          "memorability": 3,
          "accessibility": 2,
          "originality": 3,
          "performance": 2
        }
      }
    }
  ],
  "metaphor": {
    "world": "car engine bay with an overhead engine hoist",
    "mapping": [
      {
        "source": "engine block",
        "target": "coding-agent engine (Copilot, Claude Code, Codex, Pi)"
      },
      {
        "source": "hoist control: one changed line",
        "target": "the engine: frontmatter field"
      },
      {
        "source": "blue bulkhead between the engine bay and the cabin; the repo line passes through it",
        "target": "network firewall with allow-listed hosts"
      },
      {
        "source": "locked line from the repo",
        "target": "read-only repository token"
      },
      {
        "source": "gate on the exhaust",
        "target": "separate safe-outputs job that checks writes"
      },
      {
        "source": "hoist rail labelled GitHub Actions",
        "target": "the GitHub Actions runs and triggers from the CI/CD slide (same rails)"
      }
    ],
    "mechanics": [
      "animation: the hoist lifts one engine out and drops another into the same bay",
      "revelation: bolted parts stay put, then output exits through the gate",
      "composition: open bay under one hoist rail, bolted guardrails around it"
    ]
  },
  "layout": "Physical metaphor on canvas",
  "interaction": "none",
  "band": {
    "id": "process",
    "role": "Follow #automation-ci-cd's empty stations: show that the agent filling them is one swappable line on the same Actions run, before #controlled-explosions explains why containment makes it safe."
  },
  "spatial": {
    "candidate": false,
    "reason": "The point is that one cartridge changes while every other component keeps its position. A fixed side view shows that sameness directly; the bay is already open, so nothing is hidden behind a surface."
  },
  "visualization": {
    "engines": { "considered": ["flow", "hierarchy"], "reason": "The question is which part changes when the agent changes. Flow would need transfer amounts and hierarchy additive weights; the documented components have neither. A hand-drawn engine bay shows one part leaving while the rest stays put." },
    "takeaway": "Change the agent, keep the Actions run and its guardrails.",
    "audience": "Universe developers and engineering leaders who know Actions, not gh-aw internals.",
    "data": "None; documented components only.",
    "intent": [
      "hierarchy",
      "flow"
    ],
    "patterns": [
      "reveal",
      "contrast"
    ],
    "inventory": "#automation-ci-cd uses a side-on conveyor; #controlled-explosions uses a faint whole-car outline with a cylinder cutaway. This slide is the only hoist/lift mechanic: a bold close-up of an open bay."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": {
      "intent": 3,
      "mechanism": 3,
      "grounding": 2,
      "significance": 2,
      "metaphor": 3,
      "delight": 2,
      "visual": 3,
      "originality": 2,
      "honesty": 3,
      "coherence": 3
    },
    "tests": {
      "removal": "Without the hoist swap the slide reverts to a list of engines; the lift-out/drop-in is what shows only the engine moves.",
      "substitution": "A table of engines vs guardrails would state it but not show the guardrails staying physically fixed.",
      "causality": "No impact claimed; the slide shows configuration structure only.",
      "diversity": "Card grid, top-down chassis, pit stop and engine hoist are four different mechanics.",
      "encoding": "Motion encodes what changes: only the engine moves; bolted, blue, unmoving parts encode what the workflow owns. No quantities are drawn."
    }
  },
  "reconsider": [
    "gh-aw stops defaulting to Copilot or drops one of the shown engines.",
    "Guardrails become engine-specific."
  ]
}
```
