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

deck

#### Visualization

slide-type: data
analytical-intent: distribution, comparison
narrative-pattern: reveal, contrast
techniques: histogram, stacked-bar
composition: juxtaposed
animation: progressive-reveal
devices: highlight, annotation, direct-labels, reference-line, evidence-drill
continuity: answers the first part of the question #evidence leaves open (does a factory of agentic workflows actually ship?) with measured merge times and sizes; hands off to #week-of-daily-runs by asking whether the factory keeps running all week
