### Every factory starts as a prompt you stop retyping. {#starts-with-a-prompt}

#### Notes

illustrative

#### Summary

A factory grows out of a prompt you keep retyping: solve a task once in chat with an agent, harden what worked into a
skill (SKILL.md plus scripts, checks and guides an agent loads on demand), then put that skill in an agentic
workflow that lists it under skills:, runs on a schedule and may only open a pull request you review. The chat prompt
is the real request behind this slide and the skill is the githubnext/cracktro skill that builds this deck; the retyped copies,
the workflow (for example .github/workflows/refresh-deck.md, ending in a create-pull-request safe output) and its
weekly cadence are illustrative.

#### Keywords

prompt, chat, Copilot, retyping, agent skills, SKILL.md, reuse, automate, GitHub Agentic Workflows, skills frontmatter,
schedule, weekly, trigger, safe outputs, pull request, review, cracktro, how a factory is built, power tools

#### Captions

- Designing a factory sounds like a big platform project. Where does it actually start?
- With a prompt you keep retyping. This slide began as one in chat: "Add a slide on how the factory is built." Typing it a third time is the signal.
- But a chat is gone once you close it. How does that become repeatable?
- Harden what worked into a skill: SKILL.md plus scripts, checks and guides that an agent loads when needed. Now anyone can rerun it, or hand it to an agent that supports skills.
- And the factory part? Somebody still has to type the prompt.
- Not anymore. An agentic workflow lists that same skill, runs it on a schedule and may only open a pull request you review. Let's see how that first run goes.

#### Steps

- A press comes down on the slumped pile of identical bubbles and squashes it into one bolted blue plate: SKILL.md,
  + scripts, checks, guides. A few crushed bubbles stick out under it. Caption: Reusable, anyone can reuse it.
- The plate drops into the skills: slot of a large weekly clock machine marked on: schedule: weekly. The hand makes
  one full turn per week and stops on Monday, when one green pull request drops onto a tray marked You review: week 1, then
  week 2. The hand rests on Monday. Caption: Automated, nobody types it.

#### Reading

[{"type":"text","text":"Illustrative picture in three steps. One-off, you retype it every time: the same chat bubble, \"Add a slide on how the factory is built\", drops again and again into a pile that slumps, and one copy slides off the side. The bottom bubble is this slide's real prompt. Reusable, anyone can reuse it: a press squashes the pile into one bolted plate, SKILL.md plus scripts, checks and guides, with a few crushed bubbles still visible under it. Automated, nobody types it: the plate drops into the skills: slot of a large weekly clock machine marked on: schedule: weekly, and each time the hand comes round to Monday the machine puts out a pull request, week 1 then week 2, onto a tray marked You review."}]

#### Visualization

slide-type: diagram
techniques: custom:morph-transformation, custom:clockwork-machine, illustration
composition: custom:transformation-in-place
animation: custom:state-morph
devices: direct-labels
continuity: one object changes state: a pile of chat bubbles is pressed into a SKILL.md plate, which drops into a scheduled machine; #workflow-spark follows the weekly deck refresh through its first two runs

#### Rank

total: 78.8
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 2, voice 3, memorability 1
fingerprint: cc16e9bd8b80
rubric: 3
ranked: 2026-12-21
why: Three side-by-side panels form a predictable template (boringness 2).
fix: Transformation: chat bubble hardens into SKILL.md, bolts onto a clock-driven conveyor emitting a PR. Title: 'Every factory starts as a prompt you stop retyping.'

