### Version one is a spark. {#workflow-spark}

#### Notes

illustrative

#### Summary

The first version of an agentic workflow is an idea to try. It may fail or waste work. Read the traces of past
runs, change one thing and measure again. In this synthetic weekly deck refresh, three charts share one fetch
of the same pull requests. Safety is never experimental: the agent stays read-only and a person reviews the pull request.

#### Keywords

agentic workflows, first spark, iteration, traces, measurement, optimization, safety, weekly deck refresh, human review

#### Captions

- The weekly refresh just ran. Should we expect it to work perfectly?
- No. Version one is a spark. It might break or waste work. That's OK. Safety is the one thing we never experiment with.
- Suppose all three charts look right. How would we even notice wasted work?
- Read the traces, the records of what happened on past runs. In this example, each chart fetched the exact same pull requests.
- How do we know the next version is better?
- Fetch once and share the result. Check that the charts still match, then count the fetches: one instead of three. Keep doing that after each change.

#### Steps

- The first run highlights three identical fetches of the same pull requests, one for each chart.
- The next run fetches the pull requests once and reuses them for the other two charts. The safety rule stays fixed.

#### Reading

[{"type":"text","text":"Version one is a spark. It may break. That's OK. Read the trace. Spot the waste. Iterate. Measure. Optimize."},{"type":"table","caption":"Weekly deck refresh: synthetic run traces","columns":["Workflow","PR volume","PR size","Merge time","Total"],"rows":[["First run","Fetch PRs","Fetch PRs","Fetch PRs","3 fetches"],["Next run","Fetch PRs","Reuse PRs","Reuse PRs","1 fetch"]]},{"type":"text","text":"Safety is never an experiment. Read-only agent. You review the pull request."}]

#### Visualization

slide-type: diagram
analytical-intent: comparison
narrative-pattern: reveal, contrast
techniques: table
composition: juxtaposed
animation: progressive-reveal
devices: direct-labels, highlight
continuity: compares two runs of the weekly refresh from #starts-with-a-prompt; the unchanged human review leads into #factory-definition
