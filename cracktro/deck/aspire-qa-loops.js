window.CracktroDeck.slide({
  id: "aspire-qa-loops",
  scope: true,
  css: `
    .s-aqa .u-h { position: absolute; left: var(--u-mx); top: 104px; font-size: 96px; }
    .s-aqa .stack { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 224px; margin: 0;
      display: flex; align-items: center; gap: 22px; white-space: nowrap; font-size: 40px; }
    .s-aqa .stack span { color: var(--u-blue-ink); }
    .s-aqa .stack small { margin-left: auto; border-left: 2px solid var(--u-muted); padding-left: 32px;
      color: var(--u-ink-2); font-size: 30px; }
    .s-aqa .loops { position: absolute; inset: 0; width: 100%; height: 100%; fill: var(--u-ink); }
    .s-aqa .outer { color: var(--u-blue); }
    .s-aqa .inner { color: var(--u-purple); }
    .s-aqa .track { fill: none; stroke: currentColor; stroke-width: 3; }
    .s-aqa .arrow { fill: currentColor; }
    .s-aqa .label { font: 400 34px/1 var(--sans); }
    .s-aqa .owner { font: 400 28px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
    .s-aqa .outer .owner { fill: var(--u-blue-ink); }
    .s-aqa .inner .owner { fill: var(--u-purple-ink); }
    .s-aqa .result { font: 400 112px/1 var(--display); font-variant-numeric: tabular-nums; }
    .s-aqa .replay { fill: var(--u-green-ink); }
    .s-aqa .prompt { font: 400 52px/1.2 var(--display); letter-spacing: -.02em; }
    .s-aqa .source { position: absolute; top: 924px; left: 0; width: 100%; display: flex; justify-content: center; align-items: center; gap: 20px;
      color: var(--u-ink-3); font: 400 20px/1 var(--mono); }
    @media (prefers-reduced-motion: no-preference) {
      .s-aqa .reveal { animation: aqa-in .35s ease-out; }
    }
    @keyframes aqa-in { from { opacity: 0; } to { opacity: 1; } }
  `,
  build: ({ h, s, eyebrow, frame, stepper }) => {
    const text = (x, y, value, cls = "label") => s("text", { x, y, class: cls, "text-anchor": "middle" }, value);
    const arrow = (x, y, back = false) => s("path", { class: "arrow", d: "M-12 -9 L9 0 L-12 9 Z",
      transform: `translate(${x} ${y}) rotate(${back ? 180 : 0})` });
    const outer = s("g", { class: "outer" },
      s("path", { class: "track", d: "M120 350 H108 Q66 350 66 392 V832 Q66 874 108 874 H1812 Q1854 874 1854 832 V392 Q1854 350 1812 350 H1768 M325 350 H425 M705 350 H969 M1165 350 H1440" }),
      text(222, 360, "GitHub", "owner"),
      text(565, 361, "Schedule QA"), arrow(959, 350),
      text(1067, 361, "Draft PR"), arrow(1430, 350),
      text(1604, 361, "Review & merge"), arrow(960, 874, true));
    const inner = s("g", { class: "inner" },
      s("path", { class: "track", d: "M210 448 H208 Q166 448 166 490 V731 Q166 773 208 773 H770 M1150 773 H1712 Q1754 773 1754 731 V490 Q1754 448 1712 448 H1704 M366 448 H414 M702 448 H799 M1211 448 H1290 M1450 448 H1528" }),
      text(288, 458, "Agent", "owner"),
      text(558, 459, "Open Value tab"), arrow(789, 448),
      text(1005, 459, "Inspect OpenTelemetry"), arrow(1280, 448),
      text(1370, 459, "Fix SQL"), arrow(1518, 448),
      text(1616, 459, "Restart"),
      text(960, 784, "Replay the same tab"), arrow(761, 773, true));
    const question = s("g", {}, text(1320, 592, "Four calls in parallel.", "prompt"), text(1320, 660, "No errors. Why the wait?", "prompt"));
    const diagnosis = s("g", {}, text(1320, 592, "PostgreSQL spent seconds", "prompt"), text(1320, 660, "planning the query.", "prompt"));
    const replay = s("g", { class: "replay" }, text(1320, 562, "Replay · per call", "owner"), text(1320, 686, "2.0–2.2 s", "result"));
    const svg = s("svg", { class: "loops", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      outer, inner, text(600, 562, "First try · per call", "owner"), text(600, 686, "13.4–14.5 s", "result"),
      s("path", { d: "M904 617 H1000 M974 591 L1000 617 L974 643", class: "track" }),
      question, diagnosis, replay);
    const evidence = window.CracktroDeck.evidence({
      kind: "pull",
      title: "One virtual user, the same four calls",
      file: "githubnext/gh-cao#22229 · Aspire DevOps QA",
      first: 7,
      lines: [
        "- **Before:** four concurrent `/api/v1/query` calls on `#page-value` each took 13.4 to 14.5 s. No error spans and no failed API requests were recorded.",
        "- **After:** the same four calls take about 2.0 to 2.2 s, and the cards render. `aspire otel spans --has-error true` returns `[]`.",
        "- **Located by:** `cao_dashboard.query.execute` spans (65 to 67 queries each) and their child `cao_dashboard.postgres.query` spans (12.8 to 13.5 s). The server log reported `query completed ... duration_ms=14134`. `log_min_duration_statement` plus `EXPLAIN ANALYZE` showed a planning time of about 7.9 s and an execution time of about 8 ms.",
      ],
      mark: [7, 8],
      href: "https://github.com/githubnext/gh-cao/pull/22229",
      outcome: "Merged with a regression test",
      note: "The agent limited SQL inlining to six levels, restarted the local stack and replayed only the Value tab. These timings came from one run with synthetic data, not production.",
      source: {
        kind: "markdown",
        file: ".github/workflows/aspire-devops-qa.md",
        first: 269,
        lines: [
          "After each fix, rebuild and repeat the same user task:",
          "",
          "```bash",
          "scripts/aspire-qa-stack.sh restart",
          "```",
        ],
        mark: [269, 272],
        href: "https://github.com/githubnext/gh-cao/blob/313aa847e0ee852643f41f9860ed96d703dba7f7/.github/workflows/aspire-devops-qa.md?plain=1#L269-L273",
      },
    });
    return {
      group: "review",
      notes:
        "What: Test the whole client/server app. A virtual DevOps user drives the dashboard in Chromium with Playwright. The browser client calls the Go API server, which queries PostgreSQL. The collector reads synthetic GitHub data. Azure is one possible host, but this run used local Aspire, not Azure or production.\nWhy: GitHub schedules QA every 30 minutes unless a QA PR is open. In githubnext/gh-cao run 47544624442 on 5 Dec 2026, four concurrent Value calls took 13.4–14.5 s each with no errors. OpenTelemetry child spans put 12.8–13.5 s in PostgreSQL. EXPLAIN isolated planning. Limiting SQL inlining to depth six cut planning for one captured statement from 8,028 to 659 ms. After restart, only Value was replayed: 2.0–2.2 s per call.\nWhen: Trace the click from browser to database. Reveal the diagnosis, then the replay. The run started at 16:53 UTC, opened draft PR #22229 at 17:34 and the fix merged with a regression test at 18:01. What does the reviewer still need to check?",
      el: frame("u-process s-aqa", eyebrow("Aspire DevOps QA · Testing a client/server app"),
        h("h2", { class: "u-h" }, "Close the loop ", h("span", { class: "u-em" }, "inside the agent.")),
        h("p", { class: "stack" }, "Virtual user", h("span", {}, "→"), "Browser client", h("span", {}, "→"),
          "Go API server", h("span", {}, "→"), "PostgreSQL", h("small", {}, "Tested locally. Azure is one possible host.")),
        svg, h("div", { class: "source" }, "Measured · githubnext/gh-cao#22229 · 5 Dec 2026 · One local Aspire run with synthetic data", evidence)),
      ...stepper(2, {
        onStep(k, n, { direction, instant }) {
          [question, diagnosis, replay].forEach((el, i) => {
            el.setAttribute("visibility", i === k ? "visible" : "hidden");
            el.classList.toggle("reveal", i === k && direction > 0 && !instant && !window.CracktroDeck.reducedMotion());
          });
        },
        describe: [
          "Inside GitHub’s scheduled QA loop, the agent follows OpenTelemetry traces to PostgreSQL. Query planning accounts for seconds of waiting despite no errors.",
          "The agent fixes the SQL, restarts the stack and replays Value. Each of the four calls now takes about 2.0 to 2.2 seconds instead of 13.4 to 14.5. The draft goes back to GitHub for review and merge.",
        ],
      }),
    };
  },
});
