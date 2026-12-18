window.CracktroDeck.slide({
  id: "how-prs-land",
  scope: true,
  build: ({ h, s, eyebrow, frame }) => {
    const P = "s-hpl";
    const SNAPSHOT = "13 Nov 2026";
    const WINDOW = `opened 12 Aug 2025 – 28 Oct 2026, merged by ${SNAPSHOT}`;
    // Rows: workflow PRs, Copilot ← AW-written issue, Copilot ← human issue, Copilot with no issue, other.
    const CHARTS = [
      {
        label: "Time to merge",
        unit: "min",
        bins: ["<10m", "10–30m", "30m–1h", "1–6h", "6–24h", "1–7d", ">7d"],
        edges: [1, 10, 30, 60, 360, 1440, 10080, 40320], // minutes; the median tick sits inside its bin on a log scale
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
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1500px; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 32px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-k { font: 400 22px/1 var(--mono); letter-spacing: .12em; fill: var(--u-ink); }
      .${P} .${P}-p90 { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-ax { font: 400 18px/1 var(--mono); letter-spacing: .04em; fill: var(--u-ink-3); font-variant-numeric: tabular-nums; }
      .${P} .${P}-ml { font: 400 26px/1 var(--display); letter-spacing: -0.01em; font-variant-numeric: tabular-nums; fill: var(--u-ink-2); }
      .${P} .${P}-mw { fill: var(--u-purple-ink); }
      .${P} .${P}-lg { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-peak { font: 400 50px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-pe { fill: var(--u-purple); }
      .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P}-grid { stroke: var(--u-rule); stroke-width: 1; }
      .${P}-base { stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-all { fill: var(--u-muted); }
      .${P}-wf { fill: var(--u-purple); }
      .${P}-tk { stroke: var(--u-ink-2); stroke-width: 2; stroke-dasharray: 6 5; }
      .${P}-tw { stroke: var(--u-purple); stroke-width: 4; }
      /* the title's purple numbers wait for the workflow step so the accent arrives with its bars */
      .${P} .${P}-h > .u-em { color: color-mix(in srgb, var(--u-ink), var(--u-accent) var(--${P}-accent)); }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const reveals = [];
    const reveal = (step, cue, ...kids) => {
      const el = s("g", {}, ...kids);
      reveals.push({ el, step, cue });
      return el;
    };

    // two panels; bars are counts of PRs per bin, workflow PRs stacked at the foot of each bar
    const PW = 840, PX = [64, 1016], TOP = 456, BASE = 728, YMAX = 6600, TICKS = [0, 2000, 4000, 6000];
    const { linear } = window.CracktroPlot;
    const y = linear([0, YMAX], [BASE, TOP]);
    const BAR_AT = 150, BAR_GAP = 90, BAR_DUR = 600, TICK_AT = 900;
    const panels = CHARTS.map((c, ci) => {
      const x0 = PX[ci] + 64, slot = (PW - 64) / c.bins.length, bw = slot * 0.64;
      const center = i => x0 + slot * (i + 0.5);
      // x of a value: its bin's bar, then log-interpolated across that bar's width
      const xOf = v => {
        const i = c.edges.findIndex((e, j) => v >= e && v < c.edges[j + 1]);
        const bin = linear([Math.log(c.edges[i]), Math.log(c.edges[i + 1])], [center(i) - bw / 2, center(i) + bw / 2]);
        return bin.position(Math.log(v));
      };
      const grid = TICKS.map(y.reference).map(({ value, position }) => s("g", {},
        s("line", { x1: x0 - 8, x2: PX[ci] + PW, y1: position, y2: position, class: `${P}-grid` }),
        tx(x0 - 14, position + 6, `${P}-ax`, value ? `${value / 1000}k` : "0", "end")));
      const binLbl = c.bins.map((b, i) => tx(center(i), BASE + 34, `${P}-ax`, b, "middle"));
      const bars = c.bins.map((_, i) => {
        const x = center(i) - bw / 2;
        return {
          all: s("rect", { x, y: BASE, width: bw, height: 0, class: `${P}-all` }),
          wf: s("rect", { x, y: BASE, width: bw, height: 0, class: `${P}-wf` }),
        };
      });
      // median ticks: the lefter one labels leftwards, the other rightwards, so the two labels never meet
      const xa = xOf(c.all), xw = xOf(c.wf), wfLeft = xw < xa;
      const lbl = (x, left, cls, text) => tx(left ? x - 10 : x + 10, TOP - 14, cls, text, left ? "end" : "start");
      const panelCue = ci === 0 ? null : "panel";
      const g = s("g", {},
        reveal(ci, panelCue,
          tx(PX[ci], 404, `${P}-k`, c.label.toUpperCase()),
          tx(PX[ci] + PW, 404, `${P}-p90`, c.p90, "end"),
          grid, binLbl),
        bars.map(b => s("g", {}, b.all, b.wf)),
        reveal(ci, panelCue, s("line", { x1: PX[ci] + 56, x2: PX[ci] + PW, y1: BASE, y2: BASE, class: `${P}-base` })),
        reveal(ci, "median",
          s("line", { x1: xa, x2: xa, y1: BASE, y2: TOP - 6, class: `${P}-tk` }),
          lbl(xa, !wfLeft, `${P}-ml`, `median ${median(c, "all")}`)),
        reveal(2, `median${ci}`,
          s("line", { x1: xw, x2: xw, y1: BASE, y2: TOP - 6, class: `${P}-tw` }),
          lbl(xw, wfLeft, `${P}-ml ${P}-mw`, `workflow ${median(c, "wf")}`)));
      return { g, bars };
    });

    const legend = reveal(2, "legend",
      s("rect", { x: 64, y: 790, width: 20, height: 20, class: `${P}-wf` }),
      tx(96, 807, `${P}-lg`, `Workflow PRs · ${fmt(WF_N)}`),
      s("rect", { x: 440, y: 790, width: 20, height: 20, class: `${P}-all` }),
      tx(472, 807, `${P}-lg`, `Copilot coding agent and people · ${fmt(TOTAL - WF_N)}`));
    const peak = reveal(3, "peak",
      s("text", { x: 64, y: 878, class: `${P}-peak` },
        "Workflow PRs: ", s("tspan", { class: `${P}-pe` }, "under a third"), " of the median PR's size, merged within the hour."));
    const src = s("g", {},
      tx(64, 926, `${P}-src`, `Measured · ${fmt(TOTAL)} gh-aw PRs ${WINDOW} · GitHub API · snapshot ${SNAPSHOT}`),
      tx(64, 952, `${P}-src`, "Time = merged − opened · size = lines added + removed, lock files included · correlation, not causation: workflows scope their PRs"));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      panels.map(p => p.g), legend, peak, src);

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
        title: "Every workflow PR carries a hidden marker",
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
        note: "Pull requests a gh-aw workflow opens keep a <!-- gh-aw-workflow-id --> comment in their body; the slide counts a merged PR as a workflow PR when its body carries that marker (or the tracker or expiry marker).",
        href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/footers.md?plain=1#L61-L68",
      },
    });
    const evSlot = h("div", { class: `${P}-ev` }, report.evidenceButton());

    const root = frame(`u-evidence ${P}`, eyebrow("Evidence · how PRs land"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Workflow PRs merge in ", h("span", { class: "u-em" }, `${fmt(CHARTS[0].wf)} minutes`), h("br"), "with a median of ",
        h("span", { class: "u-em" }, median(CHARTS[1], "wf")), "."),
      h("p", { class: `${P}-lede` }, `${fmt(TOTAL)} merged gh-aw pull requests: how long each took to land, and how big it was.`),
      svg, evSlot);
    const slideEl = root.firstChild;

    const barCues = count => Object.fromEntries(Array.from({ length: count }, (_, i) =>
      [`bar${i}`, { delay: BAR_AT + i * BAR_GAP, duration: BAR_DUR }]));
    const ease = u => 1 - Math.pow(1 - u, 3);
    const drawBar = (el, count, progress) => {
      const top = y.position(count * ease(progress));
      el.setAttribute("y", top.toFixed(1));
      el.setAttribute("height", (BASE - top).toFixed(1));
    };
    const SAY = [
      `Measured on gh-aw: ${fmt(TOTAL)} pull requests ${WINDOW}. A grey histogram of time to merge grows, bins from under 10 minutes to over 7 days; most land between 10 minutes and 6 hours. A dashed tick marks the median, ${median(CHARTS[0], "all")}; ${CHARTS[0].p90}.`,
      `A second grey histogram, lines changed per pull request, from under 10 to over 5,000; a dashed tick marks the median, ${median(CHARTS[1], "all")}; ${CHARTS[1].p90}.`,
      `The workflow pull requests, ${fmt(WF_N)} of them, light up purple at the foot of each bar; everything else stays grey. Purple ticks mark their medians: ${median(CHARTS[0], "wf")} to merge, close to the overall median, and ${median(CHARTS[1], "wf")}, far below the overall median.`,
      `Peak: Workflow PRs are under a third of the median PR's size, merged within the hour. Correlation, not causation: workflows scope their own pull requests. Snapshot ${SNAPSHOT}.`,
    ];
    const fade = { duration: 400 };
    const scene = window.CracktroScenes.create([
      { ...barCues(CHARTS[0].bins.length), median: { ...fade, delay: TICK_AT } },
      { ...barCues(CHARTS[1].bins.length), panel: fade, median: { ...fade, delay: TICK_AT } },
      {
        ...barCues(Math.max(...CHARTS.map(c => c.bins.length))),
        median0: { ...fade, delay: 700 }, median1: { ...fade, delay: 1000 }, legend: fade, accent: { duration: 500 },
      },
      { peak: fade },
    ], {
      el: slideEl,
      describe: step => SAY[step],
      render(step, progress) {
        const at = (target, cue) => step > target ? 1 : step < target ? 0 : cue ? progress[cue] : 1;
        for (const { el, step: target, cue } of reveals) el.style.opacity = ease(at(target, cue));
        slideEl.style.setProperty(`--${P}-accent`, `${ease(at(2, "accent")) * 100}%`);
        panels.forEach(({ bars }, i) => bars.forEach(({ all, wf }, j) => {
          const c = CHARTS[i], cue = `bar${j}`;
          drawBar(all, c.totals[j], at(i, cue));
          drawBar(wf, c.data[0][j], at(2, cue));
        }));
      },
    });
    return {
      id: "how-prs-land",
      group: "evidence",
      notes:
        `What: Measured on gh-aw (GitHub API, snapshot ${SNAPSHOT}): ${fmt(TOTAL)} PRs ${WINDOW}. Median time to merge ${median(CHARTS[0], "all")} (${CHARTS[0].p90}); median size ${median(CHARTS[1], "all")} added + removed (${CHARTS[1].p90}). The ${fmt(WF_N)} PRs opened by agentic workflows: median ${median(CHARTS[0], "wf")} and ${median(CHARTS[1], "wf")}. Copilot PRs from workflow-written issues 58 min / 102 lines, from human-written issues 2.2 h / 257 lines.\nWhy: A factory has to ship: small, scoped agent work reaches main about as fast as everything else, at under a third of the size. Correlation, not causation; issues drafted in the Copilot app or CLI count as human-written; size includes lock files.\nWhen: First evidence slide, right after the band header; grow time, then size, light the workflow PRs, land the Peak, then hand to a week of daily runs.`,
      reading: {
        blocks: [
          { type: "text", text: "Source: GitHub API, gh-aw. Time to merge is merged minus opened; size is lines added plus removed, lock files included." },
          ...report.reading.blocks,
          ...CHARTS.map(c => ({
            type: "table",
            caption: `${c.label}, pull requests per bin: workflow PRs and all origins`,
            columns: ["Bin", "Workflow PRs", "All PRs"],
            rows: c.bins.map((bin, i) => [bin, fmt(c.data[0][i]), fmt(c.totals[i])]),
          })),
          { type: "text", text: `${CHARTS[0].p90} to merge; ${CHARTS[1].p90} lines changed. Other origins: Copilot coding agent from a workflow-written issue 58 min and 102 lines, from a human-written issue 2.2 h and 257 lines, with no linked issue 39 min and 176 lines; other authors 35 min and 187 lines. Workflow PRs are under a third of the median PR's size, merged within the hour. Correlation, not causation: workflows scope their own PRs; issues drafted in the Copilot app or CLI count as human-written.` },
        ],
      },
      el: root,
      ...scene,
    };
  },
});
