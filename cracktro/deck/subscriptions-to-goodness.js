// An illustrative month where every pull request's value decays at the same rate. One giant agent PR is a single orange
// block that melts toward zero; a daily subscription adds one small blue tile a day while its older tiles thin and fade,
// so the stack overtakes on day nine and then holds. One Next shrinks and dims the month and leads with the measured
// count: 144 gh-aw workflows on a daily schedule (schedules, not merged PRs; snapshot 17 Nov 2026), one glyph each.
window.CracktroDeck.slide({
  id: "subscriptions-to-goodness",
  scope: true,
  build: ({ h, s, eyebrow, frame }) => {
    const P = "s-stg";
    const DAYS = 30, DAY0 = 200, DMS = 280;
    const at = d => DAY0 + (d - 1) * DMS;
    const END_AT = at(DAYS) + 300, END = END_AT + 500; // the month plays by itself; Next reveals the measured anchor
    const DOT_MS = 6, N_DOTS = 144, DOTS_END = N_DOTS * DOT_MS + 400;
    // illustrative model: the giant PR is worth 16 small PRs on day one; every PR, big or small, keeps e^(-age/7) of its value
    const PEAK = 16, TAU = 7;
    const keep = age => Math.exp(-age / TAU);
    const val = d => PEAK * keep(d - 1);
    const sub = d => Array.from({ length: d }, (_, a) => keep(a)).reduce((x, y) => x + y, 0);
    const CROSS = Array.from({ length: DAYS }, (_, i) => i + 1).find(d => sub(d) > val(d));
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 212px; margin: 0; font-size: 34px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-ev { position: absolute; left: 1790px; top: 908px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 20px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 400 38px/1 var(--sans); letter-spacing: -.01em; }
      .${P} .${P}-sub { font-size: 40px; fill: var(--u-ink-2); }
      .${P} .${P}-or { fill: var(--u-orange-ink); } .${P} .${P}-bl { fill: var(--u-blue-ink); } .${P} .${P}-gr { fill: var(--u-green-ink); }
      .${P} .${P}-big { font: 400 280px/1 var(--display); letter-spacing: -0.04em; fill: var(--u-blue-ink); }
      .${P} .${P}-src { font: 400 24px/1.2 var(--sans); fill: var(--u-ink-3); }
      .${P}-chip { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 1.5; stroke-dasharray: 5 4; }
      .${P} .${P}-halo { stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; paint-order: stroke fill; }
      .${P}-block { fill: color-mix(in srgb, var(--u-orange) 38%, var(--u-canvas)); }
      .${P}-melt { fill: var(--u-orange); }
      .${P}-edge { fill: none; stroke: var(--u-orange-ink); stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; }
      .${P}-tile { fill: color-mix(in srgb, var(--u-blue) var(--f), var(--u-canvas)); }
      .${P}-dot { fill: none; stroke: var(--u-blue-ink); stroke-width: 2.6; stroke-linejoin: round; stroke-linecap: round; }
      .${P}-base { stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-ph { stroke: var(--u-ink); stroke-width: 3; }
      .${P}-x { stroke: var(--u-ink-2); stroke-width: 2; stroke-dasharray: 6 5; }
      .${P}-t { opacity: 0; transform: scale(.3); transform-box: fill-box; transform-origin: center bottom;
        transition: opacity .3s, transform .3s; }
      .${P}-t.on { opacity: 1; transform: none; }
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-month { transform-origin: 64px 380px; transition: transform .7s cubic-bezier(.6,0,.3,1), opacity .7s; }
      .${P}-key { transition: opacity .3s; }
      .${P}-count .${P}-month { transform: translateY(40px) scale(.6); opacity: .3; }
      .${P}-count .${P}-key { opacity: 0; }
      .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rv = (t, ...kids) => s("g", { class: `${P}-rv`, "data-at": t }, ...kids);
    const rd = (...kids) => s("g", { class: `${P}-rv ${P}-rd` }, ...kids);

    // one orange block (the giant PR's value left, continuous) behind one blue stack per day (every small PR so far, thinned by age)
    const GX0 = 150, CW = 42, GX1 = GX0 + DAYS * CW, YB = 790, U = 24;
    const colX = d => GX0 + (d - 1) * CW;
    const yOf = v => YB - v * U;
    // height at the middle of day d's column is exactly val(d)
    const left = x => PEAK * U * keep(Math.max(0, (x - GX0) / CW - .5));
    // the drips run inside the block, so its top edge stays the true value
    const drip = x => left(x) * (.07 + (.2 + .14 * Math.sin(x * .021 + 1)) * Math.pow(.5 + .5 * Math.cos((x - GX0 - 34) * Math.PI / 27), 3));
    const block = s("path", { class: `${P}-block`, "data-cr-chart-mark": "" });
    const melt = s("path", { class: `${P}-melt` });
    const edge = s("path", { class: `${P}-edge` });
    const drawBlock = days => {
      const x1 = GX0 + days * CW, xs = [];
      for (let x = GX0; x < x1; x += 3) xs.push(x);
      xs.push(x1);
      const line = (f, pts) => pts.map(x => `${x.toFixed(1)} ${(YB - f(x)).toFixed(1)}`).join("L");
      const top = `M${line(left, xs)}`;
      edge.setAttribute("d", days > 0 ? top : "");
      block.setAttribute("d", days > 0 ? `${top}V${YB}H${GX0}Z` : "");
      melt.setAttribute("d", days > 0 ? `${top}L${line(x => left(x) - drip(x), [...xs].reverse())}Z` : "");
    };
    // day d holds d tiles: oldest at the bottom (thin, pale), today's on top (full height); gaps scale with the tile
    const tiles = [];
    for (let d = 1; d <= DAYS; d++) {
      let y = YB;
      for (let age = d - 1; age >= 0; age--) {
        const f = keep(age), hh = f * U;
        y -= hh;
        tiles.push(s("rect", { x: colX(d) + 4, y: y + f * 1.5, width: 34, height: Math.max(0.6, hh - f * 3), rx: 1.5,
          class: `${P}-tile ${P}-t`, style: `--f:${Math.round(30 + 70 * f)}%`, "data-d": d, "data-cr-chart-mark": "" }));
      }
    }
    const steady = 1 / (1 - keep(1));
    const mid = colX(CROSS) + CW / 2;
    const key = (...kids) => s("g", { class: `${P}-key` }, ...kids);
    const assume = s("g", {},
      s("rect", { x: 64, y: 292, width: 196, height: 42, rx: 6, class: `${P}-chip` }),
      tx(162, 320, `${P}-m`, "Illustrative", "middle"),
      tx(282, 306, `${P}-m`, "one month \u00b7 every PR loses ~13% of its value a day"),
      tx(282, 336, `${P}-m`, "giant PR = 16 small PRs \u00b7 one blue tile = one small PR"));
    const month = s("g", { "data-cr-chart": "", class: `${P}-month` },
      key(s("text", { x: 0, y: 0, class: `${P}-m`, "text-anchor": "middle", transform: `translate(112 ${YB - 190}) rotate(-90)` }, "Value still paying off")),
      block, melt,
      s("line", { x1: GX0 - 6, y1: YB, x2: GX1 + 4, y2: YB, class: `${P}-base` }),
      key(tx(GX0, YB + 34, `${P}-m`, "Day 1"), tx(GX1, YB + 34, `${P}-m`, "Day 30", "end")),
      tiles, edge,
      key(
        rv(at(1) + 150, tx(GX0 + 78, yOf(PEAK) + 24, `${P}-lab ${P}-or ${P}-halo`, "One giant agent PR")),
        rv(at(CROSS),
          s("line", { x1: mid, y1: yOf(sub(CROSS)) - 8, x2: mid, y2: yOf(PEAK) + 104, class: `${P}-x` }),
          tx(mid + 14, yOf(PEAK) + 128, `${P}-lab ${P}-halo`, `Day ${CROSS}: overtaken`)),
        rv(END_AT,
          tx(GX1 + 20, yOf(steady) + 12, `${P}-lab ${P}-bl`, "Small daily PRs"),
          tx(GX1 + 20, yOf(steady) + 56, `${P}-lab ${P}-bl`, "hold steady"),
          tx(GX1 + 20, YB - 6, `${P}-lab ${P}-or`, "Melts toward zero"))));

    const ph = s("line", { x1: 0, x2: 0, y1: 556, y2: YB, class: `${P}-ph` });

    // measured anchor: one mini plateau glyph per gh-aw workflow on a daily schedule (schedules, not PRs)
    const RX = 1022, PITCH = 23, RY = 792, COLS = 36;
    const glyph = "m0 17 q5 -15 10 -15 h9";
    const dots = Array.from({ length: N_DOTS }, (_, i) =>
      s("path", { d: `M${RX + (i % COLS) * PITCH} ${RY + Math.floor(i / COLS) * 23} ${glyph}`,
        class: `${P}-dot ${P}-t`, "data-i": i, "data-cr-chart-mark": "" }));
    const measured = s("g", { "data-cr-chart": "" },
      rd(
        tx(1440, 610, `${P}-lab ${P}-gr`, "Measured"),
        tx(1006, 610, `${P}-big`, "144"),
        tx(1022, 748, `${P}-sub`, "gh-aw workflows on a daily schedule"),
        tx(1022, 936, `${P}-src`, "One mark = one daily schedule, not a merged PR"),
        tx(1022, 970, `${P}-src`, "github/gh-aw, snapshot 17 Nov 2026")),
      dots);

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      assume, month, ph, measured);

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
      note: "A gh-aw workflow that says `schedule: daily` runs every day on its own. Count: 144 workflows in github/gh-aw .github/workflows have a daily schedule (snapshot 17 Nov 2026, the count on the Fuzzy schedules slide; a 15 Dec 2026 re-measure found 146; recount with cracktro/refresh/week-of-daily-runs.md). It counts schedules, not merged pull requests. The month chart beside it is illustrative, not measured.",
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/schedule-syntax.md?plain=1#L12-L15",
    });
    const evSlot = h("div", { class: `${P}-ev ${P}-rv ${P}-rd` }, evBtn);

    const root = frame(`u-process ${P}`, eyebrow("The Steady Factory"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", { class: "u-em" }, "Daily small PRs "), "overtake one giant PR."),
      h("p", { class: `${P}-lede` }, "Every PR decays the same way. Only a schedule keeps refilling."),
      svg, evSlot);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv:not(.${P}-rd)`)];
    const rdEls = [...root.querySelectorAll(`.${P}-rd`)];
    const dayEls = tiles;

    // m: month clock (Infinity once settled); d: dots clock (-Infinity hidden, Infinity shown)
    let now = 0, mT0 = 0, mDone = true, dT0 = 0, dState = 0;
    const draw = () => {
      const m = mDone ? Infinity : now - mT0;
      const d = dState === 0 ? -Infinity : dState === 2 ? Infinity : now - dT0;
      rvEls.forEach(g => g.classList.toggle("on", m >= +g.dataset.at));
      dayEls.forEach(g => g.classList.toggle("on", m >= at(+g.dataset.d)));
      slideEl.classList.toggle(`${P}-count`, dState > 0);
      rdEls.forEach(g => g.classList.toggle("on", d >= 0));
      dots.forEach(g => g.classList.toggle("on", d >= +g.dataset.i * DOT_MS));
      const days = Math.max(0, Math.min(DAYS, (m - DAY0) / DMS + 1));
      drawBlock(days);
      const live = m >= DAY0 && m < END_AT;
      ph.setAttribute("opacity", live ? "1" : "0");
      ph.setAttribute("transform", `translate(${(GX0 + days * CW).toFixed(1)} 0)`);
    };
    const snap = () => {
      slideEl.classList.add(`${P}-inst`);
      draw();
      void slideEl.offsetWidth;
      slideEl.classList.remove(`${P}-inst`);
    };
    const reduced = () => window.CracktroDeck.reducedMotion();
    const st = window.CracktroDeck.stepper(1, {
      el: slideEl,
      onStep(step, total, meta) {
        if (step === 0) {
          dState = 0;
          if (meta.instant && !mDone && meta.direction < 0) mDone = true;
          return snap();
        }
        // Next during the month lands the month first, then counts the fleet
        const wasPlaying = !mDone;
        mDone = true;
        if (meta.instant || reduced()) { dState = 2; return snap(); }
        if (wasPlaying) snap();
        dState = 1; dT0 = now = window.CracktroDeck.now();
        draw();
      },
      describe: ["The month shrinks and dims. A large measured 144 takes the stage, gh-aw workflows on a daily schedule, over 144 small plateau marks, one per daily schedule (schedules, not merged PRs; snapshot 17 Nov 2026), with Show evidence."],
    });
    return {
      id: "subscriptions-to-goodness",
      group: "steady",
      notes:
        "What: One illustrative month (labelled on stage), one rule for every PR: each keeps e^(-age/7) of its value as docs drift, tests rot and deps age. Orange: one giant agent PR lands on day one as one tall block and melts toward zero, because nothing refills it. Blue: a scheduled workflow lands one small, reviewable PR a day; older tiles thin and fade too, but the daily refill overtakes the one-off around day nine and holds a steady plateau. Next dims the month and leads with the measured anchor: 144 gh-aw workflows on a daily schedule (github/gh-aw .github/workflows, snapshot 17 Nov 2026; 146 on a 15 Dec re-measure; refresh with cracktro/refresh/week-of-daily-runs.md). That counts schedules, not merged PRs.\nWhy: It answers what to ship once the rails run on a timetable: not one-offs that wear off, but small daily PRs that keep value topped up. Harvest goodness constantly.\nWhen: After Automation is an investment, it's not free. Ask what you ship on the timetable, let the month run by itself (about nine seconds: spike, melt, rising stack, crossover, plateau), press Next for the measured 144, one small mark per daily schedule, then advance to Developers get 17% creative time.",
      el: root,
      enter(dir) {
        now = window.CracktroDeck.now();
        const back = dir < 0;
        if (back || reduced()) { mDone = true; st.enter(dir); if (reduced()) { dState = back ? 2 : 0; snap(); } return; }
        mT0 = now; mDone = false;
        st.enter(dir);
      },
      onNext: () => st.onNext(),
      onPrev: () => st.onPrev(),
      steps: () => st.steps(),
      describe: st.describe,
      tick(t) {
        now = t;
        if (!mDone && now - mT0 >= END) { mDone = true; snap(); } else if (!mDone) draw();
        if (dState === 1) { if (now - dT0 >= DOTS_END) { dState = 2; snap(); } else draw(); }
      },
      remaining() { return mDone ? 0 : Math.max(0, END - (now - mT0)); },
      still() { mDone = true; st.still(); dState = 2; snap(); },
    };
  },
});
