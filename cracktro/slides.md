# Cracktro slide list

Ordered slides of the factory mindset talk, linked by stable Id (`#<id>`), never by position. Format: one `###`
section `<Heading> {#<id>}` per slide, then `####` fields Notes (optional: `illustrative`), Summary, Keywords and
Captions. Update these sections together with `deck.js` (`scheme: "light"`, Universe skin). The runtime generates the
process and evidence band headers from `BANDS`; they are listed here too. A docs build refreshes captions.js after changes to this list.

Deliberate deviation from the default deck: this is a focused remake of a mainstage talk, not a repository's default
deck. It has no product band and no workflow inventory. The talk states one idea (the factory mindset) with an outside
quote, shows how the factory works in a process band, tests it against gh-aw's own measured factory in an evidence band,
and closes. The title, the two mindset slides and the finale are header-less solo rows. The process band has eight
main-line slides, one above the usual seven, at the author's request. Slides marked `illustrative` are placeholders
until their producers replace them.

### The factory mindset. {#title}

#### Summary

The title: the factory mindset, told through GitHub Agentic Workflows, opens as pixel pieces assemble into one
composition.

#### Keywords

title, factory mindset, GitHub Agentic Workflows, gh-aw, GitHub Universe, opening

#### Captions

- Everyone here ships through pull requests and Actions. So what actually changes when agents join the line?
- We stop typing every change by hand and start building the process that turns intent into reviewed work.

### Stop manually translating intent into code. {#factory-mindset}

#### Notes

illustrative

#### Summary

Engineer processes that create trusted features: the same code tiles, placed one at a time by hand, snap into a
factory grid that takes intent in and ships pull requests through your review.

#### Keywords

factory mindset, intent, process, trusted features, reviewed pull requests, agentic workflows, thesis, mosaic

#### Captions

- Look at the bench: loose parts everywhere, and you place each one by hand. Every tile is a line of code someone typed. Is that really the job?
- It's how most of us still work: read the request, translate it, place one piece, then the next. Slow, and a bit crooked.
- So what changes when the same pieces become a process instead?
- Intent goes in at the top and the line rebuilds the code, row by row. You move to the gate at the end: most pull requests get your check, some go back. We design the line; it keeps shipping.

#### Steps

- "Engineer processes that create trusted features." The same tiles snap into an ordered factory grid. Intent goes in
  at the top and the scan rebuilds the code row by row; each change comes out as a pull request at your review gate,
  where most get a check and some are sent back.

#### Reading

[{"type":"text","text":"Illustrative. Two statements: \"Stop manually translating intent into code.\" and \"Engineer processes that create trusted features.\" Beside them, a pixel mosaic of coloured tiles, some holding code glyphs. First only the first statement shows; loose, faded tiles lie around the mosaic frame and a person places them into it by hand, one at a time and slightly crooked. On the next step the second statement appears and the same tiles snap into an ordered grid that works as a factory: an intent card drops in at the top, a scan line passes through the grid lighting each row it rebuilds, and each change comes out as a pull request at a \"you review\" gate, where most get a check and some are sent back, again and again."}]

#### Visualization

slide-type: concept
narrative-pattern: transformation
techniques: illustration, custom:pixel-mosaic
composition: juxtaposed
animation: morph, outcome-loop
devices: direct-labels
continuity: echoes the title slide's pixel pieces; hands off to the evidence band's reviewed pull requests

### Augmentation. Automation. Reconstruction. {#augmentation-automation-reconstruction}

#### Notes

illustrative

#### Summary

