# Cracktro slide list

Ordered slides of the factory mindset talk, linked by stable Id (`#<id>`), never by position. Format: one `###`
section `<Heading> {#<id>}` per slide, then `####` fields Notes (optional: `illustrative`), Summary, Keywords and
Captions. Update these sections together with `deck.js` (`scheme: "light"`, Universe skin). The runtime generates the
process (design, review, steady, scale) and evidence band headers from `BANDS`; they are listed here too. A docs build
refreshes captions.js after changes to this list.

Deliberate deviation from the default deck: this is a focused remake of a mainstage talk, not a repository's default
deck. It has no product band and no workflow inventory. The talk opens with a phone-first agent-work slide, then uses
an outside quote to frame how agents join the production line and weave into existing processes. It returns to the
factory-mindset thesis before showing steady throughput and scale, tests the idea against gh-aw's own measured
factory in an evidence band, and closes. The title, phone-first story, quote, factory-mindset thesis and closing
factory metaphor are header-less solo rows. Four process bands show how it works: Agents are Power Tools (from coding
to designing: CI/CD, agent choice, safety,
the sandbox, a prompt becomes a workflow, learning from traces; six main-line slides), a separate factory-definition band, Transform your process
(from replacing to weaving: start from where you are and weave agents into review as the worked example: agent review,
feedback loops, Aspire DevOps QA, checks; four main-line slides), The Steady Factory (from bursts to subscriptions: steady throughput, the tortoise and
the hare, freight trains not race cars, subscriptions to goodness, eating the maintenance toil as worked examples; five
main-line slides) and Scale the factory (from one repo to many: a factory per repo,
enterprise campaigns; two main-line slides). Slides marked `illustrative` are placeholders
until their producers replace them.

### The factory mindset. {#title}

#### Summary

