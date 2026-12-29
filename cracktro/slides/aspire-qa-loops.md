### The agent traced a 14 s call to slow query planning and cut it to 2 s. {#aspire-qa-loops}

#### Summary

GitHub schedules Aspire DevOps QA and brings the resulting pull request to review. Inside one run, a virtual
user tests a client/server app through its browser client, Go API server and PostgreSQL. The agent follows
OpenTelemetry traces, fixes the code, restarts the stack and repeats the task. Azure is one possible host,
but this test ran locally. On 5 Dec 2026, all four concurrent API calls for the Value tab succeeded but each took 13.4–14.5 seconds.
The trace pointed to PostgreSQL, where one captured statement spent about 7.9 seconds deciding how to run
(planning) but 8 milliseconds running. After the SQL fix the same calls took about 2.0–2.2 seconds each. These are measurements reported in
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
- Each took about fourteen seconds, and nothing logged an error. The trace led into PostgreSQL, where the time went before the query had even started.
- How did the agent know the fix worked?
- It limited SQL inlining, restarted the stack and replayed the same tab: about two seconds per call. The reviewer gets that comparison and a regression test, not a promise.

#### Steps

- The agent opens the trace: below the 14-second call, an orange bar on the same scale shows PostgreSQL spent about
  7.9 seconds planning one captured statement. At its end, a large magnifier enlarges a hairline 250 times: running
  the query took 8 milliseconds.
- The agent limits SQL inlining, restarts the stack and replays the Value tab. The call bar collapses to a green stub
  inside a dashed outline of the first try: about 2.0 to 2.2 seconds instead of 13.4 to 14.5. The planning bar and
  magnifier stay, faded, as the state before the fix. Draft PR #22229 brings the replay and a regression test to
  review.

#### Reading

[{"type":"text","text":"Close the loop inside the agent. Test the whole client/server app: a virtual DevOps user drives the browser client with Playwright in Chromium. The browser calls the Go API server, which queries PostgreSQL. Azure is an optional host. This test ran locally, not on Azure."},{"type":"text","text":"Outer loop: GitHub schedules Aspire DevOps QA every 30 minutes unless a QA pull request is open. A verified fix goes to GitHub as a draft for review and merge. Inner loop: open the Value tab, inspect OpenTelemetry traces, fix the SQL, restart the stack and replay the same tab."},{"type":"table","caption":"Value tab: four concurrent API calls, duration per call","columns":["Attempt","Reported range"],"rows":[["First try","13.4–14.5 seconds"],["After restart","About 2.0–2.2 seconds"]]},{"type":"text","text":"No API requests failed and no error spans were recorded. PostgreSQL child spans took 12.8–13.5 seconds. EXPLAIN isolated planning. Limiting SQL inlining to six levels reduced planning for one captured statement from 8,028 to 659 milliseconds. Only Value was replayed. Source: githubnext/gh-cao run 47544624442 and pull request #22229, 5 Dec 2026. One local Aspire stack with a real dashboard, Go server, collector and PostgreSQL, and a synthetic GitHub API. Not production."}]

#### Visualization

slide-type: data
analytical-intent: comparison
narrative-pattern: anomaly, transformation
techniques: bar-chart, custom:magnifier-loupe, big-number
composition: superposed
animation: staged-transition, semantic-zoom
devices: direct-labels, annotation, highlight, predict-reveal, reference-line
continuity: turns #feedback-loops into a measured example inside one agent run; #trust-your-process asks how much human review remains once the PR carries evidence

#### Rank

total: 77.3
scores: thesis 2, arc 3, focus 2, encoding 2, evidence 3, voice 3, memorability 1
fingerprint: f2ee56c8717a
rubric: 3
ranked: 2026-12-21
why: Boringness 2: text-led nested loops; 14 s→2 s shown as numerals, not length.
fix: Big number with comparison: bars to scale inside the loop. Title: 'Inside one run, the agent traced and fixed a 14-second query down to 2 seconds.'

