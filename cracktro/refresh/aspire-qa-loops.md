---
name: cracktro-refresh-aspire-qa-loops
description: Verify the Value tab replay in one Aspire DevOps QA run against the generated pull request and run-pinned workflow.
---

# Refresh "Close the loop inside the agent."

This is a fixed case, not a rolling benchmark. Snapshot: 16 Dec 2026. Keep the run, pull request,
workflow revision and measurements together. Do not substitute the latest run or rerun the workload.

## Workflows mined

| Workflow file | Repo | Role in the slide | Signal mined |
|---|---|---|---|
| `.github/workflows/aspire-devops-qa.md` | `githubnext/gh-cao` | Scheduled dashboard QA | Matched first try and replay in the generated draft, then merge |

## Sources and queries

On 5 Dec 2026 (UTC), [run 47544624442](https://github.com/githubnext/gh-cao/actions/runs/47544624442)
started at 16:53, [githubnext/gh-cao#22229](https://github.com/githubnext/gh-cao/pull/22229) opened at
17:34 and merged at 18:01. Verify with read-only GitHub CLI calls:

```sh
gh api repos/githubnext/gh-cao/actions/runs/47544624442 --jq '{event,run_started_at,head_sha}'
gh api repos/githubnext/gh-cao/pulls/22229 --jq '{created_at,merged_at,html_url}'
gh api repos/githubnext/gh-cao/pulls/22229 --jq .body
```

Check the PR footer for `aspire-devops-qa` and the run link. At the run's `head_sha`, verify the
[half-hour schedule and open-PR gate](https://github.com/githubnext/gh-cao/blob/313aa847e0ee852643f41f9860ed96d703dba7f7/.github/workflows/aspire-devops-qa.md#L5-L12),
[browser, telemetry and restart instructions](https://github.com/githubnext/gh-cao/blob/313aa847e0ee852643f41f9860ed96d703dba7f7/.github/workflows/aspire-devops-qa.md#L169-L279)
and [local stack](https://github.com/githubnext/gh-cao/blob/313aa847e0ee852643f41f9860ed96d703dba7f7/docs/aspire.md#L6-L29).
The dashboard, Go server, collector and PostgreSQL are real; the GitHub API supplies synthetic data.
Azure is an example of where a client/server app could be hosted, not the environment of this run.
Four iterations is a workflow **limit**, not a count of attempts.

## Read the measurement

- Use the PR's **Before** and **After** ranges for the same four concurrent `/api/v1/query` calls
  on `#page-value`: 13.4–14.5 s each, then about 2.0–2.2 s each after restart. Do not sum the durations,
  infer a median or substitute the raw span durations. No failed API requests or error spans were reported.
- **Located by**: PostgreSQL child spans took 12.8–13.5 s. `EXPLAIN ANALYZE` separated planning from
  execution. **Telemetry**: planning one captured statement took 8,028 ms unbounded and 659 ms at
  inline depth 6. These are not the API timings.
- **Test** names the regression test. **Validation** says only Value was replayed. This is one
  agent-reported local measurement, not a production result or a full retest of every page.

## Update and validate

If the PR is edited, check that it still supports the comparison. Update `cracktro/deck/aspire-qa-loops.js`
(ranges, step descriptions, notes, Show evidence PR lines 7–9 and workflow lines 269–273), the matching
section of `cracktro/slides.md` (including Reading and Captions) and the Story below together. If the
paired replay can no longer be verified, retire the example rather than filling gaps with estimates.

```sh
node --check cracktro/deck/aspire-qa-loops.js
node .agents/skills/cracktro/scaffold.mjs --reading
node .agents/skills/cracktro/story/check.mjs --deck cracktro --slides cracktro/slides.md --no-rank cracktro/refresh/aspire-qa-loops.md
node .agents/skills/cracktro/refresh/evidence.mjs
node .agents/skills/cracktro/verify/slide.mjs aspire-qa-loops --diagnose --out .cracktro-work/aspire-qa-loops
```

If the evidence parser mistakes the `evidence` music key in `deck.js` for an excerpt, compare both
excerpts directly with the PR and pinned workflow. Check the first range stays visible through the
diagnosis and replay and that the source clears the navigation controls.

## Story

```json story
{
  "id": "aspire-qa-loops",
  "workflows": ["aspire-devops-qa"],
  "status": "measured",
  "intent": {
    "source": "frontmatter",
    "provenance": ["githubnext/gh-cao@313aa847 .github/workflows/aspire-devops-qa.md:2-12,169-279"],
    "problem": "An API call can succeed while the user waits fourteen seconds.",
    "outcome": "A reviewer gets a fix with a matched replay and a regression test.",
    "mechanism": "Inside GitHub's scheduled run, use a browser as a virtual user, trace the delay, fix it, restart and repeat the task.",
    "beneficiaries": "Dashboard users and maintainers reviewing a proposed fix.",
    "success": ["The same Value calls finish sooner on replay."],
    "questions": ["What did the virtual user encounter?", "How did the agent check its fix before review?"],
    "evolution": []
  },
  "evidence": [
    {"id":"loop","level":"mechanism","claim":"GitHub schedules QA unless another QA PR is open. The agent checks telemetry and repeats the task after restart.","source":"githubnext/gh-cao@313aa847 .github/workflows/aspire-devops-qa.md:5-12,169-279 and docs/aspire.md:6-29"},
    {"id":"run","level":"activity","claim":"Scheduled QA produced a draft that merged with a regression test.","source":"githubnext/gh-cao Actions run 47544624442 and PR #22229","value":"16:53 start, 17:34 open, 18:01 merge UTC","window":"5 Dec 2026","snapshot":"16 Dec 2026"},
    {"id":"trace","level":"outcome","claim":"PostgreSQL child spans led to a planning bottleneck despite successful requests.","source":"githubnext/gh-cao#22229 Located by and Telemetry","value":"12.8–13.5 s child spans; planning 8,028 to 659 ms for one captured statement","window":"5 Dec 2026","snapshot":"16 Dec 2026"},
    {"id":"replay","level":"outcome","claim":"The same four concurrent calls finished sooner after restart.","source":"githubnext/gh-cao#22229 Before, After and Validation","value":"13.4–14.5 s to about 2.0–2.2 s per call","window":"5 Dec 2026","snapshot":"16 Dec 2026","uncertainty":"One local run with synthetic data. Only Value was replayed."}
  ],
  "narrative": {
    "patterns": ["discovery","transformation"],
    "thesis": "Close a loop inside the agent: one Aspire QA run turned a slow but successful request into a fix checked against the same user task before review.",
    "structure": "recognition",
    "techniques": ["callback","specificity","juxtaposition"],
    "limits": ["One local synthetic workload, not production.", "The PR reports ranges, not paired raw samples for every attempt."],
    "beats": [
      {"assertion":"A virtual user found a delay without a failed call.","evidence":["loop","replay"],"visual":"Follow the virtual user through the browser client, Go API server and PostgreSQL. Two nested loops surround the first range and a question."},
      {"assertion":"Traces pointed to PostgreSQL and query planning.","evidence":["trace"],"visual":"The diagnosis replaces the question."},
      {"assertion":"The agent replayed Value before opening the draft.","evidence":["run","replay"],"visual":"The replay range appears beside the unchanged first range."}
    ]
  },
  "concepts": [
    {
      "stars":5,"name":"Timing table","metaphor":"none","mechanics":"Two rows compare API and planning times by attempt.",
      "scores":{"intent":2,"mapping":1,"evidence":3,"surprise":1,"comprehension":2,"originality":1,"feasibility":3},
      "visual":{"techniques":["table"],"composition":"single","animation":"none","scores":{"perception":2,"accuracy":3,"memorability":1,"accessibility":3,"originality":1,"performance":3}}
    },
    {
      "stars":7,"name":"Nested feedback loops","metaphor":"none","mechanics":"The Value comparison sits inside the agent loop, itself inside GitHub's loop.",
      "selected":true,"rationale":"Unlike the timeline, nesting shows the replay happens inside one run. Unlike the table, it keeps only the comparable API timings on stage.",
      "scores":{"intent":3,"mapping":3,"evidence":3,"surprise":2,"comprehension":3,"originality":2,"feasibility":3},
      "visual":{"techniques":["flow-diagram","big-number"],"composition":"nested","animation":"progressive-reveal","scores":{"perception":3,"accuracy":3,"memorability":2,"accessibility":3,"originality":2,"performance":3}}
    },
    {
      "stars":9,"name":"Zoom into the run","metaphor":"none","mechanics":"A start-to-merge timeline opens an interval plot of call durations.",
      "scores":{"intent":2,"mapping":2,"evidence":3,"surprise":3,"comprehension":1,"originality":2,"feasibility":2},
      "visual":{"techniques":["timeline","interval-plot"],"composition":"sequential","animation":"semantic-zoom","scores":{"perception":2,"accuracy":2,"memorability":3,"accessibility":2,"originality":2,"performance":2}}
    }
  ],
  "metaphor":{"world":"none"},
  "layout":"custom: nested feedback loops",
  "interaction":"Show evidence opens the generated PR and the pinned restart instruction.",
  "band":{"id":"review","role":"Apply the control loop from #feedback-loops before asking how a reviewer can trust the evidence."},
  "visualization":{
    "takeaway":"Have the agent repeat the same user task before asking for review.",
    "audience":"Universe developers and engineering leaders familiar with GitHub and PRs.",
    "data":"Two reported duration ranges for four concurrent API calls in one local QA run.",
    "intent":["comparison","flow"],"patterns":["reveal","contrast"],
    "inventory":"#feedback-loops pairs a control diagram and illustrative traces. #trust-your-process races two lanes. This example nests the measured comparison."
  },
  "review":{
    "stage":"slide","reviewer":"self",
    "scores":{"intent":3,"mechanism":3,"grounding":3,"significance":2,"metaphor":2,"delight":2,"visual":3,"originality":2,"honesty":3,"coherence":3},
    "tests":{
      "removal":"The paired labels and source still support the comparison without color.",
      "substitution":"A flat pipeline would hide that the agent can repeat a task before opening the draft.",
      "causality":"The comparison is confined to the reported workload; no production impact inferred.",
      "diversity":"Table, nested loops and zooming timeline each organize the same facts differently.",
      "encoding":"Loop order is categorical, not elapsed time. Both ranges are in seconds per call."
    }
  },
  "reconsider":["The PR no longer supports a matched before and after comparison.", "Another case replaces this run."]
}
```
