### Close the loop inside the agent. {#aspire-qa-loops}

#### Summary

GitHub schedules Aspire DevOps QA and brings the resulting pull request to review. Inside one run, a virtual
user tests a client/server app through its browser client, Go API server and PostgreSQL. The agent follows
OpenTelemetry traces, fixes the code, restarts the stack and repeats the task. Azure is one possible host,
but this test ran locally. On 5 Dec 2026, all four concurrent API calls for the Value tab succeeded but each took 13.4–14.5 seconds.
After the SQL fix the same calls took about 2.0–2.2 seconds each. These are measurements reported in
githubnext/gh-cao#22229 on a local Aspire stack with synthetic GitHub data, not production traffic.

#### Keywords

Aspire DevOps QA, githubnext/gh-cao, agentic workflows, GitHub Actions, inner loop, outer loop, virtual user,
client/server app, browser client, Go API server, Azure, Playwright, Chromium, OpenTelemetry, OTel, PostgreSQL,
query planning, synthetic data, replay, regression test

#### Captions

- Does the agent have to wait for a reviewer to tell it what went wrong?
- No. GitHub schedules the run and handles review. Inside that run, the agent can try a task, fix a problem and try again.
- Is the agent just calling an API?
- It tests the whole client/server app. A virtual user opens the Value tab in a browser. The browser calls the Go API server, which queries PostgreSQL.
- Do I need to deploy that to Azure first?
- No. Azure is one possible host. This test ran locally with Aspire. The collector got synthetic GitHub data, but the app and database were real.
- All four calls succeeded. So what went wrong?
- Each took about fourteen seconds. OpenTelemetry traces pointed to PostgreSQL. The database spent seconds planning a query that ran in milliseconds.
- How did the agent know the fix worked?
- It limited SQL inlining, restarted the stack and replayed just that tab. About two seconds per call. The pull request came with that comparison and a regression test.

#### Steps

- Inside GitHub's scheduled QA loop, the agent follows OpenTelemetry traces to PostgreSQL. Query planning accounts
  for seconds of waiting despite no errors.
- The agent fixes the SQL, restarts the stack and replays Value. Each of the four calls now takes about 2.0 to
  2.2 seconds instead of 13.4 to 14.5. The draft goes back to GitHub for review and merge.

#### Reading

[{"type":"text","text":"Close the loop inside the agent. Test the whole client/server app: a virtual DevOps user drives the browser client with Playwright in Chromium. The browser calls the Go API server, which queries PostgreSQL. Azure is an optional host. This test ran locally, not on Azure."},{"type":"text","text":"Outer loop: GitHub schedules Aspire DevOps QA every 30 minutes unless a QA pull request is open. A verified fix goes to GitHub as a draft for review and merge. Inner loop: open the Value tab, inspect OpenTelemetry traces, fix the SQL, restart the stack and replay the same tab."},{"type":"table","caption":"Value tab: four concurrent API calls, duration per call","columns":["Attempt","Reported range"],"rows":[["First try","13.4–14.5 seconds"],["After restart","About 2.0–2.2 seconds"]]},{"type":"text","text":"No API requests failed and no error spans were recorded. PostgreSQL child spans took 12.8–13.5 seconds. EXPLAIN isolated planning. Limiting SQL inlining to six levels reduced planning for one captured statement from 8,028 to 659 milliseconds. Only Value was replayed. Source: githubnext/gh-cao run 47544624442 and pull request #22229, 5 Dec 2026. One local Aspire stack with a real dashboard, Go server, collector and PostgreSQL, and a synthetic GitHub API. Not production."}]

#### Visualization

slide-type: data
analytical-intent: comparison, flow
narrative-pattern: reveal, contrast
techniques: flow-diagram, big-number
composition: nested
animation: progressive-reveal
devices: direct-labels, annotation, highlight
continuity: turns #feedback-loops into a measured example inside one agent run; #trust-your-process asks how much human review remains once the PR carries evidence
