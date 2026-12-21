### Read the traces: version two fetches once, not three times. {#workflow-spark}

#### Notes

illustrative

#### Summary

The first version of an agentic workflow is a spark: it runs, but it may break or waste work. Read the traces of
past runs, change one thing and count again. In this synthetic weekly deck refresh, three pipes fetch the same pull
requests for three charts; version two fetches once into a shared snapshot, the charts still match, and the fetch
counter drops from three to one. Safety is never experimental: the agent stays read-only and a person reviews the
pull request in both versions.

#### Keywords

agentic workflows, version one, spark, traces, iteration, measurement, fetch once, shared snapshot, weekly deck refresh, safety, human review

#### Captions

- The weekly refresh runs and all three charts look right. Why touch version one at all?
- Because it's a spark, not a finished machine. It works, but it may waste work. Safety stays fixed; everything else is up for tuning.
- So how do you spot waste when the output looks fine?
- Read the traces, the record of each run. Here every chart pipe made the identical request: the same week of pull requests, three times.
- And how do you know version two is actually better?
- Fetch once into a shared snapshot, check the charts still match, then count. Three fetches become one. Repeat after every change.

#### Steps

- The trace labels each pipe with its request: all three fetch the same pull requests from the last seven days.
- Version two: the old pipes fade, one pipe fetches into a shared snapshot that feeds all three charts, the counter drops from 3 to 1 and the safety rail is unchanged.

#### Reading

[{"type":"text","text":"Version one is a spark. It may break. That's OK. Read the trace. Spot the waste. Iterate. Measure. Optimize."},{"type":"table","caption":"Weekly deck refresh: synthetic run traces","columns":["Workflow","PR volume","PR size","Merge time","Total"],"rows":[["First run","Fetch PRs","Fetch PRs","Fetch PRs","3 fetches"],["Next run","Fetch PRs","Reuse PRs","Reuse PRs","1 fetch"]]},{"type":"text","text":"Safety is never an experiment. Read-only agent. You review the pull request."}]

#### Visualization

slide-type: diagram
analytical-intent: comparison
narrative-pattern: contrast, transformation, reveal
techniques: flow-diagram, big-number
composition: superposed
animation: staged-transition, ambient
devices: direct-labels, highlight, annotation
continuity: the v1 tag the #process opener pins on its station; compares two runs of the weekly refresh from #starts-with-a-prompt; the unchanged safety rail leads into #factory-definition

#### Rank

total: 63.6
scores: thesis 2, arc 2, focus 2, encoding 2, evidence 2, voice 2, memorability 1
fingerprint: 615673de039b
rubric: 3
ranked: 2026-12-21
why: Plain table of chips; the spark is never drawn (boringness 2); heading is a slogan.
fix: Before/after: three pipes collapse into one, fetch counter 3→1. Title: 'Read the traces: version two fetches once, not three times.'

