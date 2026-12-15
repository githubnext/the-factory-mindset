window.CracktroDeck.slide({
  id: "how-prs-land",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-hpl";
    const LAST = 4;
    // measured on gh-aw (snapshot 13 Nov 2026): PRs opened 12 Aug 2025 – 28 Oct 2026 and merged by 13 Nov 2026.
    // Rows: workflow PRs, Copilot ← AW-written issue, Copilot ← human issue, Copilot with no issue, other.
    const CHARTS = [
      {
        key: "TIME TO MERGE",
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
        all: 51, wf: 55, allTxt: "51 min", wfTxt: "55 min", p90: "90% within 6.1 h",
      },
      {
        key: "LINES CHANGED PER PR",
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
        all: 120, wf: 34, allTxt: "120 lines", wfTxt: "34 lines", p90: "90% under 1,560",
      },
    ];
    const TOTAL = 18137;
    const fmt = n => n.toLocaleString("en-US");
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
      /* progressive reveal: a group shows from step data-k, after data-at ms */
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      /* the title's purple numbers wait for the workflow step so the accent arrives with its bars */
      .${P} .${P}-h > .u-em { transition: color .5s ease; }
      .${P}:not(.${P}-wf) .${P}-h > .u-em { color: var(--u-ink); }
      .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);

    // two panels; bars are counts of PRs per bin, workflow PRs stacked at the foot of each bar
    const PW = 840, PX = [64, 1016], TOP = 456, BASE = 728, YMAX = 6600, TICKS = [0, 2000, 4000, 6000];
    const yv = v => BASE - ((BASE - TOP) * v) / YMAX;
    const BAR_AT = 150, BAR_GAP = 90, BAR_DUR = 600, TICK_AT = 900;
    const panels = CHARTS.map((c, ci) => {
      const x0 = PX[ci] + 64, slot = (PW - 64) / c.bins.length, bw = slot * 0.64;
      const tot = c.bins.map((_, i) => c.data.reduce((a, row) => a + row[i], 0));
      // x of a value: its bin's bar, then log-interpolated across that bar's width
      const xOf = v => {
        const i = c.edges.findIndex((e, j) => v >= e && v < c.edges[j + 1]);
        const f = Math.log(v / c.edges[i]) / Math.log(c.edges[i + 1] / c.edges[i]);
        return x0 + slot * (i + 0.5) - bw / 2 + bw * f;
      };
      const grid = TICKS.map(v => s("g", {},
        s("line", { x1: x0 - 8, x2: PX[ci] + PW, y1: yv(v), y2: yv(v), class: `${P}-grid` }),
        tx(x0 - 14, yv(v) + 6, `${P}-ax`, v ? `${v / 1000}k` : "0", "end")));
      const binLbl = c.bins.map((b, i) => tx(x0 + slot * (i + 0.5), BASE + 34, `${P}-ax`, b, "middle"));
      const bars = c.bins.map((_, i) => {
        const x = x0 + slot * (i + 0.5) - bw / 2;
        return {
          all: s("rect", { x, y: BASE, width: bw, height: 0, class: `${P}-all` }),
          wf: s("rect", { x, y: BASE, width: bw, height: 0, class: `${P}-wf` }),
          hAll: BASE - yv(tot[i]), hWf: BASE - yv(c.data[0][i]), at: BAR_AT + i * BAR_GAP,
        };
      });
      // median ticks: the lefter one labels leftwards, the other rightwards, so the two labels never meet
      const xa = xOf(c.all), xw = xOf(c.wf), wfLeft = xw < xa;
      const lbl = (x, left, cls, text) => tx(left ? x - 10 : x + 10, TOP - 14, cls, text, left ? "end" : "start");
      const k = ci; // panel i grows on step i
      const g = s("g", {},
        rv(k, 0,
          tx(PX[ci], 404, `${P}-k`, c.key),
          tx(PX[ci] + PW, 404, `${P}-p90`, c.p90, "end"),
          grid, binLbl),
        bars.map(b => s("g", {}, b.all, b.wf)),
        rv(k, 0, s("line", { x1: PX[ci] + 56, x2: PX[ci] + PW, y1: BASE, y2: BASE, class: `${P}-base` })),
        rv(k, TICK_AT,
          s("line", { x1: xa, x2: xa, y1: BASE, y2: TOP - 6, class: `${P}-tk` }),
          lbl(xa, !wfLeft, `${P}-ml`, `median ${c.allTxt}`)),
        rv(2, ci * 300 + 700,
          s("line", { x1: xw, x2: xw, y1: BASE, y2: TOP - 6, class: `${P}-tw` }),
          lbl(xw, wfLeft, `${P}-ml ${P}-mw`, `workflow ${c.wfTxt}`)));
      return { g, bars, k };
    });

    const legend = rv(2, 0,
      s("rect", { x: 64, y: 790, width: 20, height: 20, class: `${P}-wf` }),
      tx(96, 807, `${P}-lg`, `Workflow PRs · ${fmt(WF_N)}`),
      s("rect", { x: 440, y: 790, width: 20, height: 20, class: `${P}-all` }),
      tx(472, 807, `${P}-lg`, `Copilot coding agent and people · ${fmt(TOTAL - WF_N)}`));
    const peak = rv(3, 0,
      s("text", { x: 64, y: 878, class: `${P}-peak` },
        "Workflow PRs: ", s("tspan", { class: `${P}-pe` }, "under a third"), " of the median PR's size, merged within the hour."));
    const src = s("g", {},
      tx(64, 926, `${P}-src`, `Measured · ${fmt(TOTAL)} gh-aw PRs opened 12 Aug 2025 – 28 Oct 2026, merged by 13 Nov 2026 · GitHub API · snapshot 13 Nov 2026`),
      tx(64, 952, `${P}-src`, "Time = merged − opened · size = lines added + removed, lock files included · correlation, not causation: workflows scope their PRs"));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      panels.map(p => p.g), legend, peak, src);

    const evBtn = window.CracktroDeck.evidence({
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
    });
    const evSlot = h("div", { class: `${P}-ev` }, evBtn);

    const root = frame(`u-evidence ${P}`, eyebrow("Evidence · how PRs land"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Workflow PRs merge in ", h("span", { class: "u-em" }, "55 minutes"), h("br"), "with a median of ",
        h("span", { class: "u-em" }, "34 lines"), "."),
      h("p", { class: `${P}-lede` }, `${fmt(TOTAL)} merged gh-aw pull requests: how long each took to land, and how big it was.`),
      svg, evSlot);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const STEP_END = [TICK_AT + 500, TICK_AT + 500, 1500, 500];
    const clamp = u => Math.max(0, Math.min(1, u));
    const ease = u => 1 - Math.pow(1 - u, 3);
    const grow = (k, at, dur, el) => (step > k ? 1 : step < k ? 0 : ease(clamp((el - at) / dur)));
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
      panels.forEach(p => p.bars.forEach(b => {
        const ha = b.hAll * grow(p.k, b.at, BAR_DUR, el), hw = b.hWf * grow(2, b.at, BAR_DUR, el);
        b.all.setAttribute("y", (BASE - ha).toFixed(1));
        b.all.setAttribute("height", ha.toFixed(1));
        b.wf.setAttribute("y", (BASE - hw).toFixed(1));
        b.wf.setAttribute("height", hw.toFixed(1));
      }));
    };
    const show = (k, still, snap) => {
      step = k;
      t0 = now = window.CracktroDeck.now();
      settled = !!still;
      const inst = settled || !!snap;
      slideEl.classList.toggle(`${P}-inst`, inst);
      slideEl.classList.toggle(`${P}-wf`, k >= 2);
      draw();
      if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      `Measured on gh-aw: ${fmt(TOTAL)} pull requests opened between 12 August 2025 and the 28 October 2026 launch, merged by 13 November 2026. A grey histogram of time to merge grows, bins from under 10 minutes to over 7 days; most land between 10 minutes and 6 hours. A dashed tick marks the median, 51 minutes; 90 percent merged within 6.1 hours.`,
      `A second grey histogram, lines changed per pull request, from under 10 to over 5,000; a dashed tick marks the median, 120 lines; 90 percent are under 1,560.`,
      `The workflow pull requests, ${fmt(WF_N)} of them, light up purple at the foot of each bar; everything else stays grey. Purple ticks mark their medians: 55 minutes to merge, close to the overall 51, and 34 lines, far left of the overall 120.`,
      `Peak: Workflow PRs are under a third of the median PR's size, merged within the hour. Correlation, not causation: workflows scope their own pull requests. Snapshot 13 November 2026.`,
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      id: "how-prs-land",
      group: "evidence",
      notes:
        `What: Measured on gh-aw (GitHub API, snapshot 13 Nov 2026): ${fmt(TOTAL)} PRs opened 12 Aug 2025 – GA 28 Oct 2026 and merged by 13 Nov 2026. Median time to merge 51 min (90% within 6.1 h); median size 120 lines added + removed (90% under 1,560). The ${fmt(WF_N)} PRs opened by agentic workflows: median 55 min and 34 lines. Copilot PRs from workflow-written issues 58 min / 102 lines, from human-written issues 2.2 h / 257 lines.\nWhy: A factory has to ship: small, scoped agent work reaches main about as fast as everything else, at under a third of the size. Correlation, not causation; issues drafted in the Copilot app or CLI count as human-written; size includes lock files.\nWhen: First evidence slide, right after the band header; grow time, then size, light the workflow PRs, land the Peak, then hand to a week of daily runs.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
