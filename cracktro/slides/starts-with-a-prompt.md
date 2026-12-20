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
