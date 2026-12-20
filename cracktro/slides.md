# Cracktro slide list

Ordered slides of the factory mindset talk, linked by stable ID (`#<id>`), never by position. Each
`slides/<id>.md` file has a `###` heading with its ID and `####` fields for Notes, Summary, Keywords and
Captions. Keep these files in sync with their rendering in `deck.js` and `deck/<id>.js`. The runtime generates the
process (design, review, steady, scale) and evidence band headers from `BANDS`; they are listed here too. A docs build
refreshes `captions.js` after changes to the index or slide files.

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

<!-- cracktro:slides -->
- [title](slides/title.md)
- [phone-agent-session](slides/phone-agent-session.md)
- [augmentation-automation-reconstruction](slides/augmentation-automation-reconstruction.md)
- [process](slides/process.md)
- [automation-ci-cd](slides/automation-ci-cd.md)
- [agents-on-actions](slides/agents-on-actions.md)
- [controlled-explosions](slides/controlled-explosions.md)
- [safety-and-control](slides/safety-and-control.md)
- [starts-with-a-prompt](slides/starts-with-a-prompt.md)
- [workflow-spark](slides/workflow-spark.md)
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
- [how-prs-land](slides/how-prs-land.md)
- [week-of-daily-runs](slides/week-of-daily-runs.md)
- [workflows-evolve](slides/workflows-evolve.md)
- [delivered-is-not-adopted](slides/delivered-is-not-adopted.md)
- [factory-metaphor](slides/factory-metaphor.md)
