window.CracktroDeck.slide({
  id: "eat-the-toil",
  scope: true,
  build: ({ h, s, eyebrow, frame }) => {
    const P = "s-ett";
    // External study, not a gh-aw measurement: Kumar et al., "Time Warp", ICSE SEIP 2025 (arXiv:2502.15287), a survey of
    // 484 Microsoft developers, June-July 2024. Actual workweek: coding about 11%, architecting and designing about 6%.
    // Ideal workweek: coding about 20%, architecting and designing about 15%. Table IV counts open answers naming the
    // tasks developers want automated.
    const SRC = "https://arxiv.org/abs/2502.15287";
    const ACTUAL = 17, IDEAL = 35; // creative share of the week (coding + design), in percent = tiles
    const CHORES = [["Documentation", 82], ["Environment setup", 66], ["Tests", 60], ["Task tracking", 47],
      ["Security & compliance", 40], ["Incidents", 38]];
    const PER = (IDEAL - ACTUAL) / CHORES.length; // three tiles of the week per chore

    // one self-running clock (ms): the week fills, the agent eats, the ideal week and the close land
    const FILL0 = 300, FMS = 20, ACT_AT = FILL0 + 100 * FMS + 300, MENU_AT = ACT_AT + 400;
    const EAT0 = MENU_AT + 1000, EMS = 170, EAT_END = EAT0 + (IDEAL - ACTUAL) * EMS;
    const IDEAL_AT = EAT_END + 300, CLOSE_AT = IDEAL_AT + 1000, END = CLOSE_AT + 800;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 212px; margin: 0; font-size: 40px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-sub { font-size: 26px; fill: var(--u-ink-2); }
      .${P} .${P}-it { font-size: 26px; fill: var(--u-ink-3); transition: fill .3s; }
      .${P} .${P}-n { font: 400 22px/1 var(--mono); fill: var(--u-ink-3); }
      .${P} .${P}-big { font: 400 120px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
      .${P} .${P}-acc { fill: var(--u-accent-ink); }
      .${P} .${P}-q { font: 400 48px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-q .${P}-qe { fill: var(--u-accent-ink); }
      .${P}-tile { fill: var(--u-rule); transition: fill .25s; }
      .${P}-tile.${P}-c { fill: var(--u-accent); }
      .${P}-tile.${P}-r { fill: var(--u-accent); }
      .${P}-rk { fill: none; stroke: var(--u-canvas); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round;
        opacity: 0; transition: opacity .2s; }
      .${P}-rk.on { opacity: 1; }
      .${P}-sw { fill: var(--u-rule); } .${P}-sw.${P}-c { fill: var(--u-accent); }
      .${P}-sw.${P}-r { fill: var(--u-accent); }
      .${P}-t { opacity: 0; transform: scale(.4); transform-box: fill-box; transform-origin: center;
        transition: opacity .25s, transform .25s, fill .25s; }
      .${P}-t.on { opacity: 1; transform: none; }
      .${P}-bar { fill: var(--u-muted); transform: scaleX(0); transform-box: fill-box; transform-origin: left center;
        transition: transform .5s cubic-bezier(.2,.9,.2,1), fill .3s; }
      .${P}-row.on .${P}-bar { transform: none; }
      .${P}-row.ate .${P}-bar { fill: var(--u-accent); }
      .${P}-row.ate .${P}-it { fill: var(--u-ink); }
      .${P}-tk { fill: none; stroke: var(--u-accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round;
        opacity: 0; transition: opacity .2s; }
      .${P}-row.ate .${P}-tk { opacity: 1; }
      .${P}-row { opacity: 0; transition: opacity .3s; }
      .${P}-row.on { opacity: 1; }
      .${P}-arw { fill: none; stroke: var(--u-accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-nx { fill: none; stroke: var(--u-accent); stroke-width: 3; stroke-dasharray: 7 6; }
      .${P} .${P}-more { font-size: 26px; fill: var(--u-ink-2); }
      .${P}-plus { fill: none; stroke: var(--u-accent); stroke-width: 4; stroke-linecap: round; }
      .${P}-agent { fill: var(--u-ink); }
      .${P}-eye { fill: var(--u-canvas); }
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-l2 { opacity: 0; transition: opacity .4s; }
      .${P}-l2.on { opacity: 1; }
      .${P}-src { position: absolute; left: var(--u-mx); top: 898px; margin: 0; font: 400 18px/1.4 var(--mono);
        letter-spacing: .06em; color: var(--u-ink-3); white-space: nowrap; }
      .${P}-src a { color: var(--u-ink-3); text-decoration: underline 1px; text-underline-offset: 4px; }
      .${P}-src a:focus-visible { outline: 3px solid var(--u-accent); outline-offset: 3px; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rv = (t, ...kids) => s("g", { class: `${P}-rv`, "data-at": t }, ...kids);

    // one workweek, one tile per percent: 20 x 5, filled as a snake so each share stays contiguous
    const COLS = 20, TS = 46, PITCH = 54, GX0 = 64, GY0 = 356;
    const pos = i => {
      const r = Math.floor(i / COLS), c = i % COLS, col = r % 2 ? COLS - 1 - c : c;
      return [GX0 + col * PITCH, GY0 + r * PITCH];
    };
    const tiles = Array.from({ length: 100 }, (_, i) => {
      const [x, y] = pos(i);
      return s("rect", { x, y, width: TS, height: TS, rx: 6, class: `${P}-tile ${P}-t${i < ACTUAL ? ` ${P}-c` : ""}` });
    });
    const tick = (x, y, w) => `M${x + w * .24} ${y + w * .52} l${w * .16} ${w * .16} l${w * .34} ${w * -.36}`;
    const ticks = Array.from({ length: IDEAL - ACTUAL }, (_, k) => {
      const [x, y] = pos(ACTUAL + k);
      return s("path", { d: tick(x, y, TS), class: `${P}-rk` });
    });
    const legend = s("g", {},
      s("rect", { x: GX0, y: 304, width: 22, height: 22, rx: 4, class: `${P}-sw ${P}-c` }),
      tx(GX0 + 34, 323, `${P}-lab`, "Creative work: coding, design"),
      s("rect", { x: 610, y: 304, width: 22, height: 22, rx: 4, class: `${P}-sw ${P}-r` }),
      s("path", { d: tick(610, 304, 22), class: `${P}-rk on`, style: "stroke-width: 2.5px" }),
      tx(644, 323, `${P}-lab`, "Reclaimed"),
      s("rect", { x: 830, y: 304, width: 22, height: 22, rx: 4, class: `${P}-sw` }),
      tx(864, 323, `${P}-lab`, "Everything else"));

    // the chores developers asked to hand off, each worth three tiles of the week once the agent eats it
    const MX = 1236, BX = 1560, BW = 220, MY0 = 446, MRH = 44;
    const rows = CHORES.map(([name, n], j) => {
      const y = MY0 + j * MRH;
      return s("g", { class: `${P}-row` },
        s("path", { d: `M${MX - 34} ${y - 8} l6 6 l12 -13`, class: `${P}-tk` }),
        tx(MX, y, `${P}-it`, name),
        s("rect", { x: BX, y: y - 22, width: (BW * n) / 82, height: 24, rx: 4, class: `${P}-bar` }),
        tx(BX + (BW * n) / 82 + 12, y - 2, `${P}-n`, String(n)));
    });
    // the menu doesn't end at six: more chores the same developers named, still waiting for an agent
    const MORE_Y = MY0 + CHORES.length * MRH + 8;
    const more = rv(IDEAL_AT,
      s("path", { d: `M${MX - 32} ${MORE_Y - 9} h16 M${MX - 24} ${MORE_Y - 17} v16`, class: `${P}-plus` }),
      tx(MX, MORE_Y, `${P}-more`, "More: communication, deployment, monitoring"));
    const menu = s("g", {},
      tx(MX, 323, `${P}-lab`, "Chores they want automated"),
      tx(MX, 380, `${P}-m`, "Developers naming each, open answers"),
      rows, more);
    // past the ideal week, the next grey tiles are outlined: the agent can keep eating
    const NEXT = 5;
    const next = rv(IDEAL_AT, Array.from({ length: NEXT }, (_, k) => {
      const [x, y] = pos(IDEAL + k);
      return s("rect", { x: x + 1.5, y: y + 1.5, width: TS - 3, height: TS - 3, rx: 5, class: `${P}-nx` });
    }));

    // the agent: a chomping disc that walks the snake from the last creative tile through the chores' eighteen tiles
    const center = i => { const [x, y] = pos(i); return [x + TS / 2, y + TS / 2]; };
    const mouth = s("path", { class: `${P}-agent`, d: "" });
    const agent = s("g", { opacity: "0" }, mouth, s("circle", { cx: 4, cy: -14, r: 4.5, class: `${P}-eye` }));

    const actual = rv(ACT_AT,
      tx(GX0, 660, `${P}-lab`, "Actual week"),
      tx(GX0 - 6, 800, `${P}-big`, "≈17%"),
      tx(GX0, 866, `${P}-sub`, "Coding ≈11% + design ≈6%"));
    const ideal = rv(IDEAL_AT,
      s("path", { d: "M396 760 H520 M498 738 L522 760 L498 782", class: `${P}-arw` }),
      tx(580, 660, `${P}-lab ${P}-acc`, "Ideal week, what they want"),
      tx(574, 800, `${P}-big ${P}-acc`, "≈35%"),
      tx(580, 866, `${P}-sub`, "Coding ≈20% + design ≈15%"),
      tx(940, 736, `${P}-sub`, "Twice the"), tx(940, 770, `${P}-sub`, "creative time."),
      tx(940, 818, `${P}-sub ${P}-acc`, "And more to eat."));
    const close = rv(CLOSE_AT,
      s("text", { x: 64, y: 1000, class: `${P}-q` }, "Let agents eat the toil. ",
        s("tspan", { class: `${P}-qe` }, "Keep the creative work.")));
    const tag = tx(1856, 66, `${P}-m`, "External study · one tile = 1% of a workweek", "end");

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      legend, tiles, ticks, next, menu, agent, actual, ideal, close, tag);

    const src = h("p", { class: `${P}-src` }, "External study, not a gh-aw measurement · Kumar et al., ",
      h("a", { href: SRC, target: "_blank", rel: "noopener noreferrer" }, "Time Warp"),
      ", ICSE SEIP 2025 · survey of 484 Microsoft developers, 2024");

    const root = frame(`u-process ${P}`, eyebrow("The Steady Factory · Kumar et al., 2025"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Eat the maintenance toil. ", h("span", { class: "u-em" }, "Reclaim your time.")),
      h("p", { class: `${P}-lede` }, "Developers spend about 11% of their week coding. ",
        h("span", { class: `${P}-l2` }, "Agents can eat the chores around it.")),
      svg, src);
    const slideEl = root.firstChild;
    const lede2 = root.querySelector(`.${P}-l2`);
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    let now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => g.classList.toggle("on", el >= +g.dataset.at));
      lede2.classList.toggle("on", el >= EAT0);
      // p walks from the last creative tile (-1) over the chores' tiles (0..17); a tile is reclaimed once reached
      const p = Math.min(IDEAL - ACTUAL - 1, (el - EAT0) / EMS - 1);
      tiles.forEach((t, i) => {
        t.classList.toggle("on", el >= FILL0 + i * FMS);
        t.classList.toggle(`${P}-c`, i < ACTUAL);
        t.classList.toggle(`${P}-r`, i >= ACTUAL && i < IDEAL && p >= i - ACTUAL);
      });
      ticks.forEach((t, k) => t.classList.toggle("on", p >= k));
      rows.forEach((r, j) => {
        r.classList.toggle("on", el >= MENU_AT + j * 120);
        r.classList.toggle("ate", p >= (j + 1) * PER - 1);
      });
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
      const R = 27, mx = R * Math.cos(m), my = R * Math.sin(m);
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
        "What: One workweek as a hundred tiles, one per percent. External study, not a gh-aw measurement: Kumar et al., Time Warp (ICSE SEIP 2025), a survey of 484 Microsoft developers in June to July 2024. In their actual week, coding was about 11% and architecting and design about 6%, so creative work is about 17%; the rest goes to meetings, debugging, reviews, docs, setup, tests, security and tickets. An agent then eats the chores they most asked to automate (documentation, environment setup, tests, task tracking, security and compliance, incidents; bars are counts of open answers naming each), three tiles each, and creative work reaches about 35%, the ideal week the same developers described (coding about 20%, design about 15%). It is not a ceiling: the agent stays parked facing the next grey tiles, outlined, and the menu lists more chores they named (communication, deployment, monitoring). The eating is illustrative; both percentages are the survey's.\nWhy: It says what the subscriptions buy the people in the factory: not more code for its own sake, but the creative time back. Eat the maintenance toil, reclaim your time.\nWhen: After Don't buy one-offs. Subscribe to goodness. Ask what the subscriptions buy, let the week run by itself (about nine seconds: the week fills, the agent eats six chores, the ideal week, And more to eat. and the close land); name the source and say 35% is what they asked for, not the limit; it closes The Steady Factory band, so advance to Scale the factory.",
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