Rothschild et al. describe three stages of AI disruption (augmentation, automation and reconstruction) and place the
most consequential change in reconstruction: workflows rebuilt around delegation, machine-to-machine interaction,
continuous monitoring and auditable constraints. Source: arXiv:2605.29207 (https://arxiv.org/abs/2605.29207).

#### Keywords

augmentation, automation, reconstruction, Rothschild, AI disruption, delegation, continuous monitoring, auditable constraints, quote, arXiv

#### Captions

- Economists have a name for where this is heading. Is AI just helping us do the same work a bit faster?
- That's augmentation, then automation. The big shift is reconstruction: rebuilding the work around delegation, monitoring and auditable constraints. That's a factory.

### How the factory works {#process}

#### Summary

Band header (process): how the factory works; what does it take to make agents safe enough to run every day?

#### Keywords

process, how the factory works, safety, control, review, feedback loops, scale, agentic workflows

#### Captions

- Agents running every day, unattended, sounds risky. What does it take to make that safe?
- Engineering. Contain the agent, review its work, close the feedback loop, and scale only what you trust.

### Engineering makes the dangerous ordinary. {#controlled-explosions}

#### Notes

illustrative

#### Summary

Every car runs on contained explosions inches from the driver's legs; containment, timing and feedback made that
routine, and agents need the same engineering before they run every day.

#### Keywords

engineering, containment, controlled explosions, car engine, safety, metaphor, agents, illustrative

#### Captions

- Would you sit inches from an explosion every time you drive to work?
- You already do: an engine is contained explosions. Containment, timing and feedback made it routine. Agents need that same engineering.

### GitHub Agentic Workflows {#safety-and-control}

#### Notes

illustrative

#### Summary

An agentic workflow is Markdown that states intent and guardrails, run by GitHub Actions, with the agent confined to a
sandbox: a controlled environment.

#### Keywords

GitHub Agentic Workflows, gh-aw, safety and control, Markdown, guardrails, GitHub Actions, sandbox, illustrative

#### Captions

- So where does an agentic workflow actually run, and what keeps it in bounds?
- You write intent and guardrails in Markdown. GitHub Actions runs it, and the agent works inside a sandbox it can't escape.

### The Ready for Review process {#ready-for-review}

#### Notes

illustrative

#### Summary

Marking a draft pull request ready for review starts parallel agentic reviewers and a final agentic step that delivers
a finished pull request with evidence.

#### Keywords

ready for review, pull request review, draft pull request, parallel reviewers, agentic review, evidence, illustrative

#### Captions

- An agent opens a draft pull request. Then what? Does a human read every line?
- Marking it ready starts parallel agent reviewers and a final agentic step. You get a finished pull request with evidence attached.

### Build feedback loops, not prompts. {#feedback-loops}

#### Notes

illustrative

#### Summary

Control-systems fundamentals keep agents stable: a setpoint, the measured error, a controller, the plant and a sensor
closing the loop, with mostly proportional (P) correction.

#### Keywords

feedback loops, control systems, PID controller, proportional control, setpoint, error, sensor, stability, illustrative

#### Captions

- Isn't the fix for a flaky agent just a better prompt?
- Prompts drift. Control loops don't: set a target, measure the error, correct in proportion. That's what keeps agents stable.

### If every PR needs deep human review, you don't trust your process. {#trust-your-process}

#### Notes

illustrative

#### Summary

When every pull request needs an hour of deep review instead of a thirty-second skim, the process is not trusted yet;
improve the process to accelerate the factory.

#### Keywords

human review, trust, process, review time, pull requests, accelerate, illustrative

#### Captions

- If every agent pull request needs an hour of careful review, what does that tell you?
- That you don't trust your process yet. Fix the process until a thirty-second skim is enough, and the factory speeds up.

### Slop happens. Embrace Unsloppers. {#merge-fast-unslop-daily}

#### Notes

illustrative

#### Summary

Merging fast creates some slop; Unsloppers are workflows that find it, fix it and merge the cleanup, repeated daily.

#### Keywords

unslop, Unsloppers, merge fast, code quality, cleanup, daily workflows, continuous improvement, illustrative

#### Captions

- Merging fast sounds great until the slop piles up. How do you keep quality?
- Accept that slop happens. Unslopper workflows find it, fix it and merge the cleanup, every single day.

### Factory of factories {#factory-of-factories}

#### Notes

illustrative

#### Summary

Building a factory is itself a process: ask /agentic-workflows to make a factory for a task, and the workflows that run
it are created for you.

#### Keywords

factory of factories, /agentic-workflows, workflow generation, process factory, scale, illustrative

#### Captions

- Building one factory takes real work. Do you hand-build every one after that?
- No. You ask an agentic workflow to make you a factory. The factory builds factories.

### Scaling up to enterprise problems {#enterprise-campaigns}

#### Notes

illustrative

#### Summary

Central campaigns dispatch work to each repository's factory and roll the results up into compliance, security and
quality across an enterprise.

#### Keywords

enterprise, campaigns, dispatcher, worker, repository factories, compliance, security, quality, scale, illustrative

#### Captions

- That works in one repository. What about a thousand of them across an enterprise?
- Run central campaigns. They dispatch work to each repository's factory and roll up compliance, security and quality.

### gh-aw builds gh-aw {#evidence}

#### Summary

Band header (evidence): gh-aw builds itself with agentic workflows; does a factory of agentic workflows actually
ship, run and get adopted?

#### Keywords

evidence, gh-aw, measured, dogfooding, pull requests, workflow runs, adoption

#### Captions

- Big claims are easy. Does any team actually run its own project like a factory?
- The gh-aw team does: its own agentic workflows help build it. So let's check what that line ships, runs and keeps.

### How PRs land {#how-prs-land}

#### Notes

illustrative

#### Summary

Illustrative placeholder: how pull requests opened by gh-aw's agentic workflows are reviewed and merged.

#### Keywords

pull requests, merge, review, gh-aw, safe outputs, evidence, illustrative

#### Captions

- First test of any factory: does the work reach main, or pile up waiting for someone?
- Agent pull requests go through the same review as everyone's. Here we follow how they get there.

### A week of daily runs {#week-of-daily-runs}

#### Notes

illustrative

#### Summary

Illustrative placeholder: one week of gh-aw's scheduled agentic workflow runs, day by day.

#### Keywords

workflow runs, schedule, daily, GitHub Actions, gh-aw, evidence, illustrative

#### Captions

- A demo runs once. What does a normal week look like when nobody is watching?
- The line runs on a schedule, every day. We count the runs, including the quiet days.

### Workflows evolve. Runs select. {#workflows-evolve}

#### Notes

illustrative

#### Summary

Illustrative placeholder: gh-aw's workflows change over time, and their runs show which ones keep their place.

#### Keywords

workflow evolution, selection, iteration, workflow runs, gh-aw, evidence, illustrative

#### Captions

- Do teams write these workflows once and forget them?
- No. They get edited, replaced and retired. The runs decide which ones earn their keep.

### Delivered is not adopted {#delivered-is-not-adopted}

#### Notes

illustrative

#### Summary

Illustrative placeholder: the gap between what gh-aw's agents deliver and what maintainers keep, answering whether the
factory's work gets adopted.

#### Keywords

adoption, delivered, merged, kept, maintainers, gh-aw, evidence, illustrative

#### Captions

- So the agents open pull requests and run every day. Doesn't that settle it?
- Not quite. Delivering work isn't the same as people keeping it. Adoption is the number that counts.

### The factory mindset. Build human-agent processes that work for you. {#finale}

#### Summary

The close: the factory mindset means building human-agent processes that work for you; start with GitHub Agentic
Workflows.

#### Keywords

finale, factory mindset, human-agent processes, GitHub Agentic Workflows, gh-aw, docs, next step

#### Captions

- If people leave with one idea, what should they build next week?
- Not another script. A process where people set intent, agents do the work, and every change still earns review.
