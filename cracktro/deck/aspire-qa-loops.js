window.CracktroDeck.slide({
  id: "aspire-qa-loops",
  scope: true,
  css: `
    .s-aqa .u-h { position: absolute; left: var(--u-mx); top: 92px; max-width: 1792px; font-size: 64px; }
    .s-aqa .nw { white-space: nowrap; }
    .s-aqa .art { position: absolute; inset: 0; width: 100%; height: 100%; fill: var(--u-ink); }
    .s-aqa .art text { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; }
    .s-aqa .art .onbar, .s-aqa .art .inlens { stroke: none; }
    .s-aqa .rail { font: 400 22px/1 var(--mono); letter-spacing: .04em; fill: var(--u-ink-3); }
    .s-aqa .rail .hot { fill: var(--u-purple-ink); }
    .s-aqa .rail .arrow { fill: var(--u-ink-3); stroke: none; }
    .s-aqa .cap { font: 400 28px/1 var(--sans); fill: var(--u-ink-2); }
    .s-aqa .val { font: 400 48px/1 var(--display); font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
    .s-aqa .slowt { fill: var(--u-orange-ink); }
    .s-aqa .fastt { fill: var(--u-green-ink); }
    .s-aqa .giant { font: 400 200px/1 var(--display); letter-spacing: -.04em; fill: var(--u-ink); }
    .s-aqa .say { font: 400 38px/1 var(--sans); fill: var(--u-ink); }
    .s-aqa .small { font: 400 22px/1 var(--mono); fill: var(--u-ink); }
    .s-aqa .note { font: 400 22px/1 var(--mono); fill: var(--u-ink-3); }
    .s-aqa .big { font: 400 44px/1 var(--sans); fill: var(--u-ink); }
    .s-aqa .stamp { font: 400 112px/1 var(--display); letter-spacing: -.03em; fill: var(--u-green-ink); }
    .s-aqa .lensnum { font: 400 84px/1 var(--display); fill: var(--u-canvas); }
    .s-aqa .lenslbl { font: 400 20px/1 var(--mono); letter-spacing: .06em; fill: var(--u-canvas); }
    .s-aqa .slow { fill: var(--u-orange); }
    .s-aqa .run { fill: var(--u-ink); }
    .s-aqa .paper { fill: var(--u-canvas); }
    .s-aqa .ring { fill: none; stroke: var(--u-ink); stroke-width: 12; }
    .s-aqa .handle { stroke: var(--u-ink); stroke-width: 30; stroke-linecap: round; }
    .s-aqa .axis { stroke: var(--u-rule); stroke-width: 2; }
    .s-aqa .grid { stroke: var(--u-rule); stroke-width: 1.5; stroke-dasharray: 3 7; }
    .s-aqa .tick { font: 400 20px/1 var(--mono); fill: var(--u-ink-3); }
    .s-aqa .ghost { fill: none; stroke: var(--u-orange); stroke-width: 3; stroke-dasharray: 10 8; opacity: 0; transition: opacity .5s; }
    .s-aqa.fixed .ghost { opacity: 1; transition-delay: .35s; }
    .s-aqa .shrink { transform-box: fill-box; transform-origin: left center;
      transition: transform 1s cubic-bezier(.6,0,.2,1), fill .8s; }
    .s-aqa.fixed .shrink { transform: var(--to); fill: var(--u-green); transition-delay: .35s; }
    .s-aqa .plan { transform: scaleX(0); transition: transform .9s cubic-bezier(.2,.8,.2,1), fill .8s; }
    .s-aqa.open .plan { transform: scaleX(1); }
    .s-aqa.open.fixed .plan { transform: var(--to); }
    .s-aqa .inbar, .s-aqa .side, .s-aqa .after, .s-aqa .hair { opacity: 0; transition: opacity .4s; }
    .s-aqa.open .inbar { opacity: 1; transition-delay: .5s; }
    .s-aqa.open .hair { opacity: 1; }
    .s-aqa.open .side { opacity: 1; transition-delay: 1.4s; }
    .s-aqa .lens { opacity: 0; transform: scale(.15); transform-box: view-box; transform-origin: 1036px 640px;
      transition: opacity .3s, transform .7s cubic-bezier(.2,1.4,.4,1); }
    .s-aqa.open .lens { opacity: 1; transform: scale(1); transition-delay: .9s; }
    .s-aqa.fixed .inbar, .s-aqa.fixed .side, .s-aqa.fixed .lens, .s-aqa.fixed .hair { opacity: 0; transition-delay: 0s; }
    .s-aqa.fixed .after { opacity: 1; transition: opacity .5s 1.25s; }
    .s-aqa .ask { font: 400 280px/1 var(--display); fill: var(--u-ink-3); transition: opacity .3s; }
    .s-aqa.open .ask { opacity: 0; }
    .s-aqa .was { transition: fill .4s; }
    .s-aqa.fixed .was { fill: var(--u-ink-3); }
    .s-aqa .source { position: absolute; top: 960px; left: 0; width: 100%; display: flex; justify-content: center; align-items: center; gap: 20px;
      color: var(--u-ink-3); font: 400 20px/1 var(--mono); }
    .s-aqa.inst *, .still .s-aqa *, .still .s-aqa .ghost, .still .s-aqa .shrink, .still .s-aqa .plan, .still .s-aqa .inbar,
    .still .s-aqa .side, .still .s-aqa .after, .still .s-aqa .hair, .still .s-aqa .lens, .still .s-aqa .was, .still .s-aqa .ask { transition: none !important; }
    @media (prefers-reduced-motion: reduce) { .s-aqa * { transition: none !important; } }
  `,
  build: ({ h, s, eyebrow, frame, stepper, uid, url }) => {
    const X0 = 120, PX = 116, x = (sec) => X0 + sec * PX;
    const ZOOM = 250, LX = x(7.9), LY = 640, LR = 180;
    const text = (tx, ty, value, cls, anchor = "start", extra = {}) =>
      s("text", { x: tx, y: ty, class: cls, "text-anchor": anchor, ...extra }, value);
    const to = (css) => ({ style: `--to: ${css}` });

    const railSeg = (tx, label, cls = "") => text(tx, 284, label, cls);
    const arrow = (ax) => s("path", { class: "arrow", d: "M-10 -8 L8 0 L-10 8 Z", transform: `translate(${ax} 276)` });
    const hotTrace = railSeg(560, "read trace");
    const hotFix = railSeg(780, "fix SQL · restart · replay");
    // only the draft is the agent's work; people review and merge
    const hotPr = s("tspan", {}, "draft PR #22229");
    const prSeg = s("text", { x: 1310, y: 284 }, hotPr, " → review & merge");
    const rail = s("g", { class: "rail" },
      railSeg(X0, "GitHub schedules QA"), arrow(415),
      railSeg(440, "Agent:", "hot"), hotTrace, text(738, 284, "→", ""), hotFix, arrow(1285), prSeg);

    const gridX = [0, 2, 4, 6, 8, 10, 12, 14];
    const grid = s("g", {}, ...gridX.map((t) => s("line", { x1: x(t), x2: x(t), y1: 360, y2: 820, class: "grid" })));
    const ticks = s("g", {},
      s("line", { x1: X0, x2: x(14.6), y1: 826, y2: 826, class: "axis" }),
      ...gridX.map((t) => text(x(t), 858, t === 0 ? "0 s" : `${t} s`, "tick", "middle")));

    // Labels below sit on the canvas with a canvas halo; the dashed ghost behind them is hollow.
    const seeThrough = { "data-cracktro-see-through-text": "ignore" };
    // Row 1: one Value-tab API call, reported as a 13.4–14.5 s range.
    const callY = 366, callH = 56;
    const call = s("g", {},
      s("rect", { x: X0, y: callY, width: 14.5 * PX, height: callH, rx: 4, class: "ghost" }),
      s("rect", { x: X0, y: callY, width: 13.4 * PX, height: callH, rx: 4, class: "slow shrink", "data-cr-chart-mark": "",
        ...to(`scaleX(${(2.0 / 13.4).toFixed(4)})`) }),
      s("rect", { x: x(13.4), y: callY, width: 1.1 * PX, height: callH, rx: 4, class: "slow shrink", "fill-opacity": .45,
        ...to(`translateX(${(-11.4 * PX).toFixed(1)}px) scaleX(${(0.2 / 1.1).toFixed(4)})`) }));
    const callCap = text(X0, 348, "One Value-tab API call · 4 ran at once · all succeeded", "cap");
    const callVal = text(x(14.5), 352, "13.4–14.5 s", "val slowt was", "end");
    const callAfter = s("g", { class: "after" }, text(x(2.2) + 22, callY + 44, "2.0–2.2 s", "val fastt", "start", seeThrough));

    // Row 2: one captured statement. 7.9 s deciding how to run it; 8 ms running it.
    const planY = 470, planH = 340;
    const plan = s("g", {},
      s("rect", { x: X0, y: planY, width: 7.9 * PX, height: planH, rx: 6, class: "ghost" }),
      s("rect", { x: X0, y: planY, width: 7.9 * PX, height: planH, rx: 6, class: "slow shrink plan", "data-cr-chart-mark": "",
        ...to(`scaleX(${(0.659 / 7.9).toFixed(4)})`) }),
      s("rect", { x: LX, y: planY, width: 1.2, height: planH, class: "run hair", "data-cr-chart-mark": "" }));
    const inBar = s("g", { class: "inbar" },
      text(150, 648, "7.9 s", "giant onbar", "start", seeThrough),
      text(156, 758, "deciding how to run one query", "say onbar", "start", seeThrough),
      text(156, 794, "PostgreSQL “planning” · EXPLAIN ANALYZE", "small onbar", "start", seeThrough));

    // The loupe magnifies the end of the bar ×250 so the 8 ms becomes 232 px wide.
    const run = 8 * PX / 1000 * ZOOM;
    const clip = uid("aqalens");
    const lens = s("g", { class: "lens" },
      s("defs", {}, s("clipPath", { id: clip }, s("circle", { cx: LX, cy: LY, r: LR }))),
      s("g", { "clip-path": url("aqalens") },
        s("rect", { x: LX - LR, y: LY - LR, width: 2 * LR, height: 2 * LR, class: "paper" }),
        s("rect", { x: LX - LR, y: LY - LR, width: LR - run / 2, height: 2 * LR, class: "slow" }),
        s("rect", { x: LX - run / 2, y: LY - LR, width: run, height: 2 * LR, class: "run" }),
        text(LX, LY + 24, "8 ms", "lensnum inlens", "middle", seeThrough),
        text(LX, LY + 66, "RUNNING", "lenslbl inlens", "middle", seeThrough)),
      s("circle", { cx: LX, cy: LY, r: LR, class: "ring" }),
      s("line", { x1: LX + LR * .72, y1: LY + LR * .72, x2: 1236, y2: 832, class: "handle" }));
    const side = s("g", { class: "side" },
      text(1260, 576, "The query itself", "big"),
      text(1260, 628, "ran in 8 ms.", "big"),
      text(1260, 674, "lens ×250 · true width under 1 px", "note"));

    const after = s("g", { class: "after" },
      text(x(0.659) + 24, 620, "deciding: 659 ms after the fix", "cap", "start", seeThrough),
      text(x(0.659) + 24, 656, "(planning telemetry; 8,028 ms before)", "note", "start", seeThrough),
      text(1090, 488, "Draft PR #22229 goes to review with", "cap", "start", seeThrough),
      text(1090, 640, "14 s → 2 s", "stamp", "start", seeThrough),
      text(1090, 704, "per call, same tab replayed · plus a regression test", "note", "start", seeThrough));

    const ask = text(960, 720, "?", "ask", "middle");

    const chart = s("g", { "data-cr-chart": "" }, grid, ticks, call, plan, inBar, lens);
    const svg = s("svg", { class: "art", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      rail, ask, chart, callCap, callVal, callAfter, side, after);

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
    const el = frame("u-process s-aqa", eyebrow("Aspire DevOps QA · Testing a client/server app"),
      h("h2", { class: "u-h" }, "Before review, the agent found 7.9 s spent deciding how to run a query that took 8 ms, ",
        h("span", { class: "u-em" }, "and fixed it.")),
      svg, h("div", { class: "source" }, "Measured · durations to scale in seconds, drawn from 0 · githubnext/gh-cao#22229 · 5 Dec 2026 · One local Aspire run with synthetic data", evidence));
    const root = el.firstElementChild;
    return {
      group: "review",
      notes:
        "What: One Value-tab API call took 13.4–14.5 s and succeeded. The agent opened the trace: for one captured statement, EXPLAIN ANALYZE showed PostgreSQL spent about 7.9 s deciding how to run it (planning) and about 8 ms running it. On the shared seconds scale 8 ms is under one pixel, so the loupe magnifies it 250 times. Then the agent's fix collapses both bars: about 2.0–2.2 s per call on replay, planning 8,028 → 659 ms by telemetry. Local Aspire stack, synthetic GitHub data, not Azure or production.\nWhy: Nothing failed, so only the trace could explain the wait. GitHub schedules QA every 30 minutes unless a QA PR is open; in githubnext/gh-cao run 47544624442 on 5 Dec 2026 the agent limited SQL inlining to depth six, restarted the stack and replayed only the Value tab before opening the draft.\nWhen: Let the 14-second bar sit, open the trace and pause on the loupe, then press once to collapse it. The run started at 16:53 UTC and opened draft PR #22229 at 17:34; a person merged it with a regression test at 18:01. Ask what the reviewer still needs to check.",
      el,
      ...stepper(2, {
        onStep(k, n, { instant }) {
          root.classList.toggle("inst", !!instant);
          root.classList.toggle("open", k >= 1);
          root.classList.toggle("fixed", k >= 2);
          hotTrace.classList.toggle("hot", k >= 1);
          hotFix.classList.toggle("hot", k >= 2);
          hotPr.classList.toggle("hot", k >= 2);
        },
        describe: [
          "The agent opens the trace: a huge orange bar shows PostgreSQL spent about 7.9 seconds deciding how to run one captured statement. At its end, a loupe magnifies a hairline 250 times: running the query took 8 milliseconds.",
          "The agent limits SQL inlining, restarts the stack and replays the Value tab. Both bars collapse to green stubs inside dashed outlines of the first try: each call takes about 2.0 to 2.2 seconds instead of 13.4 to 14.5, and deciding time falls from 8,028 to 659 milliseconds. The draft goes to GitHub for review and merge.",
        ],
      }),
    };
  },
});
