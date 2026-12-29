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
    const [TIME, SIZE] = CHARTS;
    // share of a group in bins i to j, for the spread quoted in the evidence note
    const share = (counts, i, j) => `${Math.round(counts.slice(i, j).reduce((a, b) => a + b, 0) * 100 / counts.reduce((a, b) => a + b, 0))}%`;
    const pair = (c, i, j) => `${share(c.data[0], i, j)} of workflow PRs and ${share(c.totals, i, j)} of all PRs`;
    const SPREAD = `Behind the medians: ${pair(TIME, 0, 3)} merged within an hour, ${pair(TIME, 0, 4)} within 6 hours; ${pair(SIZE, 0, 2)} changed fewer than 50 lines. The slide's reading table lists every bin.`;

    // One changed line is one stripe PITCH px tall in both slips, so their heights compare directly.
    const PITCH = 4.1, W = 220, GROUND = 884, SMALL_X = 700, TALL_X = 1140;
    const CLOCK = { x: 330, y: 494, r: 150 }, PIVOT = { x: 420, y: 748 };
    const deg = min => min * 6; // one lap of the dial is 60 minutes
    const CSS = `
      .${P} .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1780px; font-size: 76px; line-height: 1.12; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 922px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-who { font-size: 38px; }
      .${P} .${P}-n { font: 400 100px/1 var(--display); letter-spacing: -.03em; }
      .${P} .${P}-min { font-size: 42px; }
      .${P} .${P}-w { fill: var(--u-purple-ink); }
      .${P} .${P}-fit { font-size: 38px; fill: var(--u-purple-ink); }
      .${P} .${P}-src { font-size: 26px; fill: var(--u-ink-2); }
      .${P} .${P}-sign { font-size: 40px; fill: var(--u-canvas); }
      .${P}-ink { fill: var(--u-ink); }
      .${P}-line { stroke: var(--u-ink); stroke-width: 5; }
      .${P}-dial { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 14; }
      .${P}-tick { stroke: var(--u-ink); stroke-width: 6; }
      .${P}-paper { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
      .${P}-sa { fill: var(--u-ink-3); }
      .${P}-sw { fill: var(--u-purple); }
      .${P}-copy { fill: var(--u-purple); fill-opacity: .2; stroke: var(--u-purple); stroke-width: 6; }
      .${P}-slip { transform: translateX(-1500px); transition: transform 1.5s cubic-bezier(.3,.1,.2,1); }
      .${P}-hand { stroke-width: 11; stroke-linecap: round; transform-origin: ${CLOCK.x}px ${CLOCK.y}px; opacity: 0;
        transition: transform 1.5s cubic-bezier(.3,.1,.2,1), opacity .2s; }
      .${P}-ha { stroke: var(--u-ink-3); } .${P}-hw { stroke: var(--u-purple); }
      .${P}-st { opacity: 0; transition: opacity .4s ease 1.1s; }
      .${P}-fly { opacity: 0; transform: var(--from); transition: transform .8s cubic-bezier(.4,0,.2,1) var(--d), opacity .2s var(--d); }
      .${P}-slip.${P}-on, .${P}-fly.${P}-on { transform: none; opacity: 1; }
      .${P}-hand.${P}-on { transform: rotate(var(--to)); opacity: 1; }
      .${P}-st.${P}-on { opacity: 1; }
      .${P}-boom { transform-origin: ${PIVOT.x}px ${PIVOT.y}px; transform: rotate(-62deg); }
      .${P}-lift .${P}-boom { animation: ${P}-lift 1.1s cubic-bezier(.3,.1,.2,1); }
      @keyframes ${P}-lift { from { transform: rotate(0deg); } }
      .${P}-inst .${P}-slip, .${P}-inst .${P}-hand, .${P}-inst .${P}-st, .${P}-inst .${P}-fly,
      .still .${P}-slip, .still .${P}-hand, .still .${P}-st, .still .${P}-fly,
      .motion-off .${P}-slip, .motion-off .${P}-hand, .motion-off .${P}-st, .motion-off .${P}-fly { transition: none !important; }
      .still .${P}-boom, .motion-off .${P}-boom { animation: none !important; }
      @media (prefers-reduced-motion: reduce) {
        .${P}-slip, .${P}-hand, .${P}-st, .${P}-fly { transition: none !important; }
        .${P}-boom { animation: none !important; }
      }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    // staged groups: [step, element]; group k is on once the stepper reaches k
    const staged = [];
    const stage = (step, el) => { staged.push([step, el]); return el; };

    const slip = (x, lines, cls) => {
      const top = GROUND - lines * PITCH;
      return s("g", { class: `${P}-slip`, "data-cr-chart-mark": "" },
        s("rect", { x, y: top, width: W, height: lines * PITCH, class: `${P}-paper` }),
        ...Array.from({ length: lines }, (_, i) => s("rect", {
          x: x + 14 + (i * 7 % 4) * 12, y: (top + i * PITCH + .8).toFixed(1), width: 70 + (i * 37 + i * i * 5) % 86, height: 2.6, class: cls,
        })));
    };
    const tall = stage(0, slip(TALL_X, SIZE.all, `${P}-sa`));
    const small = stage(1, slip(SMALL_X, SIZE.wf, `${P}-sw`));
    const copyH = SIZE.wf * PITCH;
    const copies = [0, 1, 2].map(i => stage(2, s("rect", {
      x: TALL_X, y: (GROUND - (i + 1) * copyH).toFixed(1), width: W, height: copyH.toFixed(1), class: `${P}-copy ${P}-fly`, "data-cr-chart-mark": "",
      style: `--from: translate(${SMALL_X - TALL_X}px, ${(i * copyH).toFixed(1)}px); --d: ${i * 260}ms`,
    })));

    const hand = (min, len, cls) => s("line", { x1: CLOCK.x, y1: CLOCK.y, x2: CLOCK.x, y2: CLOCK.y - len, class: `${P}-hand ${cls}`,
      "data-cr-chart-mark": "", style: `--to: ${deg(min)}deg` });
    const gate = s("g", {},
      s("rect", { x: CLOCK.x - 22, y: CLOCK.y + CLOCK.r, width: 44, height: GROUND - CLOCK.y - CLOCK.r, class: `${P}-ink` }),
      s("circle", { cx: CLOCK.x, cy: CLOCK.y, r: CLOCK.r, class: `${P}-dial` }),
      ...Array.from({ length: 12 }, (_, i) => s("line", { x1: CLOCK.x, x2: CLOCK.x, y1: CLOCK.y - CLOCK.r + 12, y2: CLOCK.y - CLOCK.r + (i % 3 ? 26 : 38),
        class: `${P}-tick`, transform: `rotate(${i * 30} ${CLOCK.x} ${CLOCK.y})` })),
      stage(0, hand(TIME.all, 104, `${P}-ha`)), stage(1, hand(TIME.wf, 104, `${P}-hw`)),
      s("circle", { cx: CLOCK.x, cy: CLOCK.y, r: 14, class: `${P}-ink` }),
      s("g", { class: `${P}-boom` },
        s("line", { x1: PIVOT.x, y1: PIVOT.y, x2: PIVOT.x + 330, y2: PIVOT.y, stroke: "var(--u-ink)", "stroke-width": 26 }),
        s("line", { x1: PIVOT.x + 50, y1: PIVOT.y, x2: PIVOT.x + 324, y2: PIVOT.y, stroke: "var(--u-canvas)", "stroke-width": 16, "stroke-dasharray": "42 38" })),
      s("rect", { x: PIVOT.x - 24, y: PIVOT.y - 30, width: 48, height: GROUND - PIVOT.y + 30, rx: 6, class: `${P}-ink` }),
      s("rect", { x: CLOCK.x - 90, y: 664, width: 180, height: 62, rx: 8, class: `${P}-ink` }),
      tx(CLOCK.x, 709, `${P}-sign`, "1 hour", "middle"));

    const label = (x, who, c, cls) => s("g", { class: `${P}-st` },
      tx(x, 490, `${P}-who`, who), tx(x, 616, `${P}-n ${cls}`, median(SIZE, c)), tx(x, 680, `${P}-min`, `merged in ${median(TIME, c)}`));
    const LX = TALL_X + W + 44;
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false", "data-cr-chart": "" },
      s("line", { x1: 210, x2: 1856, y1: GROUND + 2, y2: GROUND + 2, class: `${P}-line` }),
      tall, small, copies, gate,
      stage(1, label(SMALL_X, "Median workflow PR", "wf", `${P}-w`)),
      stage(0, label(LX, "Median of all PRs", "all", "")),
      stage(2, s("g", { class: `${P}-st` }, tx(LX, 790, `${P}-fit`, "Three workflow PRs"), tx(LX, 836, `${P}-fit`, "fit inside one."))),
      tx(210, 944, `${P}-src`, `Measured medians, 1 stripe = 1 changed line · ${fmt(WF_N)} workflow PRs among all ${fmt(TOTAL)} merged gh-aw PRs`),
      tx(210, 984, `${P}-src`, `Opened 12 Aug 2025 – 28 Oct 2026, GitHub API, snapshot ${SNAPSHOT} · Correlation, not causation`));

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
        note: `gh-aw documents this marker for finding workflow-created items. The slide does not count by it: it uses the gh-aw history slide's broader, unpublished classification (2,724). Counting by body marker alone (re-measured 15 Dec 2026) finds 1,995, with medians of 50 min and 39 lines; the conclusion holds. ${SPREAD}`,
        href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/footers.md?plain=1#L61-L68",
      },
    });
    const evSlot = h("div", { class: `${P}-ev` }, report.evidenceButton());

    const root = frame(`u-evidence ${P}`, eyebrow("Evidence · how PRs land"),
      h("h2", { class: `u-h ${P}-h` }, "At the median, workflow PRs are ", h("span", { class: "u-em" }, "under a third the size"), h("br"),
        "and still merge ", h("span", { class: "u-em" }, "within the hour"), "."),
      svg, evSlot);
    const slideEl = root.firstChild || root;

    const SAY = [
      `Measured on gh-aw. A one-hour clock stands on a gate post. The barrier lifts and a tall slip of paper passes through: the median of all ${fmt(TOTAL)} merged pull requests, drawn as ${SIZE.all} stripes, one per changed line. The clock hand stops at ${median(TIME, "all")}.`,
      `A short slip passes the same gate: the median of the ${fmt(WF_N)} workflow pull requests, ${SIZE.wf} stripes at the same scale. A purple hand stops at ${median(TIME, "wf")}, next to the grey one.`,
      `Peak: three purple copies of the short slip stack up on the tall one, with room left over. Three workflow PRs fit inside one. Correlation, not causation: workflows scope their own pull requests. Snapshot ${SNAPSHOT}.`,
    ];
    let until = 0;
    const apply = (k, instant) => {
      const quiet = instant || D.reducedMotion();
      slideEl.classList.toggle(`${P}-inst`, quiet);
      slideEl.classList.remove(`${P}-lift`);
      if (!quiet) {
        // start this step's marks from their off position so the move plays
        staged.forEach(([at, el]) => { if (at === k) el.classList.remove(`${P}-on`); });
        void slideEl.getBoundingClientRect();
        slideEl.classList.toggle(`${P}-lift`, k < 2);
      }
      staged.forEach(([at, el]) => el.classList.toggle(`${P}-on`, k >= at));
      until = D.now() + (quiet ? 0 : 1600);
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
        `What: Measured on gh-aw (GitHub API, snapshot ${SNAPSHOT}): ${fmt(TOTAL)} PRs ${WINDOW}, slips drawn to scale, one stripe per changed line. Median time to merge ${median(CHARTS[0], "all")} (${CHARTS[0].p90}); median size ${median(CHARTS[1], "all")} added + removed (${CHARTS[1].p90}). The ${fmt(WF_N)} PRs opened by agentic workflows: median ${median(CHARTS[0], "wf")} and ${median(CHARTS[1], "wf")}. Copilot PRs from workflow-written issues 58 min / 102 lines, from human-written issues 2.2 h / 257 lines.\nWhy: A factory has to ship: small, scoped agent work reaches main about as fast as everything else, at under a third of the size. Correlation, not causation; issues drafted in the Copilot app or CLI count as human-written; size includes lock files; merged PRs only. The workflow split uses the gh-aw history slide's unpublished rules; counting by body marker alone finds 1,995 (50 min, 39 lines), and the conclusion holds.\nWhen: Right after the evidence opener; send the typical PR through the gate, then the workflow PR through the same gate, then stack three small ones on the tall one and hand to a week of daily runs. ${SPREAD}`,
      reading: {
        blocks: [
          { type: "text", text: "Source: GitHub API, gh-aw. Time to merge is merged minus opened; size is lines added plus removed, lock files included. On stage the two slips show the median sizes at one scale, one stripe per changed line; the tables below give the full spread." },
          ...report.reading.blocks,
          ...CHARTS.map(c => ({
            type: "table",
            caption: `${c.label}, pull requests per bin: workflow PRs and all origins`,
            columns: ["Bin", "Workflow PRs", "All PRs"],
            rows: c.bins.map((bin, i) => [bin, fmt(c.data[0][i]), fmt(c.totals[i])]),
          })),
          { type: "text", text: `${CHARTS[0].p90} to merge; ${CHARTS[1].p90} lines changed. Other origins: Copilot coding agent from a workflow-written issue 58 min and 102 lines, from a human-written issue 2.2 h and 257 lines, with no linked issue 39 min and 176 lines; other authors 35 min and 187 lines. Workflow PRs are under a third of the median PR's size and, at the median, merged within the hour. ${SPREAD} Correlation, not causation: workflows scope their own PRs; issues drafted in the Copilot app or CLI count as human-written. Merged PRs only: closed and still-open PRs are not counted.` },
        ],
      },
      el: root,
      ...st,
      remaining() { return D.reducedMotion() ? 0 : Math.max(0, until - D.now()); },
    };
  },
});
