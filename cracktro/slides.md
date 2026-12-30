# Cracktro slide list

Ordered slides of the factory mindset talk, linked by stable ID (`#<id>`), never by position. Each
`slides/<id>.md` file has a `###` heading with its ID and `####` fields for Notes, Summary, Keywords and
Captions. Keep these files in sync with their rendering in `deck.js` and `deck/<id>.js`. Section openers are
authored slides, not generated band headers. Run `scaffold.mjs --reading` after changes to refresh `captions.json`;
staging generates the browser's `captions.js`.

This mainstage talk follows one arc:

- **Opening:** a phone session reveals a factory in our pocket: a prompt goes to a cloud agent and comes back as a pull request for review.
- **Agents are Power Tools:** show how Continuous AI adds reasoning to CI/CD, what can go wrong and how to limit what agents can do.
- **Factory definition:** connect human intent, agent work and human review.
- **Transform your process:** weave agents into PR review and feedback loops.
- **Factory mindset:** state the thesis before moving from individual workflows to sustained production.
- **The Steady Factory:** pace work, subscribe to improvements and reduce maintenance toil.
- **Scale the factory:** reuse the factory design across repositories and campaigns.
- **Evidence:** count gh-aw's Go lines in test and other files, then explore daily schedules and one workflow's history.

The five activity sections (power tools, process, steady, scale and evidence) each have a room poll and a
quality check inserted during staging. Solo rows are deliberate transitions, not missing band headers.
The short tour follows the same order as the full talk. Slides marked `illustrative` are placeholders.

<!-- cracktro:slides -->
- [title](slides/title.md)
- [phone-agent-session](slides/phone-agent-session.md)
- [factory-in-our-pocket](slides/factory-in-our-pocket.md)
- [augmentation-automation-reconstruction](slides/augmentation-automation-reconstruction.md)
- [process](slides/process.md)
- [automation-ci-cd](slides/automation-ci-cd.md)
- [continuous-ai](slides/continuous-ai.md)
- [controlled-explosions](slides/controlled-explosions.md)
- [safety-and-control](slides/safety-and-control.md)
- [starts-with-a-prompt](slides/starts-with-a-prompt.md)
- [workflow-spark](slides/workflow-spark.md)
- [agents-on-actions](slides/agents-on-actions.md)
- [factory-definition](slides/factory-definition.md)
- [review-the-process](slides/review-the-process.md)
- [ready-for-review](slides/ready-for-review.md)
- [feedback-loops](slides/feedback-loops.md)
- [aspire-qa-loops](slides/aspire-qa-loops.md)
- [trust-your-process](slides/trust-your-process.md)
- [factory-mindset](slides/factory-mindset.md)
- [the-steady-factory](slides/the-steady-factory.md)
- [steady-throughput](slides/steady-throughput.md)
- [tortoise-and-hare](slides/tortoise-and-hare.md)
- [freight-not-race-cars](slides/freight-not-race-cars.md)
- [subscriptions-to-goodness](slides/subscriptions-to-goodness.md)
- [eat-the-toil](slides/eat-the-toil.md)
- [scale-the-factory](slides/scale-the-factory.md)
- [factory-of-factories](slides/factory-of-factories.md)
- [enterprise-campaigns](slides/enterprise-campaigns.md)
- [evidence](slides/evidence.md)
- [week-of-daily-runs](slides/week-of-daily-runs.md)
- [workflows-evolve](slides/workflows-evolve.md)
- [factory-metaphor](slides/factory-metaphor.md)
