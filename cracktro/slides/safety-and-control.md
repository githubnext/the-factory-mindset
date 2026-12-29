### Assume the agent is hijacked. It still cannot write directly. {#safety-and-control}

#### Notes

illustrative

#### Summary

An agentic workflow is Markdown that declares intent and guardrails, run by GitHub Actions, with the agent in a sandbox.
Every run is designed as if the agent were already hijacked: only trusted input reaches it (IN), it runs with no secrets
and only allowlisted hosts (RUN), and it cannot write directly: it proposes declared, scanned requests that a separate job applies (OUT).
One attack bounces off each wall while a declared pull request gets out through a single slot for review. Defense in
depth, not a guarantee.

#### Keywords

GitHub Agentic Workflows, gh-aw, safety and control, prompt injection, hijacked agent, Markdown, guardrails, GitHub
Actions, sandbox, min-integrity, network allowlist, no secrets, safe outputs, write job, pull request, compiler checks,
red teaming, illustrative

#### Captions

- An agent reads issues and comments from anyone. What stops one poisoned comment from taking over the run?
- We design every run as if it already has. Markdown declares the guardrails, GitHub Actions runs it, and the agent sits in a sandbox.
- So follow the injected comment. Where does it get stopped?
- At the door: untrusted authors are filtered out. If it gets in anyway, the sandbox holds no secrets and blocks unlisted hosts.
- And if the hijacked agent tries to push to main?
- It can't write at all. It only requests declared outputs; a separate job holding the token applies the scanned pull request. Illustrative run.

#### Steps

- IN: a thick wall slides in on the left; the stranger's injected comment hits it and bounces off, filtered as an
  untrusted author. The Markdown line min-integrity: approved sets this wall.
- RUN: assume it got in anyway; a thick floor and lid close around the hijacked agent with no secrets inside, and its
  call to attacker.example bounces off the floor, not allow-listed. The Markdown line network: defaults sets this wall.
- OUT: the last thick wall closes on the right with one slot; the push to main bounces off, not declared, while a
  declared pull request passes through the slot, is scanned, and a separate write job holding the token opens it for
  review. The Markdown line create-pull-request sets this wall.

#### Reading

[{"type": "text", "text": "Illustrative run; defense in depth, not a guarantee. Heading: Assume the agent is hijacked. It still cannot write directly. A large orange robot, the hijacked agent, sits in a sandbox on GitHub Actions while three thick walls close around it, one per step. Each wall is set by one line of the workflow's Markdown, and one attack bounces off each wall."}, {"type": "table", "caption": "One injected instruction, three walls", "columns": ["Wall", "Guardrail in the Markdown", "Injected instruction", "Trusted work"], "rows": [["IN: what the agent reads", "min-integrity: approved", "Stopped: a stranger's comment is filtered as an untrusted author", "A maintainer's issue reaches the agent (not drawn)"], ["RUN: what the agent holds", "network: defaults", "Stopped: no secrets inside, attacker.example not allow-listed", "The agent works in the sandbox"], ["OUT: what the agent writes", "safe-outputs: create-pull-request", "Stopped: push to main is not declared", "A declared, scanned pull request passes the one slot and is applied by a separate write job that holds the token"]]}, {"type": "text", "text": "The rest of the example Markdown is on: issues, tools: github, and the task, Fix the bug in the issue. It is compiled to a GitHub Actions workflow. Before the run, the compiler checks the workflow; after it, a red team keeps attacking the design."}]

#### Visualization

slide-type: diagram
narrative-pattern: journey, contrast
techniques: illustration, custom:boundary-map
composition: single
animation: progressive-reveal, staged-transition
devices: annotation, highlight, direct-labels
continuity: picks up #controlled-explosions (cylinder wall becomes the vault, valves become the one slot) and shows how gh-aw builds it; hands off to #starts-with-a-prompt, which shows how the process becomes repeatable

#### Rank

total: 82.5
scores: thesis 3, arc 3, focus 1, encoding 3, evidence -, voice 2, memorability 2
fingerprint: 19bf2e1bba01
rubric: 3
ranked: 2026-12-21
why: Final frame has 15+ labels, code, legend and notes; the injected comment's path gets lost.
fix: Journey archetype: dim all but the injected comment as it hits each boundary; YAML to Show evidence. Title: 'Assume the agent is hijacked: every write is still blocked.'

