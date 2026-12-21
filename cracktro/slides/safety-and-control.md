### Assume the agent is hijacked. It still cannot write. {#safety-and-control}

#### Notes

illustrative

#### Summary

An agentic workflow is Markdown that declares intent and guardrails, run by GitHub Actions, with the agent in a sandbox.
Every run is designed as if the agent were already hijacked: only trusted input reaches it (IN), it runs with no secrets
and only allowlisted hosts (RUN), and its only writes are declared, scanned requests that a separate job applies (OUT).
One injected comment is stopped at each boundary while a declared pull request gets out for review.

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

- IN: the maintainer's issue reaches the agent; the stranger's injected comment is stopped at the sandbox wall,
  filtered as an untrusted author. The Markdown line min-integrity: approved lights up.
- RUN: assume it got in and the agent is hijacked; its call to attacker.example is stopped at the sandbox floor: no
  secrets to steal, host not allowlisted. The Markdown line network: defaults lights up.
- OUT: the hijacked agent's push to main is stopped, not declared; a declared pull request leaves through safe outputs,
  is scanned, and a separate write job holding the token opens it for review. The Markdown line create-pull-request
  lights up. Once the pull request lands: before the run, the compiler checks it; after, a red team keeps attacking.

#### Reading

[{"type": "text", "text": "Illustrative run. Heading: Assume the agent is hijacked. It still cannot write. Left, a Markdown file holds the intent and guardrails: on: issues; tools: github with min-integrity: approved; network: defaults; safe-outputs: create-pull-request; then the task, Fix the bug in the issue. It is compiled to a GitHub Actions workflow, which runs it. Inside Actions, the agent works in a green sandbox, a controlled environment, with three boundaries."}, {"type": "table", "caption": "One injected instruction, three boundaries", "columns": ["Boundary", "Guardrail in the Markdown", "Injected instruction", "Trusted work"], "rows": [["IN: what the agent reads", "min-integrity: approved", "Stopped: a stranger's comment is filtered as an untrusted author", "The maintainer's issue reaches the agent"], ["RUN: what the agent holds", "network: defaults", "Stopped: no secrets to steal, attacker.example not allowlisted", "The agent works in the sandbox"], ["OUT: what the agent writes", "safe-outputs: create-pull-request", "Stopped: push to main is not declared", "A declared, scanned pull request is applied by a separate write job that holds the token"]]}, {"type": "text", "text": "Before the run, the compiler checks the workflow; after it, a red team keeps attacking the design."}]

#### Visualization

slide-type: diagram
narrative-pattern: journey, contrast
techniques: custom:boundary-map, flow-diagram
composition: nested
animation: progressive-reveal, staged-transition
devices: annotation, highlight, direct-labels
continuity: picks up #controlled-explosions (cylinder wall becomes the sandbox, valves become safe outputs) and shows how gh-aw builds it; hands off to #starts-with-a-prompt, which shows how the process becomes repeatable

#### Rank

total: 82.5
scores: thesis 3, arc 3, focus 1, encoding 3, evidence -, voice 2, memorability 2
fingerprint: 19bf2e1bba01
rubric: 3
ranked: 2026-12-21
why: Final frame has 15+ labels, code, legend and notes; the injected comment's path gets lost.
fix: Journey archetype: dim all but the injected comment as it hits each boundary; YAML to Show evidence. Title: 'Assume the agent is hijacked: every write is still blocked.'