The title in the GitHub Universe bold-face style under a GITHUB AGENTIC WORKFLOWS kicker: a giant black wordmark,
THE FACTORY MINDSET with one green full stop, assembles letter by letter like the UNIVERSE'26 logo (a green bar
flashes, then each letter scales in), above the [GitHub Universe](https://githubuniverse.com/) hero. The event's Mona
profile glides in behind the ducky and Mona tiles as they stream in from the left at staggered speeds.

#### Keywords

title, factory mindset, GitHub Agentic Workflows, gh-aw, GitHub Universe, opening, wordmark, tessellation

#### Captions

- Everyone here ships through pull requests and Actions. So what actually changes when agents join the line?
- We stop typing every change by hand and start building the process that turns intent into reviewed work.

### My dead laptop forced me to go Agentic. {#phone-agent-session}

#### Summary

When my laptop died on a trip, I assigned a coding task to a cloud agent from my phone. I switched tasks, then
reviewed the pull request and left feedback. The interface is an illustrative mockup, not a claim about a specific
product screen or completion time.

#### Keywords

dead laptop, phone, agentic coding, cloud agent session, asynchronous work, pull request, review changes, comment, travel,
Copilot, background agent, human review

#### Captions

- On the road, I lost my only machine. For a moment, I thought the workday was over.
- I didn't watch a progress bar. I gave my attention to the next task instead.
- The agent couldn't decide it was done. I reviewed the change, left direction, and chose what shipped.

#### Steps

- Step 1: the laptop fades; the lit phone sends a task to the cloud agent, and the person switches to something else.
- Step 2: a pull request returns for review; feedback goes back to the agent, while the person decides what ships.

#### Reading

[{"type":"text","text":"Summer 2025: traveling without a development machine, a person starts a coding task on a phone. The cloud agent keeps working while they switch to another task. When the pull request comes back, they review and comment; the agent can respond, but the person decides what ships. The interface is illustrative and makes no completion-time claim."}]

#### Visualization

slide-type: diagram
narrative-pattern: journey
techniques: flow-diagram, illustration, custom:human-in-the-loop
composition: sequential
animation: progressive-reveal, staged-transition, ambient
devices: direct-labels, highlight
continuity: opens with a phone-first example of asynchronous agent work; hands off to #augmentation-automation-reconstruction, which asks whether agents merely speed up old workflows or rebuild them

#### Rank

total: 89.4
scores: thesis 2, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: 6eeaad475dca
rubric: 1
ranked: 2026-12-16
why: The first-person title hooks the story, but 'go Agentic' becomes concrete only as the phone, agent and review appear. Blue and green compete for attention.
fix: Keep 'My dead laptop forced me to go Agentic.' Use the one-accent technique to emphasize the human decision and ask for a review change the diff does not already show.

### Don’t speed up the old line. Rebuild it. {#augmentation-automation-reconstruction}

#### Summary

An outside, three-stage lens on AI at work: augmentation and automation accelerate the pre-AI workflow, while the most
consequential disruption is reconstruction, workflows rebuilt around delegation, machine-to-machine interaction,
continuous monitoring and auditable constraints. Quote, verbatim from the abstract: Rothschild et al., "From
Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place", arXiv:2605.29207v2.

#### Keywords

augmentation, automation, reconstruction, Rothschild, AI disruption, three-stage lens, delegation, machine-to-machine
interaction, continuous monitoring, auditable constraints, workflow redesign, quote, arXiv

#### Captions

- Before any factory talk, an outside view: a recent economics paper names three stages of AI at work. Where are most teams sitting today?
- Mostly the first two. A person gets a faster tool, or an agent takes over the same steps. Either way it is the old workflow, only quicker.
- Then where do they say the real disruption happens?
- In stage three, when you stop speeding up the old line and rebuild it: work handed off, machines talking to machines, everything watched and every limit auditable. They mean whole markets; we'll apply it to the delivery line, and that rebuilt line is the factory.

#### Steps

- Augmentation and Automation fade; Reconstruction turns pink, "Rebuild it." completes the title and a "Rebuild it"
  bracket appears under stage 3.
- The verbatim quote rises in below the three stages, "the third stage" in pink and its four phrases already marked:
  delegation, machine-to-machine interaction, continuous monitoring and auditable constraints.

#### Reading

[{"type":"text","text":"Title: Don’t speed up the old line. Below it, three large words in a row, numbered 01 to 03: Augmentation. Automation. Reconstruction. A bracket under the first two reads \"Accelerate the pre-AI workflow\". Then the first two words fade, Reconstruction turns pink, the title gains \"Rebuild it.\" in pink and a bracket under the third reads \"Rebuild it\". Last, a quote appears below: \"…the most consequential disruption resides in the third stage where workflows and markets are rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.\" Rothschild et al., 2026, arXiv:2605.29207v2, abstract, From Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place. In it, \"the third stage\" is pink and the four phrases delegation, machine-to-machine interaction, continuous monitoring and auditable constraints are marked."}]

#### Visualization

slide-type: concept
narrative-pattern: contrast
techniques: custom:pull-quote, custom:stage-spine
composition: single
animation: progressive-reveal
devices: highlight, annotation
continuity: follows the phone-first example with an outside three-stage lens; hands off to #process, which turns reconstruction into an agentic workflow

### Agents are Power Tools {#process}

#### Summary

Band header (Agents are Power Tools): individual agents become part of a production line through agentic workflows.

#### Keywords

process, how the factory works, factory mindset, mindset shift, power tools, agent choice, GitHub Actions, safety, sandbox, guardrails, agentic workflows

#### Captions

- Agents are power tools. What happens when we put them to work as part of a production line?
- We turn a prompt into a workflow, choose where the agent runs, and define what it may touch.

### CI/CD already runs the script. It stops where judgment starts. {#automation-ci-cd}

#### Notes

illustrative

#### Summary

CI/CD on GitHub Actions is automation the audience already runs: a push to main triggers build, test and
deploy, the same scripted steps every run with nobody typing them. It automates only what can be scripted; work that
needs judgment, such as triage, docs drift, flaky-test investigation, code cleanup and review prep, is still done by
hand. The same rails (triggers, runners, permissions) could carry that work and end in a pull request a person reviews.

#### Keywords

automation, CI/CD, GitHub Actions, pipeline, build, test, deploy, triggers, runners, permissions, deterministic,
scripted steps, judgment, triage, docs drift, flaky tests, code cleanup, review prep, manual work, pull request

#### Captions

- Everyone here already automates. What happens on your repository the moment a change lands on main?
- Actions picks it up: build, test, deploy. Same steps every time, and nobody types them. That's the automation stage from the quote.
- Then why does the team still feel buried in work?
- Because that line only runs what you can script. Sorting new issues, docs that drift, a flaky test, cleanup, getting a change ready for review: each needs judgment, so we still do it by hand.
- Could that judgment work ride the same line?
- Same triggers, same runners, same permissions. The stations are empty for now, and what comes out isn't a deploy but a pull request you review. Filling those stations means changing what we build: the process, not each change by hand.

#### Steps

- "It stops where judgment starts." completes the title; the pipeline fades back and three pink cards drop in below
  it under "Still by hand · needs judgment": triage issues, fix docs drift, chase flaky tests.
- A dashed rail branches off the same trigger under "Same Actions rails: triggers, runners, permissions"; its three
  stations are empty and it ends in a "PR · you review" pill.

#### Reading

[{"type":"text","text":"Title: CI/CD already runs the script. Below it, a pipeline: a blue trigger pill, \"push to main\", feeds three stations on one line, Build, Test and Deploy, ending in a green \"Shipped\" pill. A pulse runs the line and each station turns green. Under it: \"Scripted · same steps every run · nobody types them\". Next the title gains \"It stops where judgment starts.\" in pink, the pipeline fades back, and three pink cards appear below it under \"Still by hand · needs judgment\": Triage issues, Fix docs drift, Chase flaky tests. Last, a dashed rail branches down from the same trigger, labelled \"Same Actions rails: triggers, runners, permissions\". Its three stations are empty dashed squares, and it ends in a green \"PR · you review\" pill."}]

#### Visualization

slide-type: diagram
narrative-pattern: contrast
techniques: flow-diagram, custom:empty-rail
composition: superposed
animation: progressive-reveal, outcome-loop
devices: direct-labels, annotation
continuity: grounds the quote's automation stage in the CI/CD pipeline this audience already runs; its empty dashed rail and "PR · you review" output set up #agents-on-actions, which puts an agent on those same rails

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

### Engineering makes the dangerous ordinary. {#controlled-explosions}

#### Notes

illustrative

#### Summary

A car engine is thousands of small explosions a minute just past the driver's feet, made ordinary by engineering:
containment, control and feedback. Agents become routine with the same three layers: a sandbox, declared permissions
and safe outputs, and review and checks.

#### Keywords

engineering, controlled explosions, car engine, containment, control, feedback, sandbox, permissions, safe outputs,
review, checks, agent safety, metaphor, illustrative

#### Captions

- Driving to work, you sit just behind thousands of small explosions a minute. Why does nobody flinch?
- Because engineering made them boring. The cylinder contains each blast, the spark fires only on time, and sensors tell the driver before anything goes wrong.
- So an agent is the same kind of raw power?
- Same playbook: a sandbox contains it, permissions and safe outputs control what gets out, review and checks feed back. Agents aren't physics, so the layers are necessary, not sufficient; but they make it routine.

#### Steps

- Containment: the cylinder wall and head light up. Row 01: cylinder wall.
- Control: the spark plug fires only at the right moment and a valve decides what leaves. Row 02: spark and valves.
- Feedback: a sensor on the engine is wired to a gauge in front of the driver, twitching with every firing. Row 03:
  sensors.
- The blast rises into an agent inside the same walls, now the sandbox, under the plug, now permissions; its work leaves
  only through the valve, as a pull request: safe outputs. The driver's gauge now reads the pull request: review and
  checks. The rows fill in: sandbox; permissions, safe outputs; review, checks.

#### Reading

[{"type": "text", "text": "Illustrative analogy. Heading: Engineering makes the dangerous ordinary. Lede: thousands of explosions a minute by your feet, and nobody flinches. A flat cutaway of a car: one engine cylinder fires again and again, an orange explosion pushing the piston down, just past the feet of a calm mascot driver holding the wheel. Three engineering layers light in turn, each with a row: 01 Containment, the cylinder wall; 02 Control, the spark and the valves; 03 Feedback, an engine sensor wired to a dashboard gauge. Last, the blast rises into an agent that sits inside the same walls, now the sandbox, under the plug, now permissions; its work leaves only through a valve as a pull request, the safe outputs, and the driver's gauge now reads the pull request: review and checks. The rows fill in: cylinder wall becomes the sandbox; spark and valves become permissions and safe outputs; sensors become review and checks."}]

#### Visualization

slide-type: concept
narrative-pattern: transformation, reveal
techniques: illustration, table
composition: juxtaposed
animation: morph, progressive-reveal, ambient
devices: highlight, direct-labels, annotation
continuity: picks up the reconstruction quote's auditable constraints and continuous monitoring as engineering an audience already trusts; hands off to #safety-and-control, which shows how gh-aw builds the sandbox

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

### Every factory starts with a prompt. {#starts-with-a-prompt}

#### Notes

illustrative

#### Summary

A factory is built by reuse, then automation: solve a task once in chat with an agent, capture what worked as a
skill (a folder of instructions, scripts and references an agent loads on demand), then let an agentic workflow
declare that same skill and run it on a trigger, ending in a pull request you review. The chat prompt is the real
request behind this slide and the skill is the cracktro skill that builds this deck; the workflow file is
illustrative.

#### Keywords

prompt, chat, Copilot, agent skills, SKILL.md, reuse, automate, GitHub Agentic Workflows, skills frontmatter,
schedule, trigger, safe outputs, pull request, review, cracktro, how a factory is built, power tools

#### Captions

- Designing a factory sounds like a big platform project. Where does it actually start?
- Where you already are: a prompt. You solve one task in chat with an agent. This slide started that way: "Add a slide on how the factory is built."
- But a chat is gone once you close it. How does that become repeatable?
- You capture what worked as a skill: a folder of instructions, scripts and references an agent loads when needed. Now anyone, or any agent, can rerun it.
- And the factory part? Somebody still has to type the prompt.
- Not anymore. An agentic workflow declares that same skill, runs it weekly and ends in a pull request you review. Let's see how that first run goes.

#### Steps

- "Reuse it." joins the heading. A Reuse arrow runs from the chat prompt to a skill card: the githubnext/cracktro
  skill folder with SKILL.md instructions, scripts, checks and reference guides. Its lane reads Reusable: anyone, any
  agent.
- "Then automate it." completes the heading. An Automate arrow runs from SKILL.md to the highlighted skills: lines
  of an illustrative agentic workflow file that runs weekly and may create a pull request. Its lane reads Automated:
  pull request, you review.

#### Reading

[{"type":"text","text":"Every factory starts with a prompt. Reuse it. Then automate it. The second sentence builds clause by clause with the steps. Three stations run left to right. 01 Chat: this slide's real prompt, \"Add a slide on how the factory is built\", typed by a person, with the agent's replies: slide drafted, checks run, preview ready. Its lane reads One-off: you, every time. A Reuse arrow leads to 02 Skill: the githubnext/cracktro skill folder with SKILL.md for instructions, scaffold.mjs for scripts, verify/ for checks and guides such as voice.md for references. Its lane reads Reusable: anyone, any agent. An Automate arrow runs from SKILL.md to 03 Agentic workflow, an illustrative file .github/workflows/refresh-deck.md whose frontmatter runs on a weekly schedule, lists the same skill, githubnext/cracktro/skills/cracktro@v0.5.4, under highlighted skills: lines, and allows a create-pull-request safe output, with the prompt \"Refresh the deck's evidence slides.\" Its lane reads Automated: pull request, you review."}]

#### Visualization

slide-type: diagram
techniques: flow-diagram, code-listing
composition: sequential
animation: progressive-reveal
devices: direct-labels
continuity: turns a prompt into a reusable, automated process; #workflow-spark follows the weekly deck refresh through its first two runs

#### Rank

total: 92.4
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: 1bcbcad6532d
rubric: 1
ranked: 2026-12-15
why: Action title builds across steps and is true at each one: 'Every factory starts with a prompt.' then 'Reuse it. Then automate it.' The three-stage flow (one-off → reusable → automated) has a meaningful order. The peak is the highlighted skills: line, which ties the workflow back to the skill. It ends on 'Pull request → you review'. The single blue accent marks only the new idea at each step. Using the slide's own real prompt and the skill that built the deck is a strong self-referential moment, and the illustrative workflow is labelled. Captions add the questions that drive the reveal and hand off to #factory-definition. Step 02 adds a lot at once (title line, an 8-line YAML listing, footer), and the code text is small for a mainstage. The workflow/YAML visual may also echo #agents-on-actions and #factory-of-factories.
fix: Keep this flow-diagram plus code-listing build. In step 02, reduce the workflow card to the three frontmatter keys (schedule, skills, create-pull-request) at larger size so the highlighted skills: line is the only thing the eye lands on. Lift the bottom pill row off the chrome dot grid. Title stays as is.

### Version one is a spark. {#workflow-spark}

#### Notes

illustrative

#### Summary

The first version of an agentic workflow is an idea to try. It may fail or waste work. Read the traces of past
runs, change one thing and measure again. In this synthetic weekly deck refresh, three charts share one fetch
of the same pull requests. Safety is never experimental: the agent stays read-only and a person reviews the pull request.

#### Keywords

agentic workflows, first spark, iteration, traces, measurement, optimization, safety, weekly deck refresh, human review

#### Captions

- The weekly refresh just ran. Should we expect it to work perfectly?
- No. Version one is a spark. It might break or waste work. That's OK. Safety is the one thing we never experiment with.
- Suppose all three charts look right. How would we even notice wasted work?
- Read the traces, the records of what happened on past runs. In this example, each chart fetched the exact same pull requests.
- How do we know the next version is better?
- Fetch once and share the result. Check that the charts still match, then count the fetches: one instead of three. Keep doing that after each change.

#### Steps

- The first run highlights three identical fetches of the same pull requests, one for each chart.
- The next run fetches the pull requests once and reuses them for the other two charts. The safety rule stays fixed.

#### Reading

[{"type":"text","text":"Version one is a spark. It may break. That's OK. Read the trace. Spot the waste. Iterate. Measure. Optimize."},{"type":"table","caption":"Weekly deck refresh: synthetic run traces","columns":["Workflow","PR volume","PR size","Merge time","Total"],"rows":[["First run","Fetch PRs","Fetch PRs","Fetch PRs","3 fetches"],["Next run","Fetch PRs","Reuse PRs","Reuse PRs","1 fetch"]]},{"type":"text","text":"Safety is never an experiment. Read-only agent. You review the pull request."}]

#### Visualization

slide-type: diagram
analytical-intent: comparison
narrative-pattern: reveal, contrast
techniques: table
composition: juxtaposed
animation: progressive-reveal
devices: direct-labels, highlight
continuity: compares two runs of the weekly refresh from #starts-with-a-prompt; the unchanged human review leads into #factory-definition

### A software factory is made of human agent processes. {#factory-definition}

#### Summary

A software factory is made of human agent processes: a looping belt of four stations where people state intent and
review, and agents draft and check in between, while a green token of work keeps going round.

#### Keywords

software factory, definition, human agent processes, factory mindset, loop, intent, draft, check, review

#### Captions

- So what do you call a process that brings people and agents together to build software?
- A software factory is made of human agent processes.

#### Reading

[{"type":"text","text":"A software factory is made of human agent processes. Below the statement, a dashed belt loops clockwise through four stations: Intent (a person), Draft (an agent), Check (an agent) and Review (a person), then back to Intent. A key marks human stations in purple and agent stations in blue, and a green token of work travels round the loop."}]

#### Visualization

slide-type: concept
narrative-pattern: journey
techniques: flow-diagram
composition: single
animation: outcome-loop
devices: direct-labels
continuity: defines the factory after the Agents are Power Tools band (#process) and before #review-the-process shows how to transform an existing process

### Transform your process {#review-the-process}

#### Summary

Band header (Transform your process): from replacing to weaving; start from where you are and weave agents
into your existing process. Review is the worked example because every team runs it; the same weave transforms
triage, docs, releases and any other process you already run.

#### Keywords

transform your process, review the process, how the factory works, mindset shift, from replacing to weaving, weave
agents in, keep your process, existing processes, code review, agent review, feedback loops, checks, trust, triage,
docs, releases, prompt, chat, skill, pull requests

#### Captions

- The line is safe to run. But we already have processes: chat prompts, review, triage, docs, releases. Do we throw them away and start over for agents?
- No. Start from where you are: the prompt you already type in chat. Reuse it, automate it, then weave agents into review, the process every team runs. The same weave works for the rest.

### Agents review first. Humans meet a clean pull request. {#ready-for-review}

#### Notes

illustrative

#### Summary

Marking a pull request ready for review is a state change: the same pull request goes from draft to ready, and that
event starts agent reviewers in parallel (code, tests, security, maintainability, specs). PR Sous Chef takes their
reviews, applies them and sends the pull request back to the reviewers in a feedback loop until it converges, so a
person only meets a clean pull request with its evidence. On github/gh-aw, pull requests merged 15 Oct to 13 Nov 2026
went from ready for review to merged in a median 1.8 hours (snapshot 14 Nov 2026; one repository, not a controlled
comparison). The flow is illustrative; the number is measured.

#### Keywords

ready for review, pull request review, draft pull request, ready pull request, state change, parallel reviewers, agentic
review, code review, tests, security, maintainability, specs, PR Sous Chef, feedback loop, review pass, converge, Copilot
coding agent, evidence, time to merge, median, github/gh-aw, show evidence, measured, illustrative

#### Captions

- Now review. That workflow opens a draft pull request. Does a human still read every line of it, like before?
- Not anymore. We keep the same pull request and the same button, and weave agents in: Ready for review flips that same pull request from draft to ready, and the flip starts five agent reviewers at once.
- Five reviews landing at once. Who acts on all of them?
- PR Sous Chef. It eats the reviews, applies them and sends the pull request round again, so agents check the fixes, not you.
- So a person only shows up at the end, on a clean pull request?
- Right. On gh-aw, ready for review to merged took a median 1.8 hours. One repo, not a controlled test.

#### Steps

- The flip starts the reviewers: the Ready for review button is pressed and the same pull request card changes state,
  from a dashed grey Draft to a solid green Ready; that event fans out to five purple agent reviewers in parallel: code,
  tests, security, maintainability, specs. Each bar fills at its own pace and ticks when done.
- PR Sous Chef: the reviews flow into a purple PR Sous Chef node that applies them; a purple feedback loop runs from
  Sous Chef back to the reviewers, a dot rides it once per review pass, three pass marks light and the label turns to
  converged.
- Clean PR: a green clean pull request comes out with its evidence (reviews applied, tests pass, evidence linked). Only
  now does a person appear: Mona reviews and merges a clean pull request.
- Peak, measured: a blue bracket spans ready for review to merged, and the number reads 1.8 h, the median on github/gh-aw
  for pull requests merged 15 Oct to 13 Nov 2026 (snapshot 14 Nov 2026; one repository, not a controlled comparison).

#### Reading

[{"type": "text", "text": "Illustrative flow, left to right. Heading: Agents review first. Humans meet a clean pull request."}, {"type": "table", "caption": "One pull request through ready for review (illustrative)", "columns": ["Stage", "Who", "What happens"], "rows": [["Draft pull request", "Agent", "The agent opens the pull request as a draft and is still working on it"], ["Ready for review", "Event", "The same pull request changes state from Draft to Ready; that event starts the reviewers"], ["Parallel reviewers", "Five agents", "Code, tests, security, maintainability and specs review at the same time"], ["PR Sous Chef", "Agent", "Takes the reviews and applies them"], ["Feedback loop", "PR Sous Chef to reviewers", "Sends the pull request back for another review pass until it converges"], ["Clean PR + evidence", "Human", "Reviews applied, tests pass, evidence linked; a person reviews and merges a clean pull request"]]}, {"type": "text", "text": "Measured: median 1.8 hours from ready for review to merge on github/gh-aw, pull requests merged 15 Oct to 13 Nov 2026, snapshot 14 Nov 2026, n = 678 reviewed pull requests; one repository, not a controlled comparison. Also 938 of 1,263 merged pull requests checked by agents first, 1,337 reviews and 965 Copilot fix commits. In gh-aw, reviewer workflows start on ready_for_review and the PR Sous Chef workflow (.github/workflows/pr-sous-chef.md) nudges the Copilot coding agent to apply their reviews; the five reviewer lanes follow the talk's slide and the three review passes are illustrative."}]

#### Visualization

slide-type: data
analytical-intent: flow
narrative-pattern: journey, reveal
techniques: flow-diagram, big-number
composition: sequential
animation: progressive-reveal
devices: annotation, highlight, direct-labels, evidence-drill
continuity: brings the Transform your process band to its worked example, the review process teams already run with agents woven in; follows the pull request through the PR Sous Chef review loop to a person; hands off to #feedback-loops, which lifts that loop out of review into a pattern for any process

### Open loop, agents drift. Close the loop and they converge. {#feedback-loops}

#### Notes

illustrative

#### Summary

An agent run open loop, fire and forget, drifts away from its intent. Control systems keep a process on target by
closing the loop: the intent is the setpoint, the agent is the plant, CI, tests, agent reviewers and evals are the
sensor, and a controller turns the error between intent and measured output into the next fix. Mostly proportional (P)
correction does the work; a little integral clears lingering drift and a little derivative damps overshoot. Too much
gain thrashes, too little never arrives. Reliability is a property of the loop you build, not of the agent. The traces
are illustrative.

#### Keywords

feedback loops, control systems, control theory, closed loop, open loop, PID controller, proportional control, integral,
derivative, gain, setpoint, error, plant, sensor, controller, CI, tests, agent reviewers, evals, stability, convergence,
drift, overshoot, reliability, illustrative

#### Captions

- Last slide the reviewers looped on one pull request. Isn't a sharper prompt enough to keep an agent on track?
- A prompt is open loop: fire and forget. Nothing measures the output, so it drifts off the intent. These traces are illustrative, not measured.
- So what changes when you close the loop?
- A sensor, your CI, tests, reviewers and evals, measures the output. The gap to the intent is the error, and a controller turns it into the next fix.
- Control engineers say PID. How much of that do we need?
- Mostly P: fix in proportion to the error. A little I for drift, a little D for overshoot. Review was one loop; triage, docs and releases close the same way. Reliability isn't in the agent; it's in the loop you build.

#### Steps

- Open loop, illustrative: intent goes straight to the agent, fire and forget. On the chart of output over agent rounds
  a dashed orange trace rises toward the blue dotted setpoint, overshoots it and keeps drifting away.
- Close the loop: a green sensor (CI, tests, reviewers, evals) measures the output and feeds it back; it is compared
  with the intent, the orange difference is the error, and a black controller turns the error into the next fix. A
  signal circulates the loop; an orange bracket marks the error on the chart.
- PID, mostly P: inside the controller three black bars, a long P (fix in proportion to the error), a short I (clear
  drift that lingers) and a shorter D (damp the overshoot), with u = Kp·e + Ki·∫e dt + Kd·de/dt. Too much gain
  thrashes, too little never arrives. A solid green closed-loop trace overshoots once and settles on the setpoint.
- Peak, an original line from this talk: “Reliability isn't a property of the agent. It's a property of the loop you
  build.”

#### Reading

[{"type": "text", "text": "Illustrative control-loop diagram beside an illustrative output trace. Heading: Open loop, agents drift. Close the loop and they converge."}, {"type": "table", "caption": "The control loop mapped to agents (illustrative)", "columns": ["Control-systems part", "In the factory", "Role"], "rows": [["Setpoint", "Intent: the spec in the issue", "Where the output should be"], ["Plant", "The agent and the codebase it changes", "The system being driven"], ["Sensor", "CI, tests, agent reviewers, evals", "Measures the output"], ["Error", "Intent minus measured output", "How far off the work is"], ["Controller", "The process that turns the error into the next prompt or fix", "Correction, mostly proportional"]]}, {"type": "table", "caption": "PID weights, mostly P (illustrative)", "columns": ["Term", "Weight", "What it does"], "rows": [["P, proportional", "Large", "Fix in proportion to the error"], ["I, integral", "Small", "Clear drift that lingers"], ["D, derivative", "Smaller", "Damp the overshoot"]]}, {"type": "text", "text": "Formula: u = Kp·e + Ki·∫e dt + Kd·de/dt. Too much gain thrashes, too little never arrives. Illustrative trace: open loop rises, overshoots and drifts away from the setpoint; closed loop overshoots once and settles on it. Quote, an original line from this talk: Reliability isn't a property of the agent. It's a property of the loop you build."}]

#### Visualization

slide-type: diagram
techniques: flow-diagram, line-chart
composition: juxtaposed
animation: progressive-reveal, outcome-loop
devices: annotation, direct-labels, reference-line, highlight
continuity: lifts the review loop in #ready-for-review into a control loop any transformed process can close; #aspire-qa-loops puts another loop inside a single agent run

### Close the loop inside the agent. {#aspire-qa-loops}

#### Summary

GitHub schedules Aspire DevOps QA and brings the resulting pull request to review. Inside one run, a virtual
user tests a client/server app through its browser client, Go API server and PostgreSQL. The agent follows
OpenTelemetry traces, fixes the code, restarts the stack and repeats the task. Azure is one possible host,
but this test ran locally. On 5 Dec 2026, all four concurrent API calls for the Value tab succeeded but each took 13.4–14.5 seconds.
After the SQL fix the same calls took about 2.0–2.2 seconds each. These are measurements reported in
githubnext/gh-cao#22229 on a local Aspire stack with synthetic GitHub data, not production traffic.

#### Keywords

Aspire DevOps QA, githubnext/gh-cao, agentic workflows, GitHub Actions, inner loop, outer loop, virtual user,
client/server app, browser client, Go API server, Azure, Playwright, Chromium, OpenTelemetry, OTel, PostgreSQL,
query planning, synthetic data, replay, regression test

#### Captions

- Does the agent have to wait for a reviewer to tell it what went wrong?
- No. GitHub schedules the run and handles review. Inside that run, the agent can try a task, fix a problem and try again.
- Is the agent just calling an API?
- It tests the whole client/server app. A virtual user opens the Value tab in a browser. The browser calls the Go API server, which queries PostgreSQL.
- Do I need to deploy that to Azure first?
- No. Azure is one possible host. This test ran locally with Aspire. The collector got synthetic GitHub data, but the app and database were real.
- All four calls succeeded. So what went wrong?
- Each took about fourteen seconds. OpenTelemetry traces pointed to PostgreSQL. The database spent seconds planning a query that ran in milliseconds.
- How did the agent know the fix worked?
- It limited SQL inlining, restarted the stack and replayed just that tab. About two seconds per call. The pull request came with that comparison and a regression test.

#### Steps

- Inside GitHub's scheduled QA loop, the agent follows OpenTelemetry traces to PostgreSQL. Query planning accounts
  for seconds of waiting despite no errors.
- The agent fixes the SQL, restarts the stack and replays Value. Each of the four calls now takes about 2.0 to
  2.2 seconds instead of 13.4 to 14.5. The draft goes back to GitHub for review and merge.

#### Reading

[{"type":"text","text":"Close the loop inside the agent. Test the whole client/server app: a virtual DevOps user drives the browser client with Playwright in Chromium. The browser calls the Go API server, which queries PostgreSQL. Azure is an optional host. This test ran locally, not on Azure."},{"type":"text","text":"Outer loop: GitHub schedules Aspire DevOps QA every 30 minutes unless a QA pull request is open. A verified fix goes to GitHub as a draft for review and merge. Inner loop: open the Value tab, inspect OpenTelemetry traces, fix the SQL, restart the stack and replay the same tab."},{"type":"table","caption":"Value tab: four concurrent API calls, duration per call","columns":["Attempt","Reported range"],"rows":[["First try","13.4–14.5 seconds"],["After restart","About 2.0–2.2 seconds"]]},{"type":"text","text":"No API requests failed and no error spans were recorded. PostgreSQL child spans took 12.8–13.5 seconds. EXPLAIN isolated planning. Limiting SQL inlining to six levels reduced planning for one captured statement from 8,028 to 659 milliseconds. Only Value was replayed. Source: githubnext/gh-cao run 47544624442 and pull request #22229, 5 Dec 2026. One local Aspire stack with a real dashboard, Go server, collector and PostgreSQL, and a synthetic GitHub API. Not production."}]

#### Visualization

slide-type: data
analytical-intent: comparison, flow
narrative-pattern: reveal, contrast
techniques: flow-diagram, big-number
composition: nested
animation: progressive-reveal
devices: direct-labels, annotation, highlight
continuity: turns #feedback-loops into a measured example inside one agent run; #trust-your-process asks how much human review remains once the PR carries evidence

### Add checks until a 30-second skim is enough. {#trust-your-process}

#### Notes

illustrative

#### Summary

If every pull request needs deep human review, you don't trust your process. Reading every line of one pull request
costs an hour of a person's attention; when CI, tests, agent code and security reviewers and safe outputs have already
done the deep work, a thirty-second look at intent, summary and evidence is enough, and the same hour of attention can
land many pull requests instead of one. The skim is earned by the checks, not by carelessness: the human still looks.
Improve your process, accelerate your factory. The race is illustrative arithmetic, not a measurement.

#### Keywords

human review, deep review, skim, trust, process, review time, review cost, human attention, pull requests, CI, tests,
agent reviewers, security review, safe outputs, checks, merge, throughput, accelerate, side-by-side race, illustrative

#### Captions

- The loop is closed. So why does every agent pull request still eat an hour of someone's careful review?
- Because the checks aren't trusted. If every PR needs deep human review, you don't trust your process. That's a process bug, not a people problem.
- Then what lets a person get away with thirty seconds instead?
- CI, tests, an agent code reviewer, a security reviewer and safe outputs already did the deep work. You still look: intent, summary, evidence.
- And what does that buy over one hour of attention?
- One pull request, or a hundred and twenty. Illustrative arithmetic, not a measurement. Improve your process. Accelerate your factory.

#### Steps

- Illustrative. The blue lane, 1H REVIEW: you read every line of one pull request because the checks aren't trusted; a
  60-minute bar of your attention fills as the lines turn blue, and one pull request is merged.
- The green lane, 30SEC SKIM, earns its speed first: named checks stack up and tick green (CI build, tests, purple agent
  code review and agent security review, safe outputs), and you still look at each pull request's intent, summary and
  evidence.
- The race over the same hour: a shared clock runs 0 to 60 minutes; the blue lane merges 1 while the green bar fills in
  120 thirty-second slivers and 120 merge icons fill the same grid (60 min ÷ 30 s = 120 skims, assuming small PRs and
  no context switches).
- Close, from the talk: Improve your process. Accelerate your factory.

#### Reading

[{"type": "text", "text": "Illustrative side-by-side race over the same hour of human attention. Heading: Add checks until a 30-second skim is enough. Lede: If every PR needs deep human review, you don't trust your process."}, {"type": "table", "caption": "Two ways to spend one hour of review (illustrative)", "columns": ["Lane", "What the human does", "Already checked", "Time per pull request", "Merged in the hour"], "rows": [["1H REVIEW (blue)", "Reads every line of one pull request", "Checks aren't trusted", "60 min", "1"], ["30SEC SKIM (green)", "Looks at intent, summary and evidence", "CI build, tests, agent code review, agent security review, safe outputs", "30 s", "120 (60 min ÷ 30 s)"]]}, {"type": "text", "text": "The counts are arithmetic on the premise, not a measurement. Close: Improve your process. Accelerate your factory."}]

#### Visualization

slide-type: data
analytical-intent: comparison
narrative-pattern: contrast, accumulation
techniques: unit-chart, stacked-bar, big-number
composition: juxtaposed
animation: playhead, progressive-reveal
devices: direct-labels, pictograms, annotation, highlight
continuity: answers the question #aspire-qa-loops closes on (what does the reviewer still need to check?) by comparing the cost of deep review with a skim backed by checks; closes the Transform your process band and hands off to #factory-mindset

### Stop manually translating intent into code. {#factory-mindset}

#### Notes

illustrative

#### Summary

Engineer processes that create trusted features: the same code tiles, placed one at a time by hand, snap into a
factory grid that takes intent in and ships pull requests through your review.

#### Keywords

factory mindset, intent, process, trusted features, reviewed pull requests, agentic workflows, thesis, mosaic

#### Captions

- We've made the process safe and woven agents into review. But what are we actually building? Loose parts everywhere, and you place each one by hand. Every tile is a line of code someone typed. Is that really the job?
- It's how most of us still work: read the request, translate it, place one piece, then the next. Slow, and a bit crooked.
- So what changes when the same pieces become a process instead?
- Intent goes in at the top and the line rebuilds the code, row by row. You move to the gate at the end: most pull requests get your check, some go back. Now let's keep the line moving steadily.

#### Steps

- "Engineer processes that create trusted features." The same tiles snap into an ordered factory grid. Intent goes in
  at the top and the scan rebuilds the code row by row; each change comes out as a pull request at your review gate,
  where most get a check and some are sent back.

#### Reading

[{"type": "text", "text": "Illustrative. Two statements: \"Stop manually translating intent into code.\" and \"Engineer processes that create trusted features.\" Beside them, a pixel mosaic of coloured tiles, some holding code glyphs. First only the first statement shows; loose, faded tiles lie around the mosaic frame and a person places them into it by hand, one at a time and slightly crooked. On the next step the second statement appears and the same tiles snap into an ordered grid that works as a factory: an intent card drops in at the top, a scan line passes through the grid lighting each row it rebuilds, and each change comes out as a pull request at a \"you review\" gate, where most get a check and some are sent back, again and again."}]

#### Visualization

slide-type: concept
narrative-pattern: transformation
techniques: illustration, custom:pixel-mosaic
composition: juxtaposed
animation: morph, outcome-loop
devices: direct-labels
continuity: reprises the factory-mindset image after the Transform your process band; hands off to #the-steady-factory and #steady-throughput, which show how to keep that line moving predictably

### The Steady Factory {#the-steady-factory}

#### Summary

Band header (The Steady Factory): from bursts to subscriptions; a factory pays off by being reliable, predictable and manageable, so slow, steady agents beat an uncontrolled swarm.

#### Keywords

the steady factory, how the factory works, mindset shift, from bursts to subscriptions, steady throughput, ramp metering, reliability, predictability, manageability, steady agents, agent swarms, tortoise and hare, freight train, subscriptions to goodness, maintenance toil, reclaim your time

#### Captions

- The checks are trusted and the skim is fast. So why not unleash a hundred agents at once?
- Because a factory pays off by being boring: reliable, predictable, manageable. Steady agents you can manage beat a swarm you can't.

### Steady achieves throughput. {#steady-throughput}

#### Notes

illustrative

#### Summary

Two simulated three-lane highways share the same road and the same demand: three diamond-interchange on-ramps fed in
platoons by cross-street signals. Unmetered, platoons merge at once, the merges break down, the jam spills back over the
whole road and the exit discharges about 3,500 vehicles an hour. Metered, ramp signals release one car at a time, holding the density just
downstream of each merge below critical, and the exit carries about 5,400, roughly half again as many from the same road. A
second-order macroscopic traffic model in Saint-Venant form runs in Cracktro's built-in 1D PDE engine; a slide worker
animates the cars and WebGL draws them. Illustrative, not calibrated. The lesson for a factory: release agent work at
the rate review can absorb.

#### Keywords

steady, throughput, flow, traffic, ramp metering, ALINEA, feedback control, stop-and-go waves, traffic jam, capacity
drop, Saint-Venant, Payne-Whitham, Kerner-Konhäuser, PDE, macroscopic traffic model, on-ramp, diamond interchange,
clothoid, acceleration lane, simulation, Web Worker, WebGL, intake, backpressure, review capacity, illustrative

#### Captions

- More workflows means more pull requests. Why not open the gates and let every agent push work in at once?
- Watch two highways with the same road and the same cars. On top, every on-ramp floods in; the merges break down and the jam spills back over the whole road.
- And the bottom road? It has the same on-ramps.
- But each ramp has a meter. Cars wait a moment, merge one at a time, and the freeway stays near capacity: about half again as many cars out of the exit.
- So what does that mean for a factory?
- Steady beats a stampede. Release agent work at the rate review can absorb, and more of it lands.

#### Steps

- Illustrative simulation, running live. Two highways, three lanes eastbound, each with three diamond interchanges whose
  on-ramps curve in on spiral transitions to an acceleration lane under the cross-street overpass. Identical demand:
  cross-street signals release platoons onto each ramp. Top, unmetered: cars pour in, the merges jam and the
  queue spills back until the whole road is pink, stop-and-go; throughput at the exit about 3,500 veh/h. Bottom, metered: a signal at each ramp
  releases one car at a time, blue cars wait at the meter, the freeway stays green; about 5,400 veh/h. The one in-slide step
  reveals the takeaway under the roads: same road, same demand, +50% throughput when the intake is steady.

#### Reading

[{"type": "text", "text": "Illustrative simulation. Heading: Steady achieves throughput. Two simulated three-lane highways share the same road and demand: three diamond-interchange on-ramps fed in platoons by cross-street signals. Top, unmetered on-ramps: platoons merge at once, the merges break down and the jam spills back over the whole road. Bottom, metered on-ramps: ramp signals release one car at a time, holding density just downstream of each merge below critical, so the freeway flows near capacity."}, {"type": "table", "caption": "Simulated steady state at the exit (illustrative, not calibrated)", "columns": ["Highway", "Throughput", "Mean speed"], "rows": [["Unmetered on-ramps", "about 3,500 veh/h", "about 15 km/h, stop-and-go"], ["Metered on-ramps", "about 5,400 veh/h", "about 90 km/h"]]}, {"type": "text", "text": "Model: rho_t + q_x = S and q_t + (q v + c0^2 rho)_x = nu q_xx + rho (Ve(rho) - v) / tau, a second-order Saint-Venant-form traffic model with a Kerner–Konhäuser equilibrium speed, solved by Cracktro's built-in 1D PDE engine using a finite-volume Rusanov scheme on 300 cells in a Web Worker. Meters use ALINEA-style integral feedback on downstream density. Takeaway: same road, same demand, about half again as much throughput when the intake is steady. Release agent work at the rate review can absorb."}]

#### Visualization

slide-type: data
analytical-intent: comparison, temporal
narrative-pattern: contrast
techniques: custom:traffic-simulation, big-number
composition: juxtaposed
animation: custom:continuous, custom:webgl-particles
devices: direct-labels, highlight, evidence-drill
continuity: answers the question #trust-your-process hands off (once checks are trusted, why not let every agent push work in at once?) with a flow lesson from traffic engineering; opens The Steady Factory band after #the-steady-factory and hands off to #tortoise-and-hare, which races a swarm against one steady agent

### Slow and steady wins the race. {#tortoise-and-hare}

#### Summary

A self-running conceptual race, not a measurement: an uncontrolled swarm of agents bursts ahead and merges a quick handful, then stalls
at review as pull requests pile up, agents conflict, merges are reverted and a human has to rescue it; one steady agent keeps
a constant pace, merges on a regular beat, passes review with a small pull request and finishes first. A small hare and
tortoise peek in with La Fontaine's line from Le Lièvre et la Tortue. A factory pays off by being reliable, predictable and
manageable.

#### Keywords

tortoise and hare, La Fontaine, Le Lièvre et la Tortue, Rien ne sert de courir, slow and steady, agent swarm, burst, stall,
review queue, merge conflicts, reverts, steady agents, constant pace, reliability, predictability, manageability, conceptual

#### Captions

- The checks are trusted now. So why not unleash a swarm of agents and let them race?
- Watch it run. For a few seconds the swarm looks great: twelve agents sprint off and merge a handful while the steady agent is barely a fifth of the way.
- So where does the swarm lose the lead?
- At review. Pull requests pile up, agents collide, merges get reverted and someone has to rescue it. All that speed turns into your cleanup.
- And the single agent just keeps going?
- Same pace, small pull requests, a quick skim each time, and it finishes first. La Fontaine knew: rien ne sert de courir, il faut partir à point.
- Then what's the real lesson for a factory?
- It pays off by being reliable, predictable and manageable. You can't schedule a burst, but you can plan around a steady beat.

#### Reading

[{"type": "text", "text": "Conceptual race, not a measurement, that plays by itself in about twelve seconds. Heading: Slow and steady wins the race. Lede: A swarm sprints. Then it hits review. (the second sentence arrives with the stall, about 2.5 seconds in)"}, {"type": "text", "text": "Self-running, about twelve seconds, no presses (reduced motion and stills show the final frame). 0–2.5 s, the burst: twelve swarm agents launch at once and race far ahead, merging a quick handful (Fast start); one steady agent sets off at a constant pace. 2.5–7.5 s, the stall (Then it hits review. joins the lede): the swarm jams at the Review gate; Reviews pile up, Conflicts flash, two agents fall back and two merges turn into reverts (Reverted), and it Needs rescue; the steady agent keeps its pace and passes review (Small PR, quick skim). 7.5–11.5 s, the finish: the steady agent crosses first (Finished first) with ten evenly spaced merges while the swarm is Still stuck and only one agent squeezes through; a sleeping hare and a tortoise peek in with La Fontaine. About 12 s, the close: the race dims and the closing line lands."}, {"type": "table", "caption": "Two lanes in the same race (conceptual)", "columns": ["Lane", "Start", "At review", "Merges", "Finish"], "rows": [["Swarm (pink): many agents at once", "Bursts far ahead", "Reviews pile up, conflicts, reverts, needs rescue", "A quick handful, then two reverted and one late", "Still stuck at the gate"], ["Steady agent (blue): one pace you manage", "Constant pace", "Small PR, quick skim", "Ten, evenly spaced", "Finished first"]]}, {"type": "text", "text": "Peekaboo: a sleeping hare and a tortoise, with La Fontaine, Le Lièvre et la Tortue: « Rien ne sert de courir ; il faut partir à point. » (There's no use running; you have to set off on time.) Close: A factory pays off by being reliable, predictable, manageable."}]

#### Visualization

slide-type: concept
techniques: swimlane, unit-chart, illustration
composition: juxtaposed
animation: playhead, progressive-reveal
devices: direct-labels, pictograms, annotation, highlight
continuity: follows #steady-throughput (a steady intake beats a flood) by racing a swarm against one steady agent through the same review gate, calling back #trust-your-process's quick skim; releases into #freight-not-race-cars, which asks why, if steady wins, setting it up feels slow at first

#### Rank

total: 84.2
scores: thesis 2, arc 3, focus 2, encoding 3, evidence -, voice 3, memorability 2
fingerprint: aa2643542dbd
rubric: 1
ranked: 2026-12-16
why: [object Object]
fix: Keep the steady lane and FINISHED FIRST at full strength in the final frame and mute only the swarm; consider the title 'A steady agent beats a swarm stuck at review'.

### Automation is an investment, it's not free. {#freight-not-race-cars}

#### Summary

A self-running conceptual chart, not a measurement: cumulative work delivered over time. A race car starts instantly and climbs
at one steady slope, one driver and the same effort on every trip. A freight train delivers nothing while its rails are laid
(workflows, checks, permissions, safe outputs and a timetable), then departs with PRs and fixes as cargo, climbs steeply,
passes the car and pulls far ahead. Setting up a factory feels slow because the first stretch is rail-laying; invest in the
rails, because the payoff is steady, massive efficiency.

#### Keywords

freight train, race car, rails, setup cost, crossover, cumulative work, payoff, efficiency, workflows, checks, permissions,
safe outputs, timetable, cargo, pull requests, fixes, schedule, agentic automation, conceptual

#### Captions

- If steady wins, why does building a factory feel so slow at first?
- Because you start by laying rails. Workflows, checks, permissions, safe outputs, a timetable. Meanwhile a quick prompt, the race car, is already delivering.
- So the race car is ahead. When does that change?
- When the train departs. Every trip it hauls a full load of PRs and fixes on schedule, while the car still needs its driver for each lap.
- And that's the crossover on the chart?
- Right, the train passes the car and pulls far ahead. The curves are conceptual, not measured, but the shape is the point.
- So what's the takeaway for a team deciding where to spend time?
- Invest in the rails. The setup is the slow part, and it's what makes every later trip cheap.

#### Reading

[{"type": "text", "text": "Conceptual chart, not a measurement, that plays by itself in about twelve seconds; no values on either axis. Heading: Automation is an investment, it's not free. Lede: Setup feels slow. Then the train pulls away. (the second sentence arrives at the crossover, about 5.4 seconds in)"}, {"type": "text", "text": "Self-running, about twelve seconds, no presses (reduced motion and stills show the final frame). Time runs across, cumulative work delivered runs up. 0–3.9 s, laying the rails: the Race car starts at once (Instant start) and climbs at one steady slope; the freight train delivers nothing yet while its flat rails are laid tie by tie and a checklist fills in: Workflows, Checks, Permissions, Safe outputs, Timetable. About 3.9 s, departure: a locomotive with three wagons carrying a pull request, a check and a merge departs (Departs on the timetable); Cargo: PRs and fixes, shipped on schedule. About 5.4 s, the crossover: the steep train line meets the car's line, a ring marks it, Train passes the car, and the car now reads One driver, same effort every trip. 5.4–11 s: the train climbs far above the car (Hauls a full load every trip) and a bracket at the end reads Pulls far ahead, Same rails, more cargo. About 11.6 s, the close lands."}, {"type": "table", "caption": "Two vehicles on the same time axis (conceptual)", "columns": ["Vehicle", "Start", "Each trip", "After the crossover"], "rows": [["Race car (pink)", "Instant start, delivers from the first second", "One driver, the same effort every trip", "Same slope, falls behind"], ["Freight train (blue)", "Delivers nothing while rails are laid: workflows, checks, permissions, safe outputs, a timetable", "Hauls a full load of PRs and fixes on schedule", "Climbs steeply and pulls far ahead"]]}, {"type": "text", "text": "Close: Invest in the rails. The payoff is steady, massive efficiency."}]

#### Visualization

slide-type: concept
techniques: line-chart, illustration
composition: superposed
animation: playhead, progressive-reveal
devices: direct-labels, annotation, pictograms, highlight
continuity: answers the question #tortoise-and-hare hands off (if steady wins, why does setting up a factory feel slow at first?) by racing a race car against a freight train on one cumulative-work chart, where the slow stretch is rail-laying and the train then passes the car; releases into #subscriptions-to-goodness, which asks what to ship once the train runs on a timetable (a small piece of goodness every day)

#### Rank

total: 87.7
scores: thesis 2, arc 3, focus 2, encoding 3, evidence -, voice 3, memorability 3
fingerprint: 2104e48fb1c8
rubric: 1
ranked: 2026-12-16
why: [object Object]
fix: Use the action-title recipe: “Lay the rails once; ship more on every trip.”

### Don't buy one-offs. Subscribe to goodness. {#subscriptions-to-goodness}

#### Summary

A self-running illustrative month, plus one measured figure. A one-off, one giant agent pull request, lands on day one as a big
spike, then the value it still pays off decays as docs drift, tests rot and dependencies age. Below it, five subscriptions
(docs freshness, test coverage, dependency hygiene, dead-code cleanup, issue triage), each a scheduled agentic workflow, drop
one small, reviewable pull request every day, and every tile stays. On gh-aw, many workflows already run on a daily schedule,
and each one is a subscription. Harvest goodness constantly.

#### Keywords

subscriptions to goodness, one-off, burst, giant pull request, decay, subscription, scheduled workflows, daily workflows,
docs freshness, test coverage, dependency hygiene, dead-code cleanup, issue triage, small pull requests, reviewable, harvest,
continuous improvement, calendar, gh-aw, many daily workflows, measured, show evidence, illustrative month

#### Captions

- The train runs on a timetable now. So what do we ship on it? One huge agent pull request that fixes everything?
- That's a one-off. Watch the top lane: a big spike on day one, then docs drift, tests rot and its value decays within weeks.
- So what fills the timetable instead?
- Subscriptions. Each workflow owns one chore, docs, tests, dependencies, dead code, triage, and drops a small pull request every day. Every tile stays.
- Is anyone actually running that many?
- gh-aw already runs many daily workflows, and each one is a subscription. The month is illustrative. Harvest goodness constantly.

#### Reading

[{"type": "text", "text": "Illustrative month, not a measurement, that plays by itself in about twelve seconds, plus one measured figure. Heading: Don't buy one-offs. Subscribe to goodness. Lede: A one-off spikes once, then decays. (A subscription delivers every day. joins the lede on day eight, about 2.6 seconds in.) Tag: Illustrative month, one tile = one small PR."}, {"type": "text", "text": "Self-running, about twelve seconds, no presses (reduced motion and stills show the final frame). A playhead walks a 30-day calendar, one day every 0.3 seconds. 0.5 s, day one: the One-off lane (pink, One giant agent PR; bar: value still paying off) shows a tall spike, Big burst, done once; the five Subscriptions rows (green, scheduled agentic workflows, one small PR a day each) each get their first tile. Days 2–30, about 0.8–9.2 s: the one-off bars shrink day by day, labelled Docs drift (day 9), Tests rot (day 17) and Deps age (day 25), while every subscription row adds one tile a day and keeps them all. About 9.5 s, end of the month: the one-off lane reads Done once. Then it decays.; a bracket on the subscriptions reads Every day. Small, reviewable, and it all stays. About 10 s, the Peak: gh-aw already runs many daily workflows. Each one is a subscription. with a Show evidence button. About 11 s, the close lands."}, {"type": "table", "caption": "Two ways to spend the timetable (illustrative month)", "columns": ["Lane", "Day one", "Days 2–30", "End of the month"], "rows": [["One-off (pink): one giant agent PR", "A big spike, done once", "Value decays: docs drift, tests rot, deps age", "Done once. Then it decays."], ["Subscriptions (green): docs freshness, test coverage, dependency hygiene, dead-code cleanup, issue triage", "One small PR each", "One small, reviewable PR each, every day", "Thirty tiles per row, and they all stay"]]}, {"type": "text", "text": "Measured: gh-aw already runs many daily workflows (144 workflows in github/gh-aw .github/workflows with a daily schedule, snapshot 17 Nov 2026 (the point-in-time count shown on #week-of-daily-runs; recount with cracktro/refresh/week-of-daily-runs.md, whose 15 Dec 2026 re-measure found 146, not material); the stage says many. Show evidence quotes gh-aw's schedule syntax docs (fuzzy daily schedules). Close: Harvest goodness constantly. Every small win stays."}]

#### Visualization

slide-type: concept
techniques: unit-chart, bar-chart, illustration
composition: juxtaposed
animation: playhead, progressive-reveal
devices: direct-labels, annotation, pictograms, evidence-drill, highlight
continuity: answers the question #freight-not-race-cars hands off (once the rails run on a timetable, what do you ship on them?) with a calendar month where a one-off spike decays while five daily subscriptions add a small tile every day, noting that gh-aw already runs many daily workflows; releases into #eat-the-toil, which asks what those subscriptions buy the people in the factory

#### Rank

total: 81.8
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 2, voice 3, memorability 2
fingerprint: 6d3ec757af09
rubric: 1
ranked: 2026-12-16
why: An action title that is true from frame one. A playhead-driven month builds Establisher (spike), then build (decay with drift, rot and age), then Peak (measured 144), then Release ('Harvest goodness constantly'). The captions are question-led and hand off cleanly. Points are lost for three accent hues, lanes in different units, a cryptic source tail, and dark-theme captures that render light.
fix: Apply the visual-language.md 'one accent' technique with a juxtaposed small-multiples layout on a shared value axis: two lanes measured the same way, muted heading. Fix the dark tokens and trim the source line. New title: 'One-offs decay. Subscriptions compound.'

### Eat the maintenance toil. Reclaim your time. {#eat-the-toil}

#### Summary

A self-running workweek drawn as a hundred tiles, one per percent, from an external study, not a gh-aw measurement. In a Microsoft
survey of 484 developers (Kumar et al., Time Warp, ICSE SEIP 2025), coding was only about 11% of the actual week and
architecting and design about 6%, so creative work is about 17%. An agent then eats the chores those developers most asked
to automate (documentation, environment setup, tests, task tracking, security and compliance, incidents), and the creative
share grows to about 35%, the ideal week they described. That is not the ceiling: the agent stays parked facing the next
grey tiles, and the menu has more chores. Eat the maintenance toil, reclaim your time.

#### Keywords

eat the toil, maintenance toil, reclaim your time, developer time, how developers spend their time, Time Warp, Kumar et al.,
ICSE SEIP 2025, Microsoft survey, 484 developers, actual vs ideal workweek, coding 11%, creative time, documentation,
environment setup, tests, task tracking, security and compliance, incidents, waffle chart, external study

#### Captions

- Subscriptions keep the factory running every day. But what do they actually buy the people in it?
- Time. Watch one workweek, one tile per percent. In a Microsoft survey of 484 developers, coding was only about 11% of the week, and design about 6%.
- So where does the rest of the week go?
- Meetings, debugging, reviews, and the chores developers say they'd hand off first: docs, environment setup, tests, task tracking, security, incidents.
- And if agents eat those chores?
- The time comes back. Those same developers said their ideal week is about 35% creative work, coding and design, twice what they get.
- Is 35% the ceiling?
- No, it's what they asked for today. The menu has more chores, and every one an agent eats gives more time back. Eat the maintenance toil, reclaim your time.

#### Reading

[{"type": "text", "text": "External study, not a gh-aw measurement, that plays by itself in about nine seconds. Heading: Eat the maintenance toil. Reclaim your time. Lede: Developers spend about 11% of their week coding. (Agents can eat the chores around it. joins the lede when the agent starts eating, about four seconds in.) Tag: External study, one tile = 1% of a workweek."}, {"type": "text", "text": "Self-running, about nine seconds, no presses (reduced motion and stills show the final frame). 0.3–2.3 s: a 20 by 5 waffle of one workweek fills tile by tile, one tile per percent; 17 tiles are blue, Creative work: coding, design, and the rest are grey, Everything else. 2.6 s: Actual week ≈17%, Coding ≈11% + design ≈6%. 3 s: on the right, Chores they want automated, six bars counting the developers who named each in open answers. About 4–7 s: an agent, a chomping disc, walks the week from the last creative tile and eats eighteen grey tiles, three per chore; each eaten tile turns blue with a check, Reclaimed, and each chore gets a check as its three tiles go. About 7.4 s: an arrow lands on Ideal week, what they want ≈35%, Coding ≈20% + design ≈15%, Twice the creative time. And more to eat. The agent stays parked at the edge of the ideal week, facing the next five grey tiles, now outlined in dashed blue, and the menu adds More: communication, deployment, monitoring. About 8.4 s, the close lands."}, {"type": "table", "caption": "Chores developers want automated (Kumar et al. 2025, Table IV, open answers naming each)", "columns": ["Chore", "Developers naming it"], "rows": [["Documentation", "82"], ["Environment setup and maintenance", "66"], ["Writing and maintaining tests", "60"], ["Task tracking and backlog", "47"], ["Security and compliance", "40"], ["Incident and customer issue management", "38"]]}, {"type": "table", "caption": "Creative share of the workweek (coding plus architecting and design)", "columns": ["Week", "Coding", "Architecting and design", "Creative share"], "rows": [["Actual", "≈11%", "≈6%", "≈17%"], ["Ideal, as the same developers described it", "≈20%", "≈15%", "≈35%"]]}, {"type": "text", "text": "Source (external study, not a gh-aw measurement): Kumar, Goel, Zimmermann, Houck, Ashok and Bansal, Time Warp: The Gap Between Developers' Ideal vs Actual Workweeks in an AI-Driven Era, ICSE SEIP 2025 (arXiv:2502.15287), a survey of 484 Microsoft developers in India and the US, June to July 2024. The rest of the actual week goes to communication and meetings (≈12%), debugging (≈9%), code reviews (≈5%) and other tasks. The ideal week is what these developers asked for, not a limit: Table IV also names communication (33), deployment (26), code review (25) and infrastructure monitoring (23) among other tasks to automate. The eating is illustrative: three tiles per chore is not a measured saving, but both percentages are the survey's. Close: Let agents eat the toil. Keep the creative work."}]

#### Visualization

slide-type: concept
techniques: unit-chart, bar-chart, illustration, big-number
composition: juxtaposed
animation: playhead, progressive-reveal
devices: direct-labels, annotation, pictograms, highlight
continuity: answers what the subscriptions in #subscriptions-to-goodness buy the people in the factory (their creative time) with an external study of developers' actual and ideal workweeks, where an agent eats the chores they want automated and stays parked at the next toil, leaving room to give back more than the ideal week; closes The Steady Factory band and hands off to #scale-the-factory and #factory-of-factories

### Scale the factory {#scale-the-factory}

#### Summary

Band header (Scale the factory): from one repo to many; stop building each factory by hand, grow one into many and keep them consistent.

#### Keywords

scale the factory, how the factory works, mindset shift, from one repo to many, factory of factories, enterprise campaigns, many repositories, consistency

#### Captions

- One repository's factory runs steady. What happens when there are hundreds of repositories?
- You stop building each factory by hand: one prompt grows a factory per repo, and one campaign reaches them all.

### Every repo's factory differs. A person still merges. {#factory-of-factories}

#### Notes

illustrative

#### Summary

Building a factory is itself a prompt: "/agentic-workflows make me a factory for …" produces one repository's factory
(daily improvers and intent, a coding agent, a pull request, agent reviewers and a person who merges, with a fix loop).
That factory can be copied and adapted for every repository, so factories multiply and each one differs: more or fewer
reviewers and improvers, a triage agent, a fix loop, a different engine. What never mutates is the human merge. The
factories, mutations and counts are illustrative.

#### Keywords

factory of factories, /agentic-workflows, prompt, workflow generation, process factory, budding, small multiples,
mutation, no two alike, agent reviewers, daily improvers, triage agent, fix loop, engine, Copilot, Claude, person merges,
human in the loop, scale, 128 repositories, close-up, illustrative

#### Captions

- If a workflow can clean the factory, can a workflow build the next factory?
- Yes. You type one prompt: make me a factory for this repo. Out comes improvers, a coding agent, agent reviewers, and a person who merges.
- One factory is nice. What happens when every repository wants one?
- It buds. Each copy adapts to its repo: more reviewers, no improvers, a triage agent, a different engine. Sorted by gene, no two cells match.
- Pick any copy. What changed, and what didn't?
- Repo 105 added triage and a reviewer, and dropped the improvers and the fix loop. Light every merge dot: that's the design rule. Illustrative, not a fleet count.

#### Steps

- Illustrative. The speaker's prompt types itself across the slide: /agentic-workflows (green) make me a factory for …
- The prompt shrinks to a command bar ("… for this repo") and produces one factory: two daily improvers file intent as an
  issue, Copilot codes it, a pull request, two agent reviewers, a person merges (green ring), with a dashed fix loop back
  to Copilot.
- The factory folds into its cell of a 16×8 grid and buds, faster and faster, into 128 copies, one per combination of
  five genes, sorted so the grid reads by gene: columns are blocks of 1–4 reviewers with 0–3 improvers inside; rows are
  Copilot or Claude, with or without a triage agent and a fix loop. Every copy keeps a green merge dot. Below, a gene key:
  across, reviewers and improvers; down, engine, triage and fix loop.
- The grid dims and repo 105's factory is magnified: a triage agent and a third reviewer marked as added, Claude codes, and,
  faded in place, the daily improvers and fix loop it dropped; a person still merges.
- Everything in the grid fades except the 128 merge dots, which grow. Under the close-up: The merge never mutates.

#### Reading

[{"type":"text","text":"Illustrative diagram. Heading: Every repo's factory differs. A person still merges. First, a prompt types itself in large monospace: \"/agentic-workflows\" in green, then \"make me a factory for …\". The prompt shrinks to a command bar ending \"this repo\" and a factory assembles left to right: two daily improver agents above feed an intent issue; Copilot codes it into a pull request; two agent reviewers check it; a person, ringed in green, merges; a dashed fix loop runs from the reviewers back to Copilot. The factory folds into its cell of a 16 by 8 grid and buds into 128 tiny copies, one per combination of five genes, sorted so the grid reads by gene: columns are blocks of 1 to 4 reviewers, each with 0 to 3 improvers; rows are Copilot or Claude, with or without a triage agent and a fix loop. Every copy ends in a green merge dot. The grid is headed \"One factory per repo, 128 repos, no two alike\", with a gene key below: across, reviewers and improvers; down, engine, triage and fix loop. Next, the grid dims and repo 105's factory is magnified in a panel: a triage agent and a third reviewer marked as added, Claude codes, and the daily improvers and fix loop it dropped shown faded; a person still merges. Last, everything in the grid fades except the 128 merge dots, which grow, and a line under the close-up reads: The merge never mutates. Source line: Illustrative, not a fleet measurement, 128 gene mixes of one prompt's factory, after the gh-aw cracktro #workflows-process-factory."}]

#### Visualization

slide-type: diagram
techniques: small-multiples, flow-diagram
composition: sequential, nested
animation: progressive-reveal, morph, semantic-zoom, custom:budding
devices: highlight, direct-labels, annotation
continuity: opens the Scale the factory band after #eat-the-toil closes The Steady Factory, answering the question #scale-the-factory asks (what happens with hundreds of repositories?) with the speaker's prompt and its budding copies; hands off to #enterprise-campaigns, which coordinates work across many repositories' factories

### Write a campaign once. Every enrolled repo runs it. {#enterprise-campaigns}

#### Notes

illustrative

#### Summary

Scaling up to enterprise problems: one control repository (gh cao, Central Agentic Ops, a GitHub Next research
prototype whose interfaces may change) holds centralized campaigns for compliance, security and quality. A dispatcher
ranks the repositories and sends one worker per repository with a one-mission prompt; each enrolled repo factory runs the
campaign locally and keeps the result. A campaign is promoted from review to limited live to scheduled live, and a repo
that is not enrolled never connects. Centralized campaigns, many repositories, less maintenance toil. Simulated and
illustrative, not operational data.

#### Keywords

enterprise, centralized campaigns, gh cao, Central Agentic Ops, control repo, dispatcher, worker, one repo per worker,
one mission per prompt, repo factories, compliance, security, quality, staged rollout, review, limited live, scheduled
live, enrolled, not enrolled, hub and spoke, less maintenance toil, research prototype, illustrative

#### Captions

- Every repo now has its own factory. But who keeps compliance, security and quality consistent across a thousand of them?
- One control repo. It holds centralized campaigns: compliance, security, quality. Change a campaign there, not in every repo.
- How does a campaign reach the repos without one giant agent touching everything?
- A dispatcher ranks the repos and sends one worker per repo, one mission per prompt. Security goes to one repo for review first.
- And when review looks good?
- Promote it: four repos, then every enrolled repo on a schedule. The unenrolled one never connects. Illustrative, and gh cao is a research prototype.

#### Steps

- Illustrative. The control repo card (gh cao, research prototype) lists three centralized campaigns: Compliance,
  Security, Quality. A dashed worker prompt reads: one repo, one mission, "Audit this repo. File one issue." To the right,
  a grid of twelve repo factories, A to K enrolled and L dashed grey: not enrolled, never connects.
- The dispatcher appears between them and wires to every enrolled factory. Security enters review: one worker travels to
  repo factory A, whose Security slot turns green. Tally: 1 of 11 repos.
- Security is promoted to limited live: workers go to B, C and D, one each; their Security slots turn green. Tally: 4 of 11.
- Security is promoted to scheduled live: workers fan out to E through K and every enrolled Security slot turns green; L
  stays disconnected. Tally: 11 of 11.
- Peak: Compliance and Quality roll out the same way; every slot of every enrolled factory is green and all three
  campaigns read scheduled live. Below: Change a campaign once. 11 repo factories follow.

#### Reading

[{"type":"text","text":"Illustrative diagram. Eyebrow: Scaling up to enterprise problems. Heading: Write a campaign once. Every enrolled repo runs it. Lede: Centralized campaigns. Many repositories. Less maintenance toil. On the left, a control repo card labelled gh cao, research prototype, lists three centralized campaigns in purple: Compliance, Security and Quality, each with a stage pill and a tally of repos. Under it a dashed worker prompt reads: one repo, one mission, Audit this repo. File one issue. A purple dispatcher node that ranks repos connects the campaigns to a trunk feeding a grid of twelve repo factory cards, A to L, each with three slots for compliance, security and quality. Repo factory L is dashed grey: not enrolled, never connects. Step by step, Security moves from review to limited live to scheduled live: a single worker dot travels to repo factory A, then to B, C and D, then to E through K, and each Security slot turns green as its worker finishes; the tally climbs from 1 to 4 to 11 of 11 repos. At the peak, Compliance and Quality roll out the same way, every slot of the eleven enrolled factories turns green, all three pills read scheduled live, and a line reads: Change a campaign once. 11 repo factories follow. Source lines: Illustrative, simulated rollout, not operational data, campaigns and repos are invented; gh cao, Central Agentic Ops, is a GitHub Next research prototype whose interfaces may change; after the gh-aw cracktro centralized campaigns and dispatcher and worker slides."}]

#### Visualization

slide-type: diagram
techniques: flow-diagram, small-multiples, custom:hub-and-spoke
composition: sequential, juxtaposed
animation: progressive-reveal, staged-transition, custom:travelling-workers
devices: highlight, direct-labels, annotation
continuity: answers the question #factory-of-factories leaves open (every repo has its own factory; how do you keep enterprise concerns consistent across them?) with one control repo whose campaigns roll out to every enrolled factory; closes the Scale the factory band and hands off to #evidence, which asks whether gh-aw's own factory measurably ships

### gh-aw builds gh-aw {#evidence}

#### Summary

Band header (evidence): gh-aw builds itself with agentic workflows; does a factory of agentic workflows actually
ship, run and get adopted?

#### Keywords

evidence, gh-aw, measured, dogfooding, pull requests, workflow runs, adoption

#### Captions

- Big claims are easy. Does any team actually run its own project like a factory?
- The gh-aw team does: its own agentic workflows help build it. So let's check what that line ships, runs and keeps.

### Workflow PRs merge in 55 minutes with a median of 34 lines. {#how-prs-land}

#### Summary

The first test of a factory is shipping: does agent work reach main? Measured on gh-aw: 18,137 pull requests opened from
12 Aug 2025 to the 28 Oct 2026 launch and merged by 13 Nov 2026. The median one merged in 51 minutes (90% within 6.1 h)
and changed 120 lines. The 2,724 pull requests opened by agentic workflows merged in a median 55 minutes with a median of
34 lines: under a third of the median pull request's size, merged within the hour. Correlation, not causation: workflows
scope their own pull requests.

#### Keywords

how PRs land, time to merge, lines changed, pull request size, median, histogram, distribution, workflow PRs,
Copilot coding agent, small pull requests, merged, gh-aw, measured, GitHub API, show evidence

#### Captions

- First test of any factory: does the work actually reach main, or pile up waiting for someone?
- It lands. Eighteen thousand merged pull requests on gh-aw, and the middle one merged in under an hour.
- Fine, but who opened them? Agents dumping giant diffs on reviewers?
- The opposite. Pull requests opened by workflows are tiny: thirty-four lines at the median, under a third of a typical one, and still merged within the hour.
- So small means fast?
- Small means reviewable. It's a correlation, not causation; workflows scope their own work. But that's the factory shipping. Does it keep running all week?

#### Steps

- Measured on gh-aw: a grey histogram of time to merge for 18,137 pull requests grows, bins from under 10 minutes to over
  7 days; a dashed tick marks the median, 51 minutes; 90% merged within 6.1 h.
- A second grey histogram, lines changed per pull request (added + removed, lock files included), bins from under 10 to
  5,000+; a dashed tick marks the median, 120 lines; 90% are under 1,560.
- The 2,724 workflow pull requests light up purple at the foot of every bar, everything else stays grey (Copilot coding
  agent and people, 15,413); purple ticks mark their medians, 55 minutes and 34 lines.
- Peak: Workflow PRs: under a third of the median PR's size, merged within the hour. Correlation, not causation.
  Snapshot 13 Nov 2026.

#### Reading

[
  {"type": "text", "text": "Heading: Workflow PRs merge in 55 minutes with a median of 34 lines. Measured on gh-aw with the GitHub API (snapshot 13 Nov 2026): 18,137 pull requests opened 12 Aug 2025 to 28 Oct 2026 and merged by 13 Nov 2026. Time to merge is merged minus opened; size is lines added plus removed, lock files included."},
  {"type": "table", "caption": "Time to merge, pull requests per bin: workflow PRs and all origins", "columns": ["Bin", "Workflow PRs", "All PRs"], "rows": [["under 10 min", "638", "2,231"], ["10 to 30 min", "447", "4,317"], ["30 min to 1 h", "324", "3,231"], ["1 to 6 h", "1,047", "6,497"], ["6 to 24 h", "243", "1,633"], ["1 to 7 days", "25", "205"], ["over 7 days", "0", "23"], ["Median", "55 min", "51 min"]]},
  {"type": "table", "caption": "Lines changed per pull request, pull requests per bin: workflow PRs and all origins", "columns": ["Bin", "Workflow PRs", "All PRs"], "rows": [["under 10", "519", "1,991"], ["10 to 49", "1,172", "4,174"], ["50 to 199", "676", "4,716"], ["200 to 999", "317", "4,757"], ["1,000 to 4,999", "31", "1,939"], ["5,000 and more", "9", "560"], ["Median", "34", "120"]]},
  {"type": "text", "text": "90% of all pull requests merged within 6.1 hours and changed under 1,560 lines. Other origins: Copilot coding agent from a workflow-written issue 58 min and 102 lines, from a human-written issue 2.2 h and 257 lines, with no linked issue 39 min and 176 lines; other authors 35 min and 187 lines. Peak: Workflow PRs: under a third of the median PR's size, merged within the hour. Correlation, not causation: workflows scope their own pull requests; issues drafted in the Copilot app or CLI count as human-written."}
]

#### Visualization

slide-type: data
analytical-intent: distribution, comparison
narrative-pattern: reveal, contrast
techniques: histogram, stacked-bar
composition: juxtaposed
animation: progressive-reveal
devices: highlight, annotation, direct-labels, reference-line, evidence-drill
continuity: answers the first part of the question #evidence leaves open (does a factory of agentic workflows actually ship?) with measured merge times and sizes; hands off to #week-of-daily-runs by asking whether the factory keeps running all week

### No midnight, no stampede: 144 daily workflows, at most 17 an hour. {#week-of-daily-runs}

#### Summary

A factory has to keep running when nobody is watching, without stampeding the infrastructure it shares. Measured on gh-aw
(snapshot 17 Nov 2026): 144 workflows run on a daily schedule. Placed by the UTC hour of their compiled cron, they fill
every weekday with 144 runs and every weekend day with 111 (33 run on weekdays only). Fuzzy schedules never pick 00–01
UTC, weight 02–05 UTC three times, and scatter the rest: the busiest hour holds 17 workflows, under 12% of the fleet, and
midnight holds none.

#### Keywords

week of daily runs, schedule, daily, fuzzy schedule, scattered cron, cron, UTC, heat map, weekday, weekend, load spikes,
thundering herd, fleet, GitHub Actions, gh-aw, measured, show evidence

#### Captions

- It ships. But a factory runs every day, nobody watching. A hundred and forty-four daily workflows: what happens at midnight?
- Nothing. Every weekday the grid fills hour by hour, and 00 and 01 UTC stay empty.
- So where do they all go?
- The scheduler scatters them. It prefers 02 to 05 UTC, three times the weight, but even the busiest hour holds just seventeen.
- And weekends?
- Lighter: thirty-three are weekday-only. Under twelve percent of the fleet at peak, none at midnight. Spread, not stacked. So how do workflows get better?

#### Steps

- Measured on gh-aw: a grid of seven weekdays by 24 UTC hours fills as a playhead sweeps the day; each cell counts the
  daily workflows whose compiled cron fires in that hour, deeper purple for more; runs a day count up on the right, 144 on
  weekdays and 111 on weekends.
- The scheduler's bands: a dashed outline marks 00–01 UTC, never chosen and empty; a purple outline marks 02–05 UTC,
  weighted ×3, the busiest stretch; the busiest cell is outlined: 17 at 05 UTC on weekdays.
- Saturday and Sunday are outlined: weekends run lighter, 111 runs a day instead of 144, because 33 workflows run on
  weekdays only.
- Peak: The busiest hour holds under 12% of the fleet. Midnight holds none. Snapshot 17 Nov 2026.

#### Reading

[
  {"type": "text", "text": "Heading: No midnight, no stampede: 144 daily workflows, at most 17 an hour. Measured on gh-aw (snapshot 17 Nov 2026): 144 workflows in .github/workflows with a daily schedule, placed by the UTC hour of the first cron in each compiled lock file. Monday to Friday share one row of counts; Saturday and Sunday share another."},
  {"type": "table", "caption": "Daily workflows per UTC hour, weekdays and weekends", "columns": ["UTC hour", "Mon–Fri", "Sat–Sun"], "rows": [["00", "0", "0"], ["01", "0", "0"], ["02", "8", "7"], ["03", "13", "11"], ["04", "8", "8"], ["05", "17", "15"], ["06", "4", "4"], ["07", "7", "5"], ["08", "9", "7"], ["09", "7", "6"], ["10", "7", "4"], ["11", "11", "7"], ["12", "6", "4"], ["13", "5", "2"], ["14", "11", "4"], ["15", "6", "4"], ["16", "0", "0"], ["17", "3", "3"], ["18", "5", "5"], ["19", "3", "3"], ["20", "6", "6"], ["21", "1", "1"], ["22", "3", "1"], ["23", "4", "4"], ["Runs a day", "144", "111"]]},
  {"type": "text", "text": "The fuzzy scheduler never picks 00–01 UTC and weights 02–05 UTC three times over 06–23 UTC. The busiest cell is 17 workflows at 05 UTC on weekdays, under 12% of the fleet; 33 workflows run on weekdays only. Peak: The busiest hour holds under 12% of the fleet. Midnight holds none."}
]

#### Visualization

slide-type: data
analytical-intent: distribution, temporal
narrative-pattern: overview-to-detail, rhythm
techniques: heatmap, bar-chart
composition: juxtaposed
animation: playhead
devices: highlight, annotation, direct-labels, evidence-drill
continuity: answers the question #how-prs-land hands off (does the factory keep running all week?) with a measured week of daily schedules; hands off to #workflows-evolve by asking how the workflows themselves get better

### Forty-two mutations shaped Go Fan. Now its own runs grade the next one. {#workflows-evolve}

#### Summary

A factory improves itself. Measured on gh-aw (snapshot 2 Dec 2026): Go Fan, a daily workflow that reviews one Go
dependency, began as a prompt, became a small Markdown workflow on 29 Nov 2025, and changed through 42 commits by 17 Nov
2026. Eight of those commits are named mutations: selection, strict-mode immunity, a shared import, a cache repair, a
new output, a network fallback, an A/B experiment with graders and an eval, and economy model routing. Since October its
own runs grade prompt variants against each other. The generation 1 prompt and the run, audit, edit loop are an
illustrative simplification.

#### Keywords

workflows evolve, Go Fan, go-fan.md, mutation, selection, genome, git history, commits, A/B experiment, graders, evals,
fitness, continuous improvement, model routing, gh-aw, measured, show evidence

#### Captions

- So how do the workflows themselves get better? Take Go Fan: it reviews one Go dependency every weekday.
- It started as one prompt in November 2025. A year later its Markdown had changed forty-two times.
- Same file the whole time? What changed?
- Eight named mutations. Review recent dependencies first, run in strict mode, import shared tools, fix the cache, fall back when the network is blocked.
- And in October?
- An A/B experiment. Graders and an eval score every run, so its own runs grade the next mutation. Still evolving. But does anyone use what it delivers?

#### Steps

- Measured on gh-aw: 42 grey dots sweep onto a time axis from Nov 2025 to Dec 2026, one per commit to go-fan.md, stacked
  by week; generation 1 on 29 Nov 2025 with an illustrative prompt and run, audit, edit loop; a genome table lists eight
  genes at their first values.
- Dec 2025: mutations 1 and 2 turn purple on the axis; deps flips any → recent first (selection), strict flips false →
  true (immunity).
- Apr–May 2026: mutations 3 to 5; imports reporting → go-source-analysis (gene transfer), cache implicit → state.json
  (repair), output discussion → issue (mutation).
- Aug 2026: mutation 6; network required → fallback (adaptation).
- Peak: 15 Oct 2026, mutation 7 is ringed; experiment — → A/B + graders. Now its runs grade the next mutation: control vs
  candidate prompt, graders for steps and tool failures, an eval for review completeness, a call after 20 runs per variant.
- 3 Nov 2026: mutation 8; model default → router/economy (metabolism). 8 named of 42 commits. Still evolving.

#### Reading

[
  {"type": "text", "text": "Heading: Forty-two mutations shaped Go Fan. Now its own runs grade the next one. Measured on github/gh-aw (snapshot 2 Dec 2026): the git history of .github/workflows/go-fan.md holds 42 commits from 29 Nov 2025 to 17 Nov 2026. Go Fan reviews one Go dependency every weekday. Genes are abridged from the first and current go-fan.md; the generation 1 prompt and the run, audit, edit loop are illustrative."},
  {"type": "table", "caption": "Go Fan's eight named mutations", "columns": ["#", "Changed", "Mutation", "Gene", "First", "Now"], "rows": [["1", "10 Dec 2025", "Selection", "deps", "any", "recent first"], ["2", "19 Dec 2025", "Immunity", "strict", "false", "true"], ["3", "2 Apr 2026", "Gene transfer", "imports", "reporting", "go-source-analysis"], ["4", "1 May 2026", "Repair", "cache", "implicit", "state.json"], ["5", "8 May 2026", "Mutation", "output", "discussion", "issue"], ["6", "27 Aug 2026", "Adaptation", "network", "required", "fallback"], ["7", "15 Oct 2026", "Variants", "experiment", "none", "A/B + graders"], ["8", "3 Nov 2026", "Metabolism", "model", "default", "router/economy"]]},
  {"type": "text", "text": "Peak: since 15 Oct 2026 Go Fan's runs grade the next mutation. An A/B experiment splits runs between a control and a candidate prompt; graders count execution steps and tool failures, an eval checks the module review is complete, and the call waits for 20 runs per variant. 8 named of 42 commits; still evolving."}
]

#### Visualization

slide-type: data
analytical-intent: temporal, comparison
narrative-pattern: journey, transformation
techniques: timeline, dot-plot, table
composition: juxtaposed
animation: progressive-reveal
devices: highlight, annotation, direct-labels, evidence-drill
continuity: answers the question #week-of-daily-runs hands off (how do workflows get better?) with Go Fan's measured lineage; hands off to #delivered-is-not-adopted by asking whether anyone uses what the factory delivers

### Of 5,250 delivered outputs, only 3 in 100 were adopted by a person. {#delivered-is-not-adopted}

#### Summary

Delivered is not adopted. Measured on gh-aw's own workflows (Metrics Collector lifecycle ledger, snapshot 7 Dec 2026):
5,250 safe outputs delivered between 17 Nov and 3 Dec 2026 flow to their adoption state. 3,825 (72.9%) were accepted
with no person asked: 2,972 at delivery, 842 bookkeeping, 11 bot merges or legacy records. 782 (14.9%) are pending or
have no evidence yet, and unknown is not zero; 479 (9.1%) were rejected. Only 164 (3.1%), about 3 in 100, were adopted by
a person, the only adoption that counts as value: 164 of the 1,425 outputs not settled by rule (11.5%). Pull requests
fared best: 103 of 142 merged by a person. Measure that ribbon with gh aw logs --adoption --json before claiming value.

#### Keywords

delivered, adopted, adoption, acceptance, explicit human adoption, safe outputs, lifecycle ledger, metrics collector,
sankey, unknown is not zero, rejected, pull requests merged, value attribution, gh aw logs --adoption, gh-aw, measured,
show evidence

#### Captions

- Over two weeks, gh-aw's own workflows delivered more than five thousand outputs. That's value, right?
- Delivered only means applied. Most were accepted by rule at delivery: comments, reviews, labels, or bookkeeping. No person was asked.
- And the hundreds with no answer yet, or the ones people closed? Count those as failures?
- Unknown isn't zero, and rejected is honest. Only a person's yes counts: about three in a hundred. Pull requests fared best. Measure that ribbon before you claim value.

#### Steps

- First, a purple bar of 5,250 outputs delivered by gh-aw's own workflows over two weeks splits into seven pale purple
  ribbons, one per adoption state; the title's second line waits in grey. Delivered means applied; adopted means a person
  said yes. Then 3,825 (72.9%) turn grey, accepted with no person asked: 2,972 at delivery (comments, reviews, labels),
  842 not applicable bookkeeping, 11 bot merges or legacy records.
- 782 (14.9%) are hatched: 65 pending and 717 unknown with no evidence yet; unknown is not zero. 479 (9.1%) rejected:
  closed, unmerged or reversed.
- Peak: everything else dims, the title's second line turns green and one thin green ribbon remains: 164 (3.1%) adopted
  by a person, the only adoption that counts as value; 164 of the 1,425 not settled by rule (11.5%). Pull requests fared
  best, 103 of 142 merged by a person. Measure it with gh aw logs --adoption --json.

#### Reading

[
  {"type": "text", "text": "Heading: Of 5,250 delivered outputs, only 3 in 100 were adopted by a person. Measured on github/gh-aw: the Metrics Collector lifecycle ledger (metrics/lifecycle.json), 5,250 retained deliveries from 17 Nov to 3 Dec 2026, snapshot 7 Dec 2026. Delivered means an agent's safe output was applied; adopted means a person said yes."},
  {"type": "table", "caption": "Where 5,250 delivered outputs ended up", "columns": ["Adoption state", "Outputs", "Share of delivered", "What it means"], "rows": [["Adopted by a person", "164", "3.1%", "the only kind that counts as value"], ["Bot merge or legacy rule", "11", "0.2%", "3 bot merges, 8 legacy records"], ["Accepted at delivery", "2,972", "56.6%", "comments, reviews, labels: no person"], ["Not applicable", "842", "16.0%", "ledger, memory, coverage uploads"], ["Pending", "65", "1.2%", "still open, awaiting a decision"], ["Unknown", "717", "13.7%", "no evidence yet: not a zero"], ["Rejected", "479", "9.1%", "closed, unmerged or reversed"]]},
  {"type": "text", "text": "Peak: only 164 outputs (3.1%), about 3 in 100, were adopted by a person: 164 of the 1,425 outputs not settled by rule (11.5%). Pull requests fared best: 103 of 142 merged by a person. Coverage is partial (841 runs unavailable), so unknown is not zero. Measure your own fleet with gh aw logs --adoption --json before claiming value."}
]

#### Visualization

slide-type: data
analytical-intent: flow, part-to-whole
narrative-pattern: reveal, contrast
techniques: sankey, big-number
composition: single
animation: progressive-reveal, staged-transition
devices: highlight, direct-labels, annotation, evidence-drill
continuity: answers the question #workflows-evolve hands off (does anyone use what it delivers?) with gh-aw's measured adoption ledger; closes the evidence band and hands off to #factory-metaphor by naming the one number worth measuring

### The factory mindset {#factory-metaphor}

#### Summary

The last slide asks "can I automate a part of this?" under the title The factory mindset.
Three pictures show the metaphor growing in scale from left to right.
A cordless drill with a Copilot badge buzzes over "Agents are power tools." Three Copilot machine tools (triage,
code, review) stamp pull requests that ripen along a moving belt over "Agentic workflows are processes using machine
tools." A sawtooth-roofed factory with smoking chimneys, whose rows of windows light up left to right like production
lines, sits over "Processes make factories." Dashed arrows link the three. Motion stops under motion-off and reduced
motion.

#### Keywords

factory mindset, metaphor, agents, power tools, agentic workflows, processes, machine tools, factories, triage, code,
review, pull requests, closing

#### Captions

- Agents are power tools. Agentic workflows are processes using machine tools.
- And processes make factories. That is the factory mindset.
- Ask yourself: can I automate a part of this?

#### Reading

[{"type":"text","text":"can I automate a part of this?"},{"type":"text","text":"Agents are power tools."},{"type":"text","text":"Agentic workflows are processes using machine tools."},{"type":"text","text":"Processes make factories."}]

#### Visualization

slide-type: concept
narrative-pattern: journey
techniques: illustration
composition: sequential
animation: staged-transition, ambient
devices: pictograms, direct-labels
continuity: follows #delivered-is-not-adopted and ends the deck with the metaphor as three growing pictures, from one agent to many processes
