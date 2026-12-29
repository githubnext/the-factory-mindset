### If trusted checks cut review to 30 seconds, one hour covers 120 small PRs. {#trust-your-process}

#### Notes

illustrative

#### Summary

If every pull request needs deep human review, you don't trust your process. One hour of a person's attention is 120
thirty-second slices: reading every line of one pull request spends all of them on that one change. If trusted checks
(CI, tests, agent code and security reviewers) have already done the deep work, safe outputs have limited what the agent
could write, and the human part is down to a thirty-second look at intent, summary and evidence, the same hour covers 120 small pull requests. The skim is earned by the checks,
not by carelessness: the human still looks, and goes deep when the evidence is thin. Improve your process, accelerate your factory. The thirty
seconds is an assumption and the 1 versus 120 is illustrative arithmetic, labelled on stage, not a measurement.

#### Keywords

human review, deep review, skim, trust, process, review time, review cost, human attention, pull requests, CI, tests,
agent reviewers, security review, safe outputs, checks, merge, throughput, accelerate, unit chart, one hour, illustrative

#### Captions

- The loop is closed. So why does every agent pull request still eat an hour of someone's careful review?
- Because the checks aren't trusted. Reading every line spends the whole hour on one merge. That's a process bug, not a people problem.
- Then what has to be true before a person can get away with thirty seconds?
- CI, tests, an agent code reviewer and a security reviewer already did the deep work, and safe outputs limited what the agent could write. You still look: intent, summary, evidence.
- And how far does the same hour of attention go then?
- Each slice becomes its own merge: a hundred and twenty instead of one. Arithmetic on small PRs, not a measurement, and only if thirty seconds is enough. Improve your process. Accelerate your factory.

#### Steps

- Illustrative arithmetic, labelled on stage. One hour of review is a blue slab across the full width: 60 minutes, one
  pull request, every line read. One thin row of checks ticks green above it (CI build, tests, agent code review, agent
  security review, safe outputs), and each tick opens a crack in the slab.
- The slab shatters in place into 120 green tiles across the same area, one small pull request each. The count runs from
  1 to 120: 60 min ÷ 30 s = 120. You still look at every one, and go deep when the evidence is thin.
- The close, on its own line: Improve your process. Accelerate your factory.

#### Reading

[{"type": "text", "text": "Illustrative arithmetic, not measured: one hour of human attention is 120 thirty-second squares. Heading: If trusted checks cut review to 30 seconds, one hour covers 120 small PRs. The hour starts as one blue slab; the checks crack it, and it shatters in place into 120 green tiles."}, {"type": "table", "caption": "Two ways to spend one hour of review (illustrative)", "columns": ["The hour", "What the human does", "Checks", "Time per pull request", "Pull requests in the hour"], "rows": [["One blue slab", "You read every line", "Not trusted yet", "60 min", "1"], ["120 green tiles", "You still look, and go deep when evidence is thin", "CI build, tests, agent code review, agent security review, safe outputs", "30 s", "120 small PRs (60 min ÷ 30 s)"]]}, {"type": "text", "text": "Thirty seconds is the assumption; the counts are arithmetic on it, not a measurement. Close: Improve your process. Accelerate your factory."}]

#### Visualization

slide-type: data
analytical-intent: comparison
narrative-pattern: contrast, accumulation
techniques: unit-chart, big-number
composition: single
animation: progressive-reveal, staged-transition
devices: direct-labels, pictograms, annotation, highlight
continuity: answers the question #aspire-qa-loops closes on (what does the reviewer still need to check?) by shattering one hour of attention in place, from one blue slab into 120 green pull requests; closes the Transform your process band and hands off to #factory-mindset

#### Rank

total: 78.8
scores: thesis 3, arc 3, focus 1, encoding 3, evidence 1, voice 3, memorability 2
fingerprint: 10083eecfde2
rubric: 3
ranked: 2026-12-21
why: Crowded final frame; 1 vs 120 arithmetic lacks a visible ILLUSTRATIVE label.
fix: Unit-chart race with an ILLUSTRATIVE tag. Title: 'Trusted checks turn one hour of review into 120 merged PRs.'

