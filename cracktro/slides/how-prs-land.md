### Workflow PRs are under a third the size and still merge within the hour. {#how-prs-land}

#### Summary

The first test of a factory is shipping: does agent work reach main? Measured on gh-aw: 18,137 pull requests opened from
12 Aug 2025 to the 28 Oct 2026 launch and merged by 13 Nov 2026. The median one merged in 51 minutes (90% within 6.1 h)
and changed 120 lines. The 2,724 pull requests opened by agentic workflows merged in a median 55 minutes with a median of
34 lines: under a third of the median pull request's size, merged within the hour. That origin split comes from the gh-aw
history slide's unpublished rules; counting by body marker alone finds 1,995 (50 minutes, 39 lines), and the finding
holds. Scaled to 100 tiles each, the two
groups' merge times nearly mirror each other while the workflow sizes lean hard toward small. Correlation, not
causation: workflows scope their own pull requests.

#### Keywords

how PRs land, time to merge, lines changed, pull request size, median, distribution, normalized, unit tiles,
butterfly chart, workflow PRs, Copilot coding agent, small pull requests, merged, gh-aw, measured, GitHub API,
show evidence

#### Captions

- First test of any factory: does the work actually reach main, or pile up waiting for someone?
- It lands. Eighteen thousand merged pull requests on gh-aw, and the middle one merged in under an hour.
- Fine, but who opened them? Agents dumping giant diffs on reviewers?
- The opposite. Pull requests opened by workflows are tiny: thirty-four lines at the median, under a third of a typical one, and still merged within the hour.
- So small means fast?
- Small means reviewable. It's a correlation, not causation; workflows scope their own work. But that's the factory shipping. Does it keep running all week?

#### Steps

- Measured on gh-aw: under grey piles of tiles for all 18,137 pull requests (one tile per 1%; dashed medians 51 minutes
  and 120 lines), the 2,724 workflow pull requests rise in purple above the time spine, also one tile per 1%: a near
  mirror of the grey pile. A shaded band marks within the hour; the workflow median, 55 minutes, sits beside the all-PRs median, 51.
  Callout: same hour.
- Peak: the purple pile rises above the size spine and leans hard left, tallest at 10 to 49 lines, while the grey
  pile sits to the right; workflow median 34 lines against 120 for all PRs. Callout: under a third the size. Correlation, not
  causation. Snapshot 13 Nov 2026.

#### Reading

deck

#### Visualization

slide-type: data
analytical-intent: distribution, comparison
narrative-pattern: contrast, reveal
techniques: unit-chart, histogram, small-multiples
composition: juxtaposed
animation: staged-transition
devices: highlight, annotation, direct-labels, reference-line, evidence-drill
continuity: answers the first part of the question #evidence leaves open (does a factory of agentic workflows actually ship?) with measured merge times and sizes; hands off to #week-of-daily-runs by asking whether the factory keeps running all week

#### Rank

total: 79
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 3, voice 3, memorability 1
fingerprint: 4fb9ec3f7a25
rubric: 3
ranked: 2026-12-21
why: Boringness 2: predictable histogram pair; raw counts hide the workflow distribution.
fix: Distribution comparison with normalized strips. Title: 'Workflow PRs are a third the size and still merge within the hour.'

