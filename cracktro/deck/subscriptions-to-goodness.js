window.CracktroDeck.slide({
  id: "subscriptions-to-goodness",
  scope: true,
  build: ({ h, s, eyebrow, frame }) => {
    const P = "s-stg";
    // one self-running clock (ms): a 30-day month plays day by day, then the Peak and the close land
    const DAYS = 30, DAY0 = 500, DMS = 300;
    const at = d => DAY0 + (d - 1) * DMS; // when day d (1..30) lands
    const T_MONTH = at(DAYS), END_AT = T_MONTH + 300, PEAK_AT = END_AT + 500, CLOSE_AT = PEAK_AT + 1000, END = CLOSE_AT + 800;
    const TAU = 6; // one-off value half-life feel, in days (illustrative)
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 212px; margin: 0; font-size: 40px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 836px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 400 26px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; }
      .${P} .${P}-sub { font-size: 24px; fill: var(--u-ink-2); }
      .${P} .${P}-it { font-size: 26px; fill: var(--u-ink); }
      .${P} .${P}-dec { font-size: 22px; fill: var(--u-pink-ink); }
      .${P} .${P}-pk { fill: var(--u-pink-ink); } .${P} .${P}-gr { fill: var(--u-green-ink); }
      .${P} .${P}-peak { font: 400 46px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-pe { fill: var(--u-green-ink); }
      .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-q { font: 400 48px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-q .${P}-qe { fill: var(--u-green-ink); }
      .${P}-cell { fill: none; stroke: var(--u-rule); stroke-width: 1.5; }
      .${P}-tile { fill: var(--u-green); }
      .${P}-tk { fill: none; stroke: var(--u-canvas); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-bar { fill: var(--u-pink-lt); stroke: var(--u-pink); stroke-width: 2.5; }
      .${P}-base { stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-rule { stroke: var(--u-rule); stroke-width: 2; }
      .${P}-ph { stroke: var(--u-ink); stroke-width: 3; }
      .${P}-br { stroke: var(--u-green); stroke-width: 3; fill: none; }
      .${P}-icg { fill: var(--u-green-ink); }
      .${P}-t { opacity: 0; transform: scale(.4); transform-box: fill-box; transform-origin: center;
        transition: opacity .25s, transform .25s; }
      .${P}-t.on { opacity: 1; transform: none; }
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-l2 { opacity: 0; transition: opacity .4s; }
      .${P}-l2.on { opacity: 1; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const aw = window.CracktroDeck.aw;
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const rv = (t, ...kids) => s("g", { class: `${P}-rv`, "data-at": t }, ...kids);

    // an illustrative month: 30 day columns; one-off lane on top, five subscription rows below
    const GX0 = 470, CW = 37, GX1 = GX0 + DAYS * CW;
    const cx = d => GX0 + (d - 0.5) * CW;
    const YB = 470, HMAX = 118; // one-off lane baseline and spike height
    const val = d => HMAX * Math.exp(-(d - 1) / TAU);
    const SUBS = [["file", "Docs freshness"], ["check", "Test coverage"], ["package", "Dependency hygiene"],
      ["xCircle", "Dead-code cleanup"], ["issue", "Issue triage"]];
    const RY0 = 572, RH = 48, TS = 29;

    const header = s("g", {},
      tx(GX0, 318, `${P}-m`, "Day 1"), tx(GX1, 318, `${P}-m`, "Day 30", "end"),
      tx((GX0 + GX1) / 2, 318, `${P}-m`, "One month", "middle"));

    // one-off lane: a single giant spike on day 1, then the value it still pays off each day decays
    const bars = Array.from({ length: DAYS }, (_, i) => {
      const d = i + 1, hh = Math.max(3, val(d));
      return s("rect", { x: GX0 + i * CW + 5, y: YB - hh, width: CW - 10, height: hh, rx: 3, class: `${P}-bar ${P}-t`, "data-d": d });
    });
    const oneoff = s("g", {},
      tx(64, 392, `${P}-lab ${P}-pk`, "One-off"),
      tx(64, 426, `${P}-sub`, "One giant agent PR"),
      tx(64, 456, `${P}-m`, "Bar: value still paying off"),
      s("line", { x1: GX0, y1: YB, x2: GX1, y2: YB, class: `${P}-base` }),
      bars,
      rv(at(1) + 150, tx(GX0 + CW + 12, YB - HMAX + 22, `${P}-sub`, "Big burst, done once")),
      [[9, "Docs drift"], [17, "Tests rot"], [25, "Deps age"]].map(([d, t]) =>
        rv(at(d), tx(cx(d), YB - val(d) - 14, `${P}-dec`, t, "middle"))),
      rv(END_AT, tx(GX1 + 26, 412, `${P}-lab ${P}-pk`, "Done once."), tx(GX1 + 26, 444, `${P}-sub`, "Then it decays.")));

    // subscriptions: every scheduled workflow drops one small, reviewable improvement a day, and they stay
    const tiles = [];
    const rows = SUBS.map(([ic, name], r) => {
      const cy = RY0 + r * RH + RH / 2;
      const cells = Array.from({ length: DAYS }, (_, i) => {
        const x = cx(i + 1) - TS / 2, y = cy - TS / 2;
        const tile = s("g", { class: `${P}-t`, "data-d": i + 1 },
          s("rect", { x, y, width: TS, height: TS, rx: 5, class: `${P}-tile` }),
          s("path", { d: `M${x + 8} ${y + 15} l5 5 l9 -10`, class: `${P}-tk` }));
        tiles.push(tile);
        return s("g", {}, s("rect", { x, y, width: TS, height: TS, rx: 5, class: `${P}-cell` }), tile);
      });
      return s("g", {}, icon(ic, 80, cy, 26, `${P}-icg`), tx(108, cy + 9, `${P}-it`, name), cells);
    });
    const subs = s("g", {},
      s("line", { x1: 64, y1: 506, x2: GX1, y2: 506, class: `${P}-rule` }),
      tx(64, 552, `${P}-lab ${P}-gr`, "Subscriptions"),
      tx(320, 552, `${P}-sub`, "scheduled agentic workflows, one small PR a day each"),
      rows,
      rv(END_AT,
        s("path", { d: `M${GX1 + 12} ${RY0 + 6} h14 V${RY0 + 5 * RH - 6} h-14`, class: `${P}-br` }),
        tx(GX1 + 44, RY0 + 2.5 * RH - 8, `${P}-lab ${P}-gr`, "Every day."),
        tx(GX1 + 44, RY0 + 2.5 * RH + 26, `${P}-sub`, "Small, reviewable,"),
        tx(GX1 + 44, RY0 + 2.5 * RH + 56, `${P}-sub`, "and it all stays.")));

    const ph = s("line", { x1: 0, x2: 0, y1: 330, y2: RY0 + 5 * RH + 6, class: `${P}-ph` });
    const peak = rv(PEAK_AT,
      s("text", { x: 64, y: 880, class: `${P}-peak` }, "gh-aw already runs ", s("tspan", { class: `${P}-pe` }, "144 daily workflows."),
        " Each one is a subscription."),
      tx(64, 920, `${P}-src`, "Measured · gh-aw .github/workflows with a daily schedule · snapshot 17 Nov 2026"));
    const close = rv(CLOSE_AT,
      s("text", { x: 64, y: 1000, class: `${P}-q` }, "Harvest goodness constantly. ",
        s("tspan", { class: `${P}-qe` }, "Every small win stays.")));
    const tag = tx(1856, 66, `${P}-m`, "Illustrative month · one tile = one small PR", "end");

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      header, oneoff, subs, ph, peak, close, tag);

    const evBtn = window.CracktroDeck.evidence({
      kind: "markdown",
      title: "A daily schedule is a subscription",
      file: "docs/src/content/docs/reference/schedule-syntax.md",
      lines: [
        "Schedule expressions convert to cron format. There are two types:",
        "",
        "- **Fuzzy schedules** (recommended) scatter execution times across workflows to prevent load spikes. Each workflow's time is derived from the repository (`owner/repo`) and the workflow file path, and does not change across recompiles. The same file in a different repository or fork can get a different time. Use `--schedule-seed` to override the repository used for scattering.",
        "- **Fixed schedules** run at specific times. Many workflows that share a fixed time create server load.",
      ],
      first: 12,
      mark: [14],
      note: "A gh-aw workflow that says `schedule: daily` runs every day on its own. On gh-aw, 144 workflows in .github/workflows have a daily schedule (snapshot 17 Nov 2026; recount with cracktro/refresh/week-of-daily-runs.md, as on the No midnight, no stampede slide).",
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/schedule-syntax.md?plain=1#L12-L15",
    });
    const evSlot = h("div", { class: `${P}-ev ${P}-rv`, "data-at": PEAK_AT }, evBtn);

    const root = frame(`u-process ${P}`, eyebrow("The Steady Factory"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Don't buy one-offs. ", h("span", { class: "u-em" }, "Subscribe to goodness.")),
      h("p", { class: `${P}-lede` }, "A one-off spikes once, then decays. ", h("span", { class: `${P}-l2` }, "A subscription delivers every day.")),
      svg, evSlot);
    const slideEl = root.firstChild;
    const lede2 = root.querySelector(`.${P}-l2`);
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];
    const dayEls = [...bars, ...tiles];
    const L2_AT = at(8);

    let now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => g.classList.toggle("on", el >= +g.dataset.at));
      dayEls.forEach(g => g.classList.toggle("on", el >= at(+g.dataset.d)));
      lede2.classList.toggle("on", el >= L2_AT);
      // the playhead walks the month, then leaves
      const days = Math.max(0, Math.min(DAYS, (el - DAY0) / DMS + 1));
      const live = el >= DAY0 && el < END_AT;
      ph.setAttribute("opacity", live ? "1" : "0");
      ph.setAttribute("transform", `translate(${(GX0 + days * CW).toFixed(1)} 0)`);
    };
    const finish = () => {
      settled = true;
      slideEl.classList.add(`${P}-inst`);
      draw();
      void slideEl.offsetWidth;
      slideEl.classList.remove(`${P}-inst`);
    };
    return {
      id: "subscriptions-to-goodness",
      group: "steady",
      notes:
        "What: An illustrative month, day by day. Top lane, a one-off: one giant agent PR lands on day one as a big spike, then the value it still pays off decays as docs drift, tests rot and deps age. Below, five subscriptions (docs freshness, test coverage, dependency hygiene, dead-code cleanup, issue triage), each a scheduled agentic workflow that drops one small, reviewable PR every day; the tiles stay. Measured: gh-aw already runs 144 daily workflows (snapshot 17 Nov 2026, the count from No midnight, no stampede; refresh with cracktro/refresh/week-of-daily-runs.md).\nWhy: It answers what to ship once the rails run on a timetable: not one-offs that decay, but subscriptions that deliver goodness every day. Harvest goodness constantly.\nWhen: After Automation is a freight train, not a race car. Ask what you ship on the timetable, let the month run by itself (about twelve seconds: spike, decay, daily tiles, Peak, close), then advance to Slop happens. Embrace Daily Improvers, the measured worked example.",
      el: root,
      enter() {
        if (window.CracktroDeck.reducedMotion()) return finish();
        t0 = now = window.CracktroDeck.now();
        settled = false;
        slideEl.classList.add(`${P}-inst`);
        draw();
        void slideEl.offsetWidth;
        slideEl.classList.remove(`${P}-inst`);
      },
      tick(t) {
        now = t;
        if (settled) return;
        if (now - t0 >= END) finish(); else draw();
      },
      remaining() { return settled ? 0 : Math.max(0, END - (now - t0)); },
      still() { finish(); },
    };
  },
});
