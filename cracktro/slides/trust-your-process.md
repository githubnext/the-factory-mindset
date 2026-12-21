### Trusted checks turn one hour of review into 120 merged PRs. {#trust-your-process}

#### Notes

illustrative

#### Summary

If every pull request needs deep human review, you don't trust your process. One hour of a person's attention is 120
thirty-second slices: reading every line of one pull request spends all of them on a single merge. When CI, tests,
agent code and security reviewers and safe outputs have already done the deep work, a thirty-second look at intent,
summary and evidence is enough, and the same hour can land 120 small pull requests. The skim is earned by the checks,
not by carelessness: the human still looks. Improve your process, accelerate your factory. The 1 versus 120 is
illustrative arithmetic, labelled on stage, not a measurement.

#### Keywords

human review, deep review, skim, trust, process, review time, review cost, human attention, pull requests, CI, tests,
agent reviewers, security review, safe outputs, checks, merge, throughput, accelerate, unit chart, one hour, illustrative

#### Captions

- The loop is closed. So why does every agent pull request still eat an hour of someone's careful review?
- Because the checks aren't trusted. Reading every line spends the whole hour on one merge. That's a process bug, not a people problem.
- Then what has to be true before a person can get away with thirty seconds?
- CI, tests, an agent code reviewer, a security reviewer and safe outputs already did the deep work. You still look: intent, summary, evidence.
- And how far does the same hour of attention go then?
- Each slice becomes its own merge: a hundred and twenty instead of one. Arithmetic on small PRs, not a measurement. Improve your process. Accelerate your factory.

#### Steps

- Illustrative arithmetic, labelled on stage. Left, 1H DEEP REVIEW has filled its 12 × 10 grid of 120 thirty-second
  squares while you read every line of one pull request, and fused into one block: 1 merged. Centre: the checks that
  earn a skim stack up and tick green (CI build, tests, purple agent code review and agent security review, safe
  outputs); you still look at every PR's intent, summary and evidence.
- Right, 30 S SKIM: the same hour, but every square is its own pull request; 120 green merge squares fill the grid, the
  count runs 0 to 120 and the arithmetic lands (60 min ÷ 30 s = 120, small PRs).
- Close, under the checks: Improve your process. Accelerate your factory.

#### Reading

[{"type": "text", "text": "Illustrative arithmetic, not measured: one hour of human attention drawn twice as 120 thirty-second squares. Heading: Trusted checks turn one hour of review into 120 merged PRs."}, {"type": "table", "caption": "Two ways to spend one hour of review (illustrative)", "columns": ["Lane", "What the human does", "Already checked", "Time per pull request", "Merged in the hour"], "rows": [["1H DEEP REVIEW (blue)", "Reads every line of one pull request; the 120 squares fuse into one block", "Checks aren't trusted", "60 min", "1"], ["30 S SKIM (green)", "Looks at intent, summary and evidence; each square is its own pull request", "CI build, tests, agent code review, agent security review, safe outputs", "30 s", "120 (60 min ÷ 30 s, small PRs)"]]}, {"type": "text", "text": "The counts are arithmetic on the premise, not a measurement. Close: Improve your process. Accelerate your factory."}]

#### Visualization

slide-type: data
analytical-intent: comparison
narrative-pattern: contrast, accumulation
techniques: unit-chart, big-number
composition: juxtaposed
animation: progressive-reveal, playhead
devices: direct-labels, pictograms, annotation, highlight
continuity: answers the question #aspire-qa-loops closes on (what does the reviewer still need to check?) by spending the same hour of attention two ways, one fused blue block against 120 green merges; closes the Transform your process band and hands off to #factory-mindset

#### Rank

total: 78.8
scores: thesis 3, arc 3, focus 1, encoding 3, evidence 1, voice 3, memorability 2
fingerprint: 10083eecfde2
rubric: 3
ranked: 2026-12-21
why: Crowded final frame; 1 vs 120 arithmetic lacks a visible ILLUSTRATIVE label.
fix: Unit-chart race with an ILLUSTRATIVE tag. Title: 'Trusted checks turn one hour of review into 120 merged PRs.'

