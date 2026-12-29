window.CracktroDeck.slide({
  id: "how-prs-land",
  scope: true,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const P = "s-hpl";
    const D = window.CracktroDeck;
    const SNAPSHOT = "13 Nov 2026";
    const WINDOW = `opened 12 Aug 2025 – 28 Oct 2026, merged by ${SNAPSHOT}`;
    // Rows: workflow PRs, Copilot ← AW-written issue, Copilot ← human issue, Copilot with no issue, other.
    const CHARTS = [
      {
        label: "Time to merge",
        unit: "min",
        bins: ["<10m", "10–30m", "30m–1h", "1–6h", "6–24h", "1–7d", ">7d"],
        edges: [1, 10, 30, 60, 360, 1440, 10080, 40320], // minutes; a median sits inside its bin on a log scale
        data: [
          [638, 447, 324, 1047, 243, 25, 0],
          [129, 1385, 957, 1879, 497, 33, 0],
          [7, 154, 230, 897, 295, 37, 3],
          [876, 1978, 1466, 2121, 425, 61, 2],
          [581, 353, 254, 553, 173, 49, 18],
        ],
        all: 51, wf: 55, p90: "90% within 6.1 h",
      },
      {
        label: "Lines changed per PR",
        unit: "lines",
        bins: ["<10", "10–49", "50–199", "200–999", "1k–5k", "5k+"],
        edges: [1, 10, 50, 200, 1000, 5000, 25000],
        data: [
          [519, 1172, 676, 317, 31, 9],
          [515, 1192, 1470, 1290, 350, 63],
          [52, 177, 476, 604, 210, 104],
          [668, 1260, 1693, 2005, 1011, 292],
          [237, 373, 401, 541, 337, 92],
        ],
        all: 120, wf: 34, p90: "90% under 1,560",
      },
    ].map(c => ({ ...c, totals: c.bins.map((_, i) => c.data.reduce((sum, row) => sum + row[i], 0)) }));
    const { format } = window.CracktroMeasurements;
    const fmt = value => format({ value });
    const median = (chart, origin) => format({ value: chart[origin], unit: chart.unit });
    const TOTAL = CHARTS[0].totals.reduce((a, b) => a + b, 0);
    const WF_N = CHARTS[0].data[0].reduce((a, b) => a + b, 0);
    // normalise each group to 100 tiles (largest remainder), so 2,724 workflow PRs and 18,137 PRs compare as shapes
    const tiles = counts => {
      const n = counts.reduce((a, b) => a + b, 0), q = counts.map(v => v * 100 / n), f = q.map(Math.floor);
      q.map((v, i) => [v - f[i], i]).sort((a, b) => b[0] - a[0]).slice(0, 100 - f.reduce((a, b) => a + b, 0))
        .forEach(([, i]) => f[i]++);
      return f;
    };

    const COLS = 5, TILE = 14, PITCH = 17, BLOCK = COLS * PITCH - (PITCH - TILE);
    const UP = 640, DOWN = 690, SPINE = 671; // purple grows up from UP, grey hangs down from DOWN
    const PW = 840, PX = [64, 1016], GUT = 118;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1500px; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 28px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-k { font: 400 22px/1 var(--mono); letter-spacing: .12em; fill: var(--u-ink); }
      .${P} .${P}-p90 { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-ax { font: 400 17px/1 var(--mono); letter-spacing: .02em; fill: var(--u-ink-2); font-variant-numeric: tabular-nums; }
      .${P} .${P}-gl { font: 400 17px/1.1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-glw { fill: var(--u-purple-ink); }
      .${P} .${P}-ml { font: 400 26px/1 var(--display); letter-spacing: -0.01em; font-variant-numeric: tabular-nums; fill: var(--u-ink-2); }
      .${P} .${P}-mw { fill: var(--u-purple-ink); }
      .${P} .${P}-call { font: 400 44px/1 var(--display); letter-spacing: -0.02em; fill: var(--u-purple-ink); }
      .${P} .${P}-hr { font: 400 16px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-purple-ink); }
      .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P}-spine { stroke: var(--u-rule); stroke-width: 1; }
      .${P}-band { fill: var(--u-purple); opacity: .07; }
      .${P}-bandl { stroke: var(--u-purple); stroke-width: 2; stroke-dasharray: 3 5; }
      .${P}-all { fill: var(--u-muted); }
      .${P}-wf { fill: var(--u-purple); }
      .${P}-tk { stroke: var(--u-ink-2); stroke-width: 2; stroke-dasharray: 6 5; }
      .${P}-tw { stroke: var(--u-purple); stroke-width: 4; }
      .${P}-t { opacity: 0; transition: opacity .35s ease, transform .55s cubic-bezier(.2,.8,.3,1.15); }
      .${P}-tu { transform: translateY(-46px); }
      .${P}-td { transform: translateY(46px); }
      .${P}-on .${P}-t { opacity: 1; transform: none; }
      .${P}-st { opacity: 0; transition: opacity .45s ease; }
      .${P}-st.${P}-on { opacity: 1; }
      .cr-still .${P}-t, .cr-still .${P}-st, .still .${P}-t, .still .${P}-st,
      .motion-off .${P}-t, .motion-off .${P}-st { transition: none !important; transition-delay: 0s !important; }
      @media (prefers-reduced-motion: reduce) { .${P}-t, .${P}-st { transition: none !important; transition-delay: 0s !important; } }
      .${P} .${P}-h > .u-em { transition: color .5s; }
      .${P}:not(.${P}-s1):not(.${P}-s2) .${P}-h > .u-em.${P}-e1,
      .${P}:not(.${P}-s2) .${P}-h > .u-em.${P}-e2 { color: var(--u-ink); }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    // staged groups: [step, element]; group k is on once the stepper reaches k
    const staged = [];
    const stage = (step, el) => { staged.push([step, el]); return el; };

    const panels = CHARTS.map((c, ci) => {
      const x0 = PX[ci] + GUT, slot = (PW - GUT) / c.bins.length;
      const center = i => x0 + slot * (i + 0.5);
      const left = i => center(i) - BLOCK / 2;
      // x of a value: its bin's tile block, log-interpolated across the block's width
      const xOf = v => {
        const i = c.edges.findIndex((e, j) => v >= e && v < c.edges[j + 1]);
        const u = (Math.log(v) - Math.log(c.edges[i])) / (Math.log(c.edges[i + 1]) - Math.log(c.edges[i]));
        return left(i) + u * BLOCK;
      };
      const wfT = tiles(c.data[0]), allT = tiles(c.totals);
      const tileSet = (counts, up, cls) => counts.flatMap((n, b) => Array.from({ length: n }, (_, k) => {
        const row = Math.floor(k / COLS), col = k % COLS;
        const y = up ? UP - (row + 1) * PITCH + (PITCH - TILE) : DOWN + row * PITCH;
        return s("rect", {
          x: (left(b) + col * PITCH).toFixed(1), y, width: TILE, height: TILE, rx: 3,
          class: `${P}-t ${up ? `${P}-tu` : `${P}-td`} ${cls}`, "data-cr-chart-mark": "",
          style: `transition-delay: ${b * 70 + row * 45 + col * 8}ms`,
        });
      }));
      const wfStep = ci + 1;
      const xa = xOf(c.all), xw = xOf(c.wf);
      const head = s("g", {},
        tx(PX[ci], 392, `${P}-k`, c.label.toUpperCase()),
        tx(PX[ci] + PW, 392, `${P}-p90`, `all PRs: ${c.p90}`, "end"),
        s("line", { x1: x0 - 8, x2: PX[ci] + PW, y1: SPINE - 22, y2: SPINE - 22, class: `${P}-spine` }),
        s("line", { x1: x0 - 8, x2: PX[ci] + PW, y1: SPINE + 12, y2: SPINE + 12, class: `${P}-spine` }),
        c.bins.map((b, i) => tx(center(i), SPINE + 6, `${P}-ax`, b, "middle")),
        s("text", { x: PX[ci], y: 590, class: `${P}-gl ${P}-glw` }, s("tspan", { x: PX[ci] }, "Workflow"), s("tspan", { x: PX[ci], dy: 20 }, "PRs ▲")),
        s("text", { x: PX[ci], y: 720, class: `${P}-gl` }, s("tspan", { x: PX[ci] }, "All PRs ▼")));
      // the hour boundary sits between the 30m–1h and 1–6h bins
      const hourX = ci === 0 ? (center(2) + center(3)) / 2 : null;
      const hour = ci === 0 ? stage(1, s("g", { class: `${P}-st` },
        s("rect", { x: x0 - 8, y: 470, width: hourX - x0 + 8, height: 372, class: `${P}-band` }),
        s("line", { x1: hourX, x2: hourX, y1: 470, y2: 842, class: `${P}-bandl` }),
        tx(x0, 868, `${P}-hr`, "◀ within the hour"))) : null;
      const allG = stage(0, s("g", {}, tileSet(allT, false, `${P}-all`)));
      const wfG = stage(wfStep, s("g", {}, tileSet(wfT, true, `${P}-wf`)));
      const allMed = stage(0, s("g", { class: `${P}-st` },
        s("line", { x1: xa, x2: xa, y1: SPINE + 12, y2: 842, class: `${P}-tk` }),
        tx(xa + 10, 868, `${P}-ml`, `all PRs median ${median(c, "all")}`, "start")));
      const wfMed = stage(wfStep, s("g", { class: `${P}-st` },
        s("line", { x1: xw, x2: xw, y1: SPINE - 22, y2: 440, class: `${P}-tw` }),
        tx(xw - 10, 450, `${P}-ml ${P}-mw`, `workflow median ${median(c, "wf")}`, "end")));
      const call = stage(wfStep, s("g", { class: `${P}-st` },
        tx(PX[ci] + PW, 520, `${P}-call`, ci === 0 ? "same hour" : "under a third the size", "end")));
      return s("g", { "data-cr-chart": "" }, hour, head, allG, wfG, allMed, wfMed, call);
    });

    const src = s("g", {},
      tx(64, 930, `${P}-src`, `Measured · ${fmt(TOTAL)} gh-aw PRs ${WINDOW} · GitHub API · snapshot ${SNAPSHOT}`),
      tx(64, 956, `${P}-src`, "Time = merged − opened · size = lines added + removed, lock files included · correlation, not causation: workflows scope their PRs"));
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      panels, src);

    const report = window.CracktroMeasurements.create({
      kind: "measured",
      snapshot: SNAPSHOT,
      window: WINDOW,
      metrics: [
        { label: "All merged PRs", value: TOTAL },
        { label: "Workflow PRs", value: WF_N },
        ...CHARTS.flatMap(c => [
          { label: `${c.label}, median for all PRs`, value: c.all, unit: c.unit },
          { label: `${c.label}, median for workflow PRs`, value: c.wf, unit: c.unit },
        ]),
      ],
      evidence: {
        kind: "markdown",
        title: "How to find workflow PRs by marker",
        file: "docs/src/content/docs/reference/footers.md",
        lines: [
          "### Searching for Workflow-Created Items",
          "",
          "Use the `gh-aw-workflow-id` marker (the workflow filename without `.md`) to find items in GitHub search:",
          "",
          "```",
          'repo:owner/repo is:issue is:open "gh-aw-workflow-id: daily-team-status" in:body',
          'repo:owner/repo "gh-aw-workflow-id: bot-responder" in:comments',
          "```",
        ],
        first: 61,
        mark: [63],
        note: "gh-aw documents this marker for finding workflow-created items. The slide does not count by it: it uses the gh-aw history slide's broader, unpublished classification (2,724). Counting by body marker alone (re-measured 15 Dec 2026) finds 1,995, with medians of 50 min and 39 lines; the conclusion holds.",
        href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/footers.md?plain=1#L61-L68",
      },
    });
    const evSlot = h("div", { class: `${P}-ev` }, report.evidenceButton());

    const root = frame(`u-evidence ${P}`, eyebrow("Evidence · how PRs land"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Workflow PRs are ", h("span", { class: `u-em ${P}-e2` }, "under a third the size"), h("br"),
        "and still merge ", h("span", { class: `u-em ${P}-e1` }, "within the hour"), "."),
      h("p", { class: `${P}-lede` }, `1 tile = 1% of its group · ${fmt(WF_N)} workflow PRs above, all ${fmt(TOTAL)} merged gh-aw PRs below`),
      svg, evSlot);
    const slideEl = root.firstChild || root;

    const SAY = [
      `Measured on gh-aw: ${fmt(TOTAL)} pull requests ${WINDOW}. Two grey piles of tiles hang below a spine of bins, one tile per 1% of all PRs: time to merge from under 10 minutes to over 7 days, peaking at 1 to 6 hours; lines changed from under 10 to 5,000+, spread across the middle bins. Dashed lines mark the medians, ${median(CHARTS[0], "all")} and ${median(CHARTS[1], "all")}.`,
      `The ${fmt(WF_N)} workflow pull requests rise above the time spine in purple, also 1 tile per 1%: a near mirror of the grey pile. A shaded band marks everything within the hour; the purple median, ${median(CHARTS[0], "wf")}, sits beside the grey ${median(CHARTS[0], "all")}. Callout: same hour.`,
      `Peak: the purple pile rises above the size spine and leans hard left, its tallest stack at 10 to 49 lines, while the grey pile sits to the right. Purple median ${median(CHARTS[1], "wf")} against ${median(CHARTS[1], "all")}. Callout: under a third the size. Correlation, not causation: workflows scope their own pull requests. Snapshot ${SNAPSHOT}.`,
    ];
    const apply = (k, instant) => {
      slideEl.classList.toggle(`${P}-s1`, k >= 1);
      slideEl.classList.toggle(`${P}-s2`, k >= 2);
      const set = () => staged.forEach(([at, el]) => el.classList.toggle(`${P}-on`, k >= at));
      if (instant || D.reducedMotion()) return set();
      // let newly shown tiles start from their offset so the drop plays
      staged.forEach(([at, el]) => { if (at === k && k > 0) el.classList.remove(`${P}-on`); });
      if (k === 0) staged.forEach(([at, el]) => { if (at === 0) el.classList.remove(`${P}-on`); });
      // force a style flush so the removed state commits and the transition plays
      void slideEl.getBoundingClientRect();
      set();
    };
    const st = stepper(2, {
      el: slideEl,
      onStep: (k, n, o) => apply(k, o.instant || o.direction < 0),
      describe: k => SAY[k],
    });
    return {
      id: "how-prs-land",
      group: "evidence",
      notes:
        `What: Measured on gh-aw (GitHub API, snapshot ${SNAPSHOT}): ${fmt(TOTAL)} PRs ${WINDOW}, each group scaled to 100 tiles. Median time to merge ${median(CHARTS[0], "all")} (${CHARTS[0].p90}); median size ${median(CHARTS[1], "all")} added + removed (${CHARTS[1].p90}). The ${fmt(WF_N)} PRs opened by agentic workflows: median ${median(CHARTS[0], "wf")} and ${median(CHARTS[1], "wf")}. Copilot PRs from workflow-written issues 58 min / 102 lines, from human-written issues 2.2 h / 257 lines.\nWhy: A factory has to ship: small, scoped agent work reaches main about as fast as everything else, at under a third of the size. Correlation, not causation; issues drafted in the Copilot app or CLI count as human-written; size includes lock files; merged PRs only. The workflow split uses the gh-aw history slide's unpublished rules; counting by body marker alone finds 1,995 (50 min, 39 lines), and the conclusion holds.\nWhen: Right after the evidence opener; show all PRs, raise the purple time pile (same hour), then the purple size pile leaning left (under a third), then hand to a week of daily runs.`,
      reading: {
        blocks: [
          { type: "text", text: "Source: GitHub API, gh-aw. Time to merge is merged minus opened; size is lines added plus removed, lock files included. On stage each group is scaled to 100 tiles (1 tile = 1% of its pull requests)." },
          ...report.reading.blocks,
          ...CHARTS.map(c => ({
            type: "table",
            caption: `${c.label}, pull requests per bin: workflow PRs and all origins`,
            columns: ["Bin", "Workflow PRs", "All PRs"],
            rows: c.bins.map((bin, i) => [bin, fmt(c.data[0][i]), fmt(c.totals[i])]),
          })),
          { type: "text", text: `${CHARTS[0].p90} to merge; ${CHARTS[1].p90} lines changed. Other origins: Copilot coding agent from a workflow-written issue 58 min and 102 lines, from a human-written issue 2.2 h and 257 lines, with no linked issue 39 min and 176 lines; other authors 35 min and 187 lines. Workflow PRs are under a third of the median PR's size, merged within the hour. Correlation, not causation: workflows scope their own PRs; issues drafted in the Copilot app or CLI count as human-written. Merged PRs only: closed and still-open PRs are not counted.` },
        ],
      },
      el: root,
      ...st,
    };
  },
});
