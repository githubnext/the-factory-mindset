window.CracktroDeck.slide({
  id: "eat-the-toil",
  scope: true,
  build: ({ h, s, eyebrow, frame }) => {
    const P = "s-ett";
    // External study, not a gh-aw measurement: Kumar et al., "Time Warp", ICSE SEIP 2025 (arXiv:2502.15287), a survey of
    // 484 Microsoft developers, June-July 2024. Actual workweek: coding about 11%, architecting and designing about 6%.
    // Ideal workweek: coding about 20%, architecting and designing about 15%. Table IV counts open answers naming the
    // tasks developers want automated. The agent eating three tiles per chore is an illustrative projection.
    const SRC = "https://arxiv.org/abs/2502.15287";
    const ACTUAL = 17, IDEAL = 35; // creative share of the week (coding + design), in percent = tiles

    // one self-running clock (ms): the week fills, 17% lands, the agent eats to 35%, the doubling lands
    const FILL0 = 300, FMS = 18, ACT_AT = FILL0 + 100 * FMS + 300;
    const EAT0 = ACT_AT + 900, EMS = 170, EAT_END = EAT0 + (IDEAL - ACTUAL) * EMS;
    const IDEAL_AT = EAT_END + 300, END = IDEAL_AT + 900;

    // one workweek, one tile per percent: 5 rows x 20 columns, filled column by column as a snake, so a share's
    // width is its size and 35% ends on a clean column edge (7 columns)
    const ROWS = 5, TS = 70, PITCH = 80, GX0 = 64, GY0 = 350;
    const pos = i => {
      const c = Math.floor(i / ROWS), r = i % ROWS, row = c % 2 ? ROWS - 1 - r : r;
      return [GX0 + c * PITCH, GY0 + row * PITCH];
    };
    const GB = GY0 + (ROWS - 1) * PITCH + TS; // grid bottom
    const XI = GX0 + (IDEAL / ROWS) * PITCH - (PITCH - TS) / 2; // ideal-week edge, between columns 7 and 8

    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 100px; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-sub { font-size: 28px; fill: var(--u-ink-2); }
      .${P} .${P}-big { font: 400 112px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
      .${P} .${P}-x2 { font: 400 112px/1 var(--display); letter-spacing: -0.04em; }
      .${P} .${P}-acc { fill: var(--u-accent-ink); }
      .${P} .${P}-pj { font: 400 20px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-accent-ink); }
      .${P}-pjb { fill: var(--u-canvas); stroke: var(--u-accent); stroke-width: 2; stroke-dasharray: 6 5; }
      .${P}-tile { fill: var(--u-rule); }
      .${P}-tile.${P}-c, .${P}-tile.${P}-r { fill: var(--u-accent); }
      .${P}-tile.${P}-r { fill-opacity: .55; }
      .${P}-rk { fill: none; stroke: var(--u-canvas); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round;
        opacity: 0; transition: opacity .2s; }
      .${P}-rk.on { opacity: 1; }
      .${P}-sw { fill: var(--u-rule); } .${P}-sw.${P}-c { fill: var(--u-accent); }
      .${P}-sw.${P}-r { fill: var(--u-accent); fill-opacity: .55; }
      .${P}-t { opacity: 0; transform: scale(.4); transform-box: fill-box; transform-origin: center;
        transition: opacity .25s, transform .25s, fill .25s, fill-opacity .25s; }
      .${P}-t.on { opacity: 1; transform: none; }
      .${P}-edge { stroke: var(--u-accent); stroke-width: 4; stroke-linecap: round; }
      .${P}-arw { fill: none; stroke: var(--u-accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-nx { fill: none; stroke: var(--u-accent); stroke-width: 3; stroke-dasharray: 8 6; }
      .${P}-pill { fill: var(--u-canvas); stroke: var(--u-accent); stroke-width: 2; }
      .${P} .${P}-halo { stroke: var(--u-canvas); stroke-width: 6px; paint-order: stroke; stroke-linejoin: round; }
      .${P}-agent { fill: var(--u-ink); }
      .${P}-eye { fill: var(--u-canvas); }
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-src { position: absolute; left: var(--u-mx); top: 1006px; margin: 0; font: 400 18px/1.4 var(--mono);
        letter-spacing: .06em; color: var(--u-ink-3); white-space: nowrap; }
      .${P}-src a { color: var(--u-ink-3); text-decoration: underline 1px; text-underline-offset: 4px; }
      .${P}-src a:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 3px; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 292px; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rv = (t, ...kids) => s("g", { class: `${P}-rv`, "data-at": t }, ...kids);

    const tiles = Array.from({ length: 100 }, (_, i) => {
      const [x, y] = pos(i);
      return s("rect", { x, y, width: TS, height: TS, rx: 8, "data-cr-chart-mark": "",
        class: `${P}-tile ${P}-t${i < ACTUAL ? ` ${P}-c` : ""}` });
    });
    const tick = (x, y, w) => `M${x + w * .24} ${y + w * .52} l${w * .16} ${w * .16} l${w * .34} ${w * -.36}`;
    const ticks = Array.from({ length: IDEAL - ACTUAL }, (_, k) => {
      const [x, y] = pos(ACTUAL + k);
      return s("path", { d: tick(x, y, TS), class: `${P}-rk` });
    });
    const legend = s("g", {},
      s("rect", { x: GX0, y: 302, width: 24, height: 24, rx: 4, class: `${P}-sw ${P}-c` }),
      tx(GX0 + 36, 322, `${P}-lab`, "Creative work today: coding, design"),
      s("rect", { x: 700, y: 302, width: 24, height: 24, rx: 4, class: `${P}-sw ${P}-r` }),
      s("path", { d: tick(700, 302, 24), class: `${P}-rk on`, style: "stroke-width: 2.5px" }),
      tx(736, 322, `${P}-lab`, "Reclaimed from chores (projection)"),
      s("rect", { x: 1324, y: 302, width: 24, height: 24, rx: 4, class: `${P}-sw` }),
      tx(1360, 322, `${P}-lab`, "Everything else"));
    // past the ideal week, the next column is outlined: the agent can keep eating
    const next = rv(IDEAL_AT, Array.from({ length: ROWS }, (_, k) => {
      const [x, y] = pos(IDEAL + k);
      return s("rect", { x: x + 2, y: y + 2, width: TS - 4, height: TS - 4, rx: 7, class: `${P}-nx` });
    }),
    s("rect", { x: GX0 + 8 * PITCH - 4, y: GY0 + 4 * PITCH + 12, width: 380, height: TS - 24, rx: (TS - 24) / 2, class: `${P}-pill` }),
    tx(GX0 + 8 * PITCH + 186, GY0 + 4 * PITCH + TS / 2 + 8, `${P}-lab ${P}-acc ${P}-halo`, "← more chores to eat", "middle"));

    // the agent: a chomping disc that walks the snake from the last creative tile through the eighteen chore tiles
    const center = i => { const [x, y] = pos(i); return [x + TS / 2, y + TS / 2]; };
    const mouth = s("path", { class: `${P}-agent`, d: "" });
    const agent = s("g", { opacity: "0" }, mouth, s("circle", { cx: 5, cy: -16, r: 5, class: `${P}-eye` }));

    // readouts sit under the waffle, each at the edge it measures
    const LY = GB + 44, BY = LY + 124, SY = BY + 60;
    const actual = rv(ACT_AT,
      tx(GX0, LY, `${P}-lab`, "Actual week · self-reported"),
      tx(GX0 - 6, BY, `${P}-big`, "≈17%"),
      tx(GX0, SY, `${P}-sub`, "coding ≈11% + design ≈6%"));
    const ideal = rv(IDEAL_AT,
      s("line", { x1: XI, y1: GY0 - 14, x2: XI, y2: GB + 18, class: `${P}-edge` }),
      tx(XI + 28, LY, `${P}-lab ${P}-acc`, "Ideal week · surveyed"),
      tx(XI + 22, BY, `${P}-big ${P}-acc`, "≈35%"),
      tx(XI + 28, SY, `${P}-sub`, "coding ≈20% + design ≈15%"),
      tx(1290, BY, `${P}-x2 ${P}-acc`, "≈2×"),
      tx(1296, LY, `${P}-lab`, "Creative time"),
      s("rect", { x: 1296, y: SY - 28, width: 552, height: 46, rx: 23, class: `${P}-pjb` }),
      tx(1572, SY + 2, `${P}-pj`, "Projection · not a measured saving", "middle"));
    const tag = tx(1856, 66, `${P}-m`, "External study · one tile = 1% of a workweek", "end");

    const chart = s("g", { "data-cr-chart": "" }, tiles, ticks);
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      legend, chart, next, agent, actual, ideal, tag);

    const src = h("p", { class: `${P}-src` }, "Kumar et al., ",
      h("a", { href: SRC, target: "_blank", rel: "noopener noreferrer" }, "Time Warp"),
      ", ICSE SEIP 2025 · 484 Microsoft developers, June–July 2024 · not gh-aw data");

    const evBtn = window.CracktroDeck.explain({
      title: "Where 17% and 35% come from, and the chores",
      steps: [
        { text: "External study, not a gh-aw measurement: Kumar, Goel, Zimmermann, Houck, Ashok and Bansal, Time Warp (ICSE SEIP 2025, arXiv:2502.15287), a survey of 484 Microsoft developers in India and the US, June to July 2024." },
        { text: "Actual workweek, as reported: coding about 11%, architecting and design about 6%. The rest goes to communication and meetings (about 12%), debugging (about 9%), code reviews (about 5%) and other tasks.",
          math: "11 + 6 = 17" },
        { text: "Ideal workweek the same developers described: coding about 20%, architecting and design about 15%. That is about twice the creative share they get today.",
          math: ["20 + 15 = 35", "35 / 17 ~~ 2.1"] },
        { text: "Chores they most want automated (Table IV, open answers naming each, out of 484): documentation 82, environment setup and maintenance 66, writing and maintaining tests 60, task tracking and backlog 47, security and compliance 40, incident and customer issue management 38. Also named: communication 33, deployment 26, code review 25, infrastructure monitoring 23." },
        { text: "Projection, illustrative: the agent eating three tiles per chore, 17% to 35%, is not a measured saving. Only the two percentages are the survey's, and 35% is what developers asked for, not a limit." },
      ],
    });
    const evSlot = h("div", { class: `${P}-ev` }, evBtn);

    const root = frame(`u-process ${P}`, eyebrow("The Steady Factory · Kumar et al., 2025"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Developers get 17% creative time.", h("br"),
        h("span", { class: "u-em" }, "Agents eating chores could double it.")),
      svg, src, evSlot);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    let now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => g.classList.toggle("on", el >= +g.dataset.at));
      // p walks from the last creative tile (-1) over the chores' tiles (0..17); a tile is reclaimed once reached
      const p = Math.min(IDEAL - ACTUAL - 1, (el - EAT0) / EMS - 1);
      tiles.forEach((t, i) => {
        t.classList.toggle("on", el >= FILL0 + i * FMS);
        t.classList.toggle(`${P}-r`, i >= ACTUAL && i < IDEAL && p >= i - ACTUAL);
      });
      ticks.forEach((t, k) => t.classList.toggle("on", p >= k));
      // the agent stays parked at the edge of the ideal week, facing the next toil
      const live = el >= EAT0 - 200;
      agent.setAttribute("opacity", live ? "1" : "0");
      if (!live) return;
      const q = Math.max(-1, p), k = Math.floor(q), f = q - k;
      const [ax, ay] = center(ACTUAL + k), [bx, by] = center(ACTUAL + Math.min(k + 1, IDEAL - ACTUAL));
      const x = ax + (bx - ax) * f, y = ay + (by - ay) * f;
      const ang = Math.atan2(by - ay, bx - ax) * 180 / Math.PI || 0;
      const flip = Math.abs(ang) > 90;
      const m = settled ? 0.45 : 0.08 + 0.5 * Math.abs(Math.sin(el / (el > EAT_END ? 200 : 70))); // mouth half-angle, radians
      const R = 32, mx = R * Math.cos(m), my = R * Math.sin(m);
      mouth.setAttribute("d", `M0 0 L${mx.toFixed(1)} ${(-my).toFixed(1)} A${R} ${R} 0 1 0 ${mx.toFixed(1)} ${my.toFixed(1)} Z`);
      agent.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) ${flip ? "scale(-1 1)" : `rotate(${ang.toFixed(0)})`}`);
    };
    const finish = () => {
      settled = true;
      slideEl.classList.add(`${P}-inst`);
      draw();
      void slideEl.offsetWidth;
      slideEl.classList.remove(`${P}-inst`);
    };
    return {
      id: "eat-the-toil",
      group: "steady",
      notes:
        "What: One workweek as a hundred tiles, one per percent, filled column by column. External study, not a gh-aw measurement: Kumar et al., Time Warp (ICSE SEIP 2025), a survey of 484 Microsoft developers, June to July 2024. In their self-reported actual week coding was about 11% and architecting and design about 6%: about 17% creative time. Then an agent eats the chores they most want automated (documentation, environment setup, tests, task tracking, security, incidents; counts are behind Show the math), three tiles each, up to about 35%, the ideal week the same developers described (coding about 20%, design about 15%), about twice today. The eating is an illustrative projection, labelled on stage; only the two percentages are the survey's. The next column is outlined: 35% is what they asked for, not a ceiling.\nWhy: It says what the subscriptions buy the people in the factory: not more code for its own sake, but creative time back. Eat the maintenance toil, reclaim your time.\nWhen: After Don't buy one-offs. Subscribe to goodness. Let the week run by itself (about nine seconds: the week fills, 17% lands, the agent eats to 35%, about 2x lands); say the doubling is a projection toward what developers asked for; open Show the math for the chore counts if asked; it closes The Steady Factory band, so advance to Scale the factory.",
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
