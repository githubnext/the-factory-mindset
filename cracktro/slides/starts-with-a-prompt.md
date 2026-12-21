### Every factory starts as a prompt you stop retyping. {#starts-with-a-prompt}

#### Notes

illustrative

#### Summary

A factory grows out of a prompt you keep retyping: solve a task once in chat with an agent, harden what worked into a
skill (SKILL.md plus scripts, checks and guides an agent loads on demand), then bolt that skill onto an agentic
workflow that lists it under skills:, runs on a schedule and may only open a pull request you review. The chat prompt
is the real request behind this slide and the skill is the cracktro skill that builds this deck; the retyped copies,
the workflow file and its weekly cadence are illustrative.

#### Keywords

prompt, chat, Copilot, retyping, agent skills, SKILL.md, reuse, automate, GitHub Agentic Workflows, skills frontmatter,
schedule, weekly, trigger, safe outputs, pull request, review, cracktro, how a factory is built, power tools

#### Captions

- Designing a factory sounds like a big platform project. Where does it actually start?
- With a prompt you keep retyping. This slide began as one in chat: "Add a slide on how the factory is built." Typing it a third time is the signal.
- But a chat is gone once you close it. How does that become repeatable?
- Harden what worked into a skill: SKILL.md plus scripts, checks and guides that an agent loads when needed. Now anyone, or any agent, can rerun it.
- And the factory part? Somebody still has to type the prompt.
- Not anymore. An agentic workflow lists that same skill, runs it on a schedule and may only open a pull request you review. Let's see how that first run goes.

#### Steps

- The two retyped copies slide left and vanish into the first bubble, which hardens: tail off, corners square, blue
  outline, four bolts. It is now SKILL.md from githubnext/cracktro with name and description frontmatter plus
  scripts, checks and guides. Dashed wires show it loaded on demand by you next week, any agent and a teammate.
  Lane: Reusable, anyone, any agent loads it.
- A skills: coupling bolts the card onto a weekly clock from an illustrative workflow file
  .github/workflows/refresh-deck.md (on: schedule: weekly). The hand sweeps; each Monday a green pull request,
  Refresh evidence slides, slides down a safe-outputs: create-pull-request chute into a tray marked you review.
  Lane: Automated, nobody types it.

#### Reading

[{"type":"text","text":"Every factory starts with a prompt. Reuse it. Then automate it. The second sentence builds clause by clause with the steps. Three stations run left to right. 01 Chat: this slide's real prompt, \"Add a slide on how the factory is built\", typed by a person, with the agent's replies: slide drafted, checks run, preview ready. Its lane reads One-off: you, every time. A Reuse arrow leads to 02 Skill: the githubnext/cracktro skill folder with SKILL.md for instructions, scaffold.mjs for scripts, verify/ for checks and guides such as voice.md for references. Its lane reads Reusable: anyone, any agent. An Automate arrow runs from SKILL.md to 03 Agentic workflow, an illustrative file .github/workflows/refresh-deck.md whose frontmatter runs on a weekly schedule, lists the same skill, githubnext/cracktro/skills/cracktro@v0.5.4, under highlighted skills: lines, and allows a create-pull-request safe output, with the prompt \"Refresh the deck's evidence slides.\" Its lane reads Automated: pull request, you review."}]

#### Visualization

slide-type: diagram
techniques: custom:morph-transformation, custom:clockwork-machine, code-listing
composition: custom:transformation-in-place
animation: custom:state-morph
devices: direct-labels
continuity: one object changes state, chat bubble to SKILL.md to a part bolted on a scheduled machine; #workflow-spark follows the weekly deck refresh through its first two runs

#### Rank

total: 78.8
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 2, voice 3, memorability 1
fingerprint: cc16e9bd8b80
rubric: 3
ranked: 2026-12-21
why: Three side-by-side panels form a predictable template (boringness 2).
fix: Transformation: chat bubble hardens into SKILL.md, bolts onto a clock-driven conveyor emitting a PR. Title: 'Every factory starts as a prompt you stop retyping.'

