### Pick the agent. Keep Actions. {#agents-on-actions}

#### Summary

GitHub Agentic Workflows run on GitHub Actions with a choice of coding-agent engine. Copilot is the default;
Claude Code, OpenAI Codex and Pi are other examples. Model
availability depends on the engine, account access and policy. The workflow has layered guardrails. Actions
minutes cover runner compute. Copilot inference can be billed centrally as AI Credits when configured;
providers bill directly when the workflow uses their API keys.

#### Keywords

GitHub Agentic Workflows, GitHub Actions, Copilot, Claude Code, Codex, Pi, GPT, Claude Opus, inference,
safe outputs, read-only permissions, firewall, Actions minutes, AI Credits, integrated billing, provider billing

#### Captions

- Agents join the line. Do we need a different platform every time we want to use a different agent?
- No. This example uses Copilot, the default. You can switch to Claude Code, Codex or Pi; models like GPT, Opus or Gemini depend on your access.
- If I switch engines, am I also rebuilding the security around the run?
- The workflow still runs on Actions. The agent gets a firewalled environment and read-only access by default. A separate job applies declared, checked writes.
- Same place to run it. Does that also mean one bill?
- Actions minutes cover compute. When configured, Copilot bills the organization for inference. Direct providers bill separately. So what makes this safe to leave running?

#### Steps

- The Actions workflow reveals its guardrails: a firewalled agent run, read-only access by default and safe
  outputs for declared, checked writes.
- Two costs appear side by side: Actions minutes for runner compute and model inference with integrated
  billing through Copilot.

#### Reading

[{"type":"text","text":"Four example coding-agent engines approach one GitHub Actions workflow. The solid line shows GitHub Copilot, the default engine, as the engine for this run. Dashed tracks show alternatives: Claude Code, OpenAI Codex and Pi. Available models depend on the engine, account and policy. The workflow reveals three guardrails: firewalled agent execution, read-only repository access by default and safe outputs for declared, checked writes. Under the workflow, the cost cards show Actions minutes for runner compute and model inference with integrated billing through Copilot. Direct providers bill separately. This is not a diagram of the retired GitHub Models service."}]

#### Visualization

slide-type: diagram
narrative-pattern: reveal, contrast
techniques: flow-diagram, table
composition: single
animation: progressive-reveal
devices: direct-labels, highlight, annotation
continuity: follows #starts-with-a-prompt by showing the platform that runs the workflow; hands off to #controlled-explosions to explain why guardrails make the workflow safe to run routinely

#### Rank

total: 89.4
scores: thesis 3, arc 3, focus 3, encoding 3, evidence 2, voice 2, memorability 2
fingerprint: b5ff3e7cd556
rubric: 1
ranked: 2026-12-15
why: The action title makes a concrete case for keeping Actions while choosing an agent. The sequence moves from engine choices to shared guardrails to separate billing; the converging paths and distinct cards support those points. Availability is caveated and examples are labeled illustrative, but sourcing is not visible on the stage. Captures do not fully confirm whether the captions name the Peak or add perspective. The idea is clear, if not especially distinctive.
