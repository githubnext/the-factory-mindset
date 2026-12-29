### Swap Copilot for Claude in one line. The firewall, token and gate stay bolted on. {#agents-on-actions}

#### Summary

GitHub Agentic Workflows run on the same GitHub Actions you use for CI/CD, and the coding-agent engine is one
frontmatter line: Copilot is the default (`engine: copilot`); `engine: claude` swaps in Claude Code, and Codex and Pi
work the same way. The guardrails belong to the workflow, not the engine: a firewalled agent run, read-only repository
access by default and safe outputs applied by a separate job, so whichever engine runs,
only the outputs the workflow declares leave it. This workflow declares one: a pull request. Credentials, models and network allow-list entries can change with the engine; billing is in the notes.

#### Keywords

GitHub Agentic Workflows, GitHub Actions, Copilot, Claude Code, Codex, Pi, engine swap, engine field, frontmatter,
firewall, read-only token, safe outputs, separate job, pull request, engine hoist, show evidence

#### Captions

- Those empty stations need an agent. If we want to try a different agent, do we need a new platform?
- No. The engine is one line in the workflow file. Change it and the same Actions run hoists in a different agent; you supply its credentials and pick its model.
- And the security around it? Do we rebuild that every time?
- No. Those parts belong to the workflow, so every engine gets the same ones. At most you add the new provider to the firewall's allow-list.
- So what comes out when the new engine runs?
- Same as before: only the outputs this workflow declares, applied by a separate job. Here that is a pull request you review. So what is actually going on inside that engine?

#### Steps

- The line in the workflow file flips from `engine: copilot` to `engine: claude`; the hoist on the GitHub Actions rail
  lifts Copilot out of the bay and parks it as a dashed ghost, and Claude Code rolls in and drops into the same bay.
  Orange marks what changes. The blue firewall, read-only repo token and safe outputs gate never move. A note on the card
  adds: credentials, models and network allow-list may change too.
- Claude Code runs; its output flows green along the exhaust, the safe outputs gate checks it, and the pull request
  waiting above it lights up: the output this workflow declares.

#### Reading

[{"type": "text", "text": "Heading: Swap Copilot for Claude in one line. The firewall, token and gate stay bolted on. A car stands with its engine bay open under a hoist rail labelled GitHub Actions. The engine is the coding agent; one line in the workflow file, engine: copilot or engine: claude, selects it. When the line changes, the hoist lifts GitHub Copilot, the default engine, out of the bay and drops Claude Code in."}, {"type": "table", "caption": "What changes and what stays", "columns": ["Part", "When the engine line changes"], "rows": [["Engine (orange)", "Changes: GitHub Copilot out, Claude Code in"], ["Credentials, models and network allow-list", "May change too"], ["Firewall (blue)", "Stays"], ["Repo token, read-only (blue)", "Stays"], ["Safe outputs gate (blue)", "Stays; it passes only the outputs the workflow declares, here a pull request"], ["GitHub Actions", "Stays; the same rail carries every engine"]]}]

#### Visualization

slide-type: diagram
narrative-pattern: reveal, contrast
techniques: illustration
composition: single
animation: staged-transition, progressive-reveal
devices: direct-labels, highlight, evidence-drill
continuity: follows #automation-ci-cd, whose empty stations on the same Actions rails need an agent; one frontmatter line drives an engine hoist that lifts Copilot out of the bay and drops Claude Code in while the bolted-on firewall, token and gate stay put, then #controlled-explosions cuts into that engine to explain why containment makes the run safe

#### Rank

total: 57.6
scores: thesis 2, arc 2, focus 2, encoding 1, evidence 2, voice 2, memorability 1
fingerprint: 01acd053848d
rubric: 3
ranked: 2026-12-21
why: Stacked boxes and card grid do not encode 'swap the engine, the frame stays' (boringness 2).
fix: Swap/morph: one Actions chassis with a hot-swappable engine bay inside a fixed guardrail cage. Title: 'Swap the engine. The Actions chassis and its guardrails stay put.'

