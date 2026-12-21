// One sketchable image: on one illustrative month, a one-off's tall pink bar decays day by day while a subscription's
// green tile stack grows one small PR a day and overtakes it, an X of a falling spike and a rising staircase. Beside it,
// the measured count: 144 gh-aw workflows on a daily schedule (snapshot 17 Nov 2026), one dot per subscription.
// The month self-runs on the deck clock; one Next reveals the measured dots. Reduced motion and stills snap to each end state.
// One sketchable image: an illustrative month where every pull request's value decays at the same rate. A one-off,
// one giant agent PR, is a tall orange bar on day one that melts toward zero; a daily subscription adds one small blue
// tile a day while its older tiles thin and fade too, so the stack overtakes around day nine and then holds a steady
// plateau. One Next adds the measured anchor: a ribbon of 144 mini plateau glyphs, the gh-aw workflows on a daily schedule
// (a count of schedules, not merged PRs; snapshot 17 Nov 2026). Reduced motion and stills snap to each end state.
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
      .${P}-ev { position: absolute; left: 1790px; top: 884px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 400 26px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; }
      .${P} .${P}-sub { font-size: 24px; fill: var(--u-ink-2); }
      .${P} .${P}-or { fill: var(--u-orange-ink); } .${P} .${P}-bl { fill: var(--u-blue-ink); } .${P} .${P}-gr { fill: var(--u-green-ink); }
      .${P} .${P}-big { font: 400 92px/1 var(--display); letter-spacing: -0.04em; fill: var(--u-blue-ink); }
      .${P} .${P}-src { font: 400 16px/1.2 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P}-chip { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 1.5; stroke-dasharray: 5 4; }
      .${P} .${P}-halo { stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; paint-order: stroke fill; }
      .${P}-bar { fill: var(--u-orange-lt); stroke: var(--u-orange); stroke-width: 2.5; stroke-dasharray: 7 4; }
      .${P}-tile { fill: var(--u-blue); }
      .${P}-dot { fill: none; stroke: var(--u-blue-ink); stroke-width: 2.6; stroke-linejoin: round; stroke-linecap: round; }
      .${P}-ln { fill: none; stroke-width: 3; stroke-linecap: round; }
      .${P}-ln-or { stroke: var(--u-orange-ink); stroke-dasharray: 8 6; } .${P}-ln-bl { stroke: var(--u-blue-ink); }
      .${P}-base { stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-rule { stroke: var(--u-rule); stroke-width: 2; }
      .${P}-ph { stroke: var(--u-ink); stroke-width: 3; }
      .${P}-x { stroke: var(--u-ink-2); stroke-width: 2; stroke-dasharray: 6 5; }
      .${P}-plat { stroke: var(--u-blue-ink); stroke-width: 2; stroke-dasharray: 3 6; fill: none; }
      .${P}-t { opacity: 0; transform: scale(.3); transform-box: fill-box; transform-origin: center bottom;
        transition: opacity .3s, transform .3s; }
      .${P}-t.on { opacity: var(--o, 1); transform: none; }
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rv = (t, ...kids) => s("g", { class: `${P}-rv`, "data-at": t }, ...kids);
    const rd = (...kids) => s("g", { class: `${P}-rv ${P}-rd` }, ...kids);

    // per day: an orange bar (one-off value left) beside a blue stack (every small PR so far, each thinned by its age)
    const GX0 = 150, CW = 42, GX1 = GX0 + DAYS * CW, YB = 790, U = 24;
    const colX = d => GX0 + (d - 1) * CW;
    const yOf = v => YB - v * U;
    const bars = Array.from({ length: DAYS }, (_, i) => {
      const d = i + 1, hh = Math.max(3, val(d) * U - 2);
      return s("rect", { x: colX(d) + 2, y: YB - hh, width: 16, height: hh, rx: 2, class: `${P}-bar ${P}-t`,
        "data-d": d, "data-cr-chart-mark": "" });
    });
    // day d holds d tiles: oldest at the bottom (thin, pale), today's on top (full height); gaps scale with the tile
    const tiles = [];
    for (let d = 1; d <= DAYS; d++) {
      let y = YB;
      for (let age = d - 1; age >= 0; age--) {
        const f = keep(age), hh = f * U;
        y -= hh;
        tiles.push(s("rect", { x: colX(d) + 20, y: y + f * 1.5, width: 18, height: Math.max(0.6, hh - f * 3), rx: 1.5,
          class: `${P}-tile ${P}-t`, style: `--o:${(0.3 + 0.7 * f).toFixed(2)}`, "data-d": d, "data-cr-chart-mark": "" }));
      }
    }
    const steady = 1 / (1 - keep(1));
    const month = s("g", { "data-cr-chart": "" },
      s("rect", { x: 64, y: 290, width: 172, height: 34, rx: 6, class: `${P}-chip` }),
      tx(150, 314, `${P}-m`, "Illustrative", "middle"),
      tx(256, 314, `${P}-m`, "one month · every PR loses ~13% of its value a day · giant PR = 16 small PRs · one blue tile = one small PR"),
      s("text", { x: 0, y: 0, class: `${P}-m`, "text-anchor": "middle", transform: `translate(104 ${YB - 190}) rotate(-90)` }, "Value still paying off"),
      s("line", { x1: GX0 - 6, y1: YB, x2: GX1 + 4, y2: YB, class: `${P}-base` }),
      tx(GX0, YB + 34, `${P}-m`, "Day 1"), tx(GX1, YB + 34, `${P}-m`, "Day 30", "end"),
      bars, tiles,
      Array.from({ length: DAYS - 1 }, (_, i) => i + 2).map(d => rv(at(d),
        s("line", { x1: colX(d - 1) + 10, y1: yOf(val(d - 1)), x2: colX(d) + 10, y2: yOf(val(d)), class: `${P}-ln ${P}-ln-or` }),
        s("line", { x1: colX(d - 1) + 29, y1: yOf(sub(d - 1)), x2: colX(d) + 29, y2: yOf(sub(d)), class: `${P}-ln ${P}-ln-bl` }))),
      rv(at(1) + 150,
        tx(colX(1) + 46, yOf(PEAK) + 22, `${P}-lab ${P}-or ${P}-halo`, "One giant agent PR"),
        tx(colX(1) + 46, yOf(PEAK) + 54, `${P}-sub ${P}-halo`, "lands once, then docs drift, tests rot, deps age")),
      rv(at(4),
        tx(colX(CROSS) + 30, yOf(PEAK) + 150, `${P}-sub ${P}-bl ${P}-halo`, "One small PR a day. Old ones fade too.")),
      rv(at(CROSS),
        s("line", { x1: colX(CROSS) + 19, y1: YB, x2: colX(CROSS) + 19, y2: yOf(PEAK) + 90, class: `${P}-x` }),
        tx(colX(CROSS) + 30, yOf(PEAK) + 110, `${P}-lab ${P}-halo`, `Day ${CROSS}: overtaken`)),
      rv(END_AT,
        s("line", { x1: colX(CROSS), y1: yOf(steady), x2: GX1 + 4, y2: yOf(steady), class: `${P}-plat` }),
        tx(GX1 + 20, yOf(steady) + 8, `${P}-lab ${P}-bl`, "Holds steady"),
        tx(GX1 + 20, yOf(steady) + 40, `${P}-sub`, "refilled every day"),
        tx(GX1 + 20, YB - 40, `${P}-lab ${P}-or`, "Melts to zero"),
        tx(GX1 + 20, YB - 8, `${P}-sub`, "nothing refills it")));

    const ph = s("line", { x1: 0, x2: 0, y1: 380, y2: YB, class: `${P}-ph` });

    // measured anchor: one mini plateau glyph per gh-aw workflow on a daily schedule (schedules, not PRs)
    const RX = 930, PITCH = 23, RY = 872, COLS = 36;
    const glyph = "m0 17 q5 -15 10 -15 h9";
    const dots = Array.from({ length: N_DOTS }, (_, i) =>
      s("path", { d: `M${RX + (i % COLS) * PITCH} ${RY + Math.floor(i / COLS) * 23} ${glyph}`,
        class: `${P}-dot ${P}-t`, "data-i": i, "data-cr-chart-mark": "" }));
    const measured = s("g", { "data-cr-chart": "" },
      rd(
        s("line", { x1: 64, y1: 860, x2: 1856, y2: 860, class: `${P}-rule` }),
        tx(240, 966, `${P}-big`, "144"),
        tx(440, 904, `${P}-lab ${P}-gr`, "Measured"),
        tx(440, 936, `${P}-sub`, "gh-aw workflows on a daily schedule"),
        tx(440, 964, `${P}-src`, "snapshot 17 Nov 2026 · github/gh-aw"),
        tx(440, 994, `${P}-src`, "one glyph = one daily schedule, not a merged PR")),
      dots);

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      month, ph, measured);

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
      note: "A gh-aw workflow that says `schedule: daily` runs every day on its own. Count: 144 workflows in github/gh-aw .github/workflows have a daily schedule (snapshot 17 Nov 2026, the count on the No midnight, no stampede slide; a 15 Dec 2026 re-measure found 146; recount with cracktro/refresh/week-of-daily-runs.md). It counts schedules, not merged pull requests. The month chart above it is illustrative, not measured.",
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
    const dayEls = [...bars, ...tiles];

    // m: month clock (Infinity once settled); d: dots clock (-Infinity hidden, Infinity shown)
    let now = 0, mT0 = 0, mDone = true, dT0 = 0, dState = 0;
    const draw = () => {
      const m = mDone ? Infinity : now - mT0;
      const d = dState === 0 ? -Infinity : dState === 2 ? Infinity : now - dT0;
      rvEls.forEach(g => g.classList.toggle("on", m >= +g.dataset.at));
      dayEls.forEach(g => g.classList.toggle("on", m >= at(+g.dataset.d)));
      rdEls.forEach(g => g.classList.toggle("on", d >= 0));
      dots.forEach(g => g.classList.toggle("on", d >= +g.dataset.i * DOT_MS));
      const days = Math.max(0, Math.min(DAYS, (m - DAY0) / DMS + 1));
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
      describe: ["Measured under the month: 144 appears and a ribbon of 144 mini plateau glyphs fills in, one per gh-aw workflow on a daily schedule, each a blue lane like the month above (schedules, not merged PRs; snapshot 17 Nov 2026), with Show evidence."],
    });
    return {
      id: "subscriptions-to-goodness",
      group: "steady",
      notes:
        "What: One illustrative month (labelled on stage), one rule for every PR: each keeps e^(-age/7) of its value as docs drift, tests rot and deps age. Orange: one giant agent PR lands on day one as a tall bar and melts toward zero. Blue: a scheduled workflow lands one small, reviewable PR a day; older tiles thin and fade too, but the daily refill overtakes the one-off around day nine and holds a steady plateau. Next adds the measured anchor: 144 gh-aw workflows on a daily schedule (github/gh-aw .github/workflows, snapshot 17 Nov 2026; 146 on a 15 Dec re-measure; refresh with cracktro/refresh/week-of-daily-runs.md). That counts schedules, not merged PRs.\nWhy: It answers what to ship once the rails run on a timetable: not one-offs that wear off, but small daily PRs that keep value topped up. Harvest goodness constantly.\nWhen: After Automation is an investment, it's not free. Ask what you ship on the timetable, let the month run by itself (about nine seconds: spike, melt, rising stack, crossover, plateau), press Next for the measured 144: one mini plateau glyph per daily schedule, then advance to Developers get 17% creative time.",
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
