window.CracktroDeck.slide({
  id: "aspire-qa-loops",
  scope: true,
  css: `
    .s-aqa .u-h { position: absolute; left: var(--u-mx); top: 104px; width: 1780px; }
    .s-aqa .art { position: absolute; inset: 0; width: 100%; height: 100%; overflow: hidden; fill: var(--u-ink); }
    .s-aqa .art text { font-family: var(--sans); font-size: 44px; }
    .s-aqa .art .num { font: 400 88px/1 var(--display); letter-spacing: -.03em; }
    .s-aqa .art .huge { font: 400 150px/1 var(--display); letter-spacing: -.04em; }
    .s-aqa .art .fastt { fill: var(--u-green-ink); }
    .s-aqa .art .lensnum { font: 400 104px/1 var(--display); letter-spacing: -.03em; fill: var(--u-canvas); }
    .s-aqa .art .lenslbl { font-size: 34px; fill: var(--u-canvas); }
    .s-aqa .art .soft { fill: var(--u-ink-2); }
    .s-aqa .slow { fill: var(--u-orange); }
    .s-aqa .run { fill: var(--u-ink); transition: fill .5s; }
    .s-aqa .paper { fill: var(--u-canvas); }
    .s-aqa .ring { fill: none; stroke: var(--u-ink); stroke-width: 16; transition: stroke .5s; }
    .s-aqa .handle { stroke: var(--u-ink); stroke-width: 38; stroke-linecap: round; transition: stroke .5s; }
    .s-aqa .zero { stroke: var(--u-ink); stroke-width: 5; }
    .s-aqa .ghost { fill: none; stroke: var(--u-orange); stroke-width: 4; stroke-dasharray: 14 10; opacity: 0; transition: opacity .5s; }
    .s-aqa.fixed .ghost { opacity: 1; }
    .s-aqa .shrink { transform-box: fill-box; transform-origin: left center;
      transition: transform 1s cubic-bezier(.6,0,.2,1), fill .8s; }
    .s-aqa.fixed .shrink { transform: var(--to); fill: var(--u-green); }
    .s-aqa .plan { transform: scaleX(0); transform-box: fill-box; transform-origin: left center;
      transition: transform .9s cubic-bezier(.2,.8,.2,1), fill-opacity .5s; }
    .s-aqa.open .plan { transform: none; }
    .s-aqa .fade { opacity: 0; transition: opacity .4s; }
    .s-aqa .on0 { opacity: 1; }
    .s-aqa.open .on0:not(.on1) { opacity: 0; }
    .s-aqa.open .on1 { opacity: 1; transition-delay: .5s; }
    .s-aqa.fixed .on1:not(.on2) { opacity: 0; transition-delay: 0s; }
    .s-aqa.fixed .on2 { opacity: 1; transition-delay: .8s; }
    .s-aqa .lens { opacity: 0; transform: scale(.15); transform-box: view-box; transform-origin: 1036px 674px;
      transition: opacity .3s, transform .7s cubic-bezier(.2,1.4,.4,1); }
    .s-aqa.open .lens { opacity: 1; transform: none; transition-delay: .9s; }
    .s-aqa .lensslow { transition: fill-opacity .5s; }
    .s-aqa.fixed .plan, .s-aqa.fixed .lensslow { fill-opacity: .25; }
    .s-aqa.fixed .run { fill: var(--u-ink-3); }
    .s-aqa.fixed .ring, .s-aqa.fixed .handle { stroke: var(--u-ink-3); }
    .s-aqa .source { position: absolute; top: 922px; left: 210px; display: flex; align-items: center; gap: 24px;
      color: var(--u-ink-2); font: 400 26px/1.2 var(--sans); }
    .s-aqa.inst *, .still .s-aqa .run, .still .s-aqa .ring, .still .s-aqa .handle, .still .s-aqa .ghost, .still .s-aqa .shrink,
    .still .s-aqa .plan, .still .s-aqa .fade, .still .s-aqa .lens, .still .s-aqa .lensslow { transition: none !important; }
    @media (prefers-reduced-motion: reduce) { .s-aqa * { transition: none !important; } }
  `,
  build: ({ h, s, eyebrow, frame, stepper, uid, url }) => {
    const X0 = 120, PX = 116, x = (sec) => X0 + sec * PX;
    const ZOOM = 250, LX = x(7.9), LY = 674, LR = 200, BAR = 116;
    const text = (tx, ty, value, cls, anchor = "start", extra = {}) =>
      s("text", { x: tx, y: ty, class: cls, "text-anchor": anchor, ...extra }, value);
    const to = (css) => ({ style: `--to: ${css}` });

    // Both rows start at the same zero line and share one seconds scale.
    const seeThrough = { "data-cracktro-see-through-text": "ignore" };
    const callY = 326, planY = LY - BAR / 2, mid = (y) => y + BAR / 2;
    // Row 1: one Value-tab API call, reported as a 13.4–14.5 s range.
    const call = s("g", {},
      s("rect", { x: X0, y: callY, width: 14.5 * PX, height: BAR, class: "ghost" }),
      s("rect", { x: X0, y: callY, width: 13.4 * PX, height: BAR, class: "slow shrink", "data-cr-chart-mark": "",
        ...to(`scaleX(${(2.0 / 13.4).toFixed(4)})`) }),
      s("rect", { x: x(13.4), y: callY, width: 1.1 * PX, height: BAR, class: "slow shrink", "fill-opacity": .45,
        ...to(`translateX(${(-11.4 * PX).toFixed(1)}px) scaleX(${(0.2 / 1.1).toFixed(4)})`) }));
    const callText = s("g", { class: "fade on0 on1" },
      text(X0 + 32, mid(callY) + 15, "One API call", "", "start", seeThrough),
      text(x(13.4) - 28, mid(callY) + 31, "13.4–14.5 s", "num", "end", seeThrough));
    const callAfter = s("g", { class: "fade on2" },
      text(x(2.2) + 36, mid(callY) + 31, "2.0–2.2 s", "num fastt", "start", seeThrough),
      text(x(14.5) - 32, mid(callY) + 15, "was 13.4–14.5 s", "soft", "end", seeThrough));

    const ask = s("g", { class: "fade on0" },
      text(960, 660, "Where did 14 s go?", "huge", "middle"),
      text(960, 750, "Nothing failed. No error was logged.", "soft", "middle"));

    // Row 2: one captured statement. 7.9 s planning it; 8 ms running it.
    const plan = s("g", {},
      s("rect", { x: X0, y: planY, width: 7.9 * PX, height: BAR, class: "ghost" }),
      s("rect", { x: X0, y: planY, width: 7.9 * PX, height: BAR, class: "slow plan", "data-cr-chart-mark": "" }),
      s("rect", { x: LX, y: planY, width: 1.2, height: BAR, class: "run fade on1 on2", "data-cr-chart-mark": "" }));
    const planText = s("g", { class: "fade on1 on2" },
      text(X0 + 32, LY + 15, "Planning the query", "", "start", seeThrough),
      text(LX - LR - 34, LY + 31, "7.9 s", "num", "end", seeThrough));
    const beforeTag = s("g", { class: "fade on2" }, text(X0 + 32, planY - 28, "Before the fix", "soft"));

    // The loupe magnifies the end of the bar ×250 so the 8 ms becomes 232 px wide.
    const run = 8 * PX / 1000 * ZOOM;
    const clip = uid("aqalens");
    const lens = s("g", { class: "lens" },
      s("defs", {}, s("clipPath", { id: clip }, s("circle", { cx: LX, cy: LY, r: LR }))),
      s("line", { x1: LX + LR * .74, y1: LY + LR * .74, x2: LX + LR * 1.08, y2: LY + LR * 1.08, class: "handle" }),
      s("g", { "clip-path": url("aqalens") },
        s("rect", { x: LX - LR, y: LY - LR, width: 2 * LR, height: 2 * LR, class: "paper" }),
        s("rect", { x: LX - LR, y: LY - LR, width: LR - run / 2, height: 2 * LR, class: "slow lensslow" }),
        s("rect", { x: LX - run / 2, y: LY - LR, width: run, height: 2 * LR, class: "run" }),
        text(LX, LY + 16, "8 ms", "lensnum", "middle", seeThrough),
        text(LX, LY + 86, "running it", "lenslbl", "middle", seeThrough)),
      s("circle", { cx: LX, cy: LY, r: LR, class: "ring" }));
    const side = s("g", { class: "fade on1" },
      text(1330, 640, "Running it: 8 ms,", ""),
      text(1330, 696, "seen through a", ""),
      text(1330, 752, "250× magnifier", ""));
    const after = s("g", { class: "fade on2" },
      text(1330, 640, "Draft PR #22229", ""),
      text(1330, 696, "brings this replay", ""),
      text(1330, 752, "and a regression test", ""));

    const chart = s("g", { "data-cr-chart": "" }, call, plan,
      s("line", { x1: X0, x2: X0, y1: callY - 20, y2: planY + BAR + 20, class: "zero" }), callText, callAfter, planText, lens);
    const svg = s("svg", { class: "art", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" }, ask, chart, beforeTag, side, after);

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
      note: "The agent limited SQL inlining to six levels, restarted the local stack and replayed only the Value tab. Planning telemetry for one captured statement fell from 8,028 to 659 ms. GitHub schedules the QA; the agent reads the trace, fixes, restarts and replays, then opens a draft for people to review and merge. These timings came from one run with synthetic data, not production.",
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
    const el = frame("u-process s-aqa", eyebrow("Aspire DevOps QA · Testing a client/server app"),
      h("h2", { class: "u-h u-h-s" }, "The agent traced a 14 s call to slow query planning", h("br"),
        h("span", { class: "u-em" }, "and cut it to 2 s"), "."),
      svg, h("div", { class: "source" }, "Measured in one local run with synthetic data · bars to scale from 0 s · githubnext/gh-cao#22229 · 5 Dec 2026", evidence));
    const root = el.firstElementChild;
    return {
      group: "review",
      notes:
        "What: One Value-tab API call took 13.4–14.5 s and succeeded. The agent opened the trace: for one captured statement, EXPLAIN ANALYZE showed PostgreSQL spent about 7.9 s deciding how to run it (planning) and about 8 ms running it. On the shared seconds scale 8 ms is under one pixel, so the loupe magnifies it 250 times. Then the agent's fix collapses the call bar: about 2.0–2.2 s per call on replay. The planning bar and loupe stay as a faded picture of the state before the fix; by telemetry, planning for that statement went from 8,028 to 659 ms. Local Aspire stack, synthetic GitHub data, not Azure or production.\nWhy: Nothing failed, so only the trace could explain the wait. GitHub schedules QA every 30 minutes unless a QA PR is open; in githubnext/gh-cao run 47544624442 on 5 Dec 2026 the agent limited SQL inlining to depth six, restarted the stack and replayed only the Value tab before opening the draft.\nWhen: Let the 14-second bar sit, open the trace and pause on the loupe, then press once to collapse the call. The loop: GitHub schedules QA; the agent reads the trace, fixes the SQL, restarts, replays and opens a draft; people review and merge. The run started at 16:53 UTC and opened draft PR #22229 at 17:34; a person merged it with a regression test at 18:01. Ask what the reviewer still needs to check.",
      el,
      ...stepper(2, {
        onStep(k, n, { instant }) {
          root.classList.toggle("inst", !!instant);
          root.classList.toggle("open", k >= 1);
          root.classList.toggle("fixed", k >= 2);
        },
        describe: [
          "The agent opens the trace: below the 14-second call, an orange bar on the same scale shows PostgreSQL spent about 7.9 seconds planning one captured statement. At its end, a large magnifier enlarges a hairline 250 times: running the query took 8 milliseconds.",
          "The agent limits SQL inlining, restarts the stack and replays the Value tab. The call bar collapses to a green stub inside a dashed outline of the first try: about 2.0 to 2.2 seconds instead of 13.4 to 14.5. The planning bar and magnifier stay, faded, as the state before the fix. Draft PR #22229 brings the replay and a regression test to review.",
        ],
      }),
    };
  },
});
