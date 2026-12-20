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
