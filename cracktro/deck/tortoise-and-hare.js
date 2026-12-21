window.CracktroDeck.slide({
  id: "tortoise-and-hare",
  scope: true,
  build: ({ h, s, eyebrow, frame }) => {
    const P = "s-tnh";
    // one self-running clock (ms): burst, pile-up, finish, then hold
    const BURST = 2200, T_END = 11000, END = T_END + 1000;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; line-height: 1.04; margin: 0; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 500 26px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; }
      .${P} .${P}-big { font: 600 40px/1 var(--display); letter-spacing: -0.02em; }
      .${P} .${P}-sub { font-size: 24px; fill: var(--u-ink-2); }
      .${P} .${P}-pk { fill: var(--u-pink-ink); } .${P} .${P}-bl { fill: var(--u-blue-ink); }
      .${P}-track { stroke: var(--u-muted); stroke-width: 3; }
      .${P}-trail { fill: var(--u-blue); }
      .${P}-gate { stroke: var(--u-ink-3); stroke-width: 3; stroke-dasharray: 10 8; }
      .${P}-fin { stroke: var(--u-ink-2); stroke-width: 5; }
      .${P}-ag { fill: var(--u-canvas); stroke: var(--u-pink); stroke-width: 3; }
      .${P}-agb { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 5; }
      .${P}-icp { fill: var(--u-pink-ink); } .${P}-icb { fill: var(--u-blue-ink); } .${P}-icw { fill: var(--u-canvas); }
      .${P}-pass { fill: var(--u-blue); }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-pink); stroke-width: 3; }
      .${P}-slot { fill: var(--u-pink); opacity: .45; }
      .${P}-tag { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-x { opacity: 0; transition: opacity .25s, transform .35s cubic-bezier(.2,.9,.2,1); transform: translateY(-40px); }
      .${P}-x.on { opacity: 1; transform: none; }
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst *, .${P}-still * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const aw = window.CracktroDeck.aw;
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const clamp = u => Math.max(0, Math.min(1, u));
    const ease = u => 1 - Math.pow(1 - clamp(u), 3);
    const lerp = (a, b, u) => a + (b - a) * u;

    const X0 = 300, XF = 1720, GATE = 1250;
    const SW_Y = 600, ST_Y = 790, TOP = 330, BOT = 860;

    // swarm: twelve agents burst to the review gate, then jam behind their own pile of pull requests
    const N = 12;
    const SW = Array.from({ length: N }, (_, i) => {
      const row = i % 3, col = Math.floor(i / 3);
      return { y: SW_Y - 44 + row * 44, jam: 1040 - col * 58 - row * 18, ph: i * 1.7, d: (i * 37) % 11 };
    });
    const swarmEls = SW.map(() => s("g", { "data-cr-chart-mark": "" },
      s("circle", { cx: 0, cy: 0, r: 22, class: `${P}-ag` }),
      icon("copilot", 0, 0, 24, `${P}-icp`)));
    const swarmPos = (i, g, live) => {
      const a = SW[i];
      const x = lerp(X0, a.jam, ease(g / (BURST - a.d * 40)));
      const stuck = live && g > BURST + 300 && g < T_END;
      return [x + (stuck ? Math.sin(g / 90 + a.ph) * 5 : 0), a.y + (stuck ? Math.cos(g / 110 + a.ph) * 3 : 0)];
    };
    // the pile: a tower of PR cards waiting against the gate, two wide, one landing every 400 ms
    const COLS = 2, ROWS = 10, CW = 84, CH = 28;
    const pile = Array.from({ length: COLS * ROWS }, (_, i) => {
      const r = Math.floor(i / COLS), c = i % COLS;
      const x = GATE - 12 - (COLS - c) * (CW + 4) + (r % 2 ? 6 : 0), y = SW_Y + 44 - (r + 1) * (CH + 2);
      return s("g", { class: `${P}-x`, "data-cr-chart-mark": "" },
        s("rect", { x, y, width: CW, height: CH, rx: 5, class: `${P}-card` }),
        icon("pr", x + 16, y + CH / 2, 16, `${P}-icp`),
        s("rect", { x: x + 30, y: y + CH / 2 - 3, width: CW - 42, height: 6, rx: 3, class: `${P}-slot` }));
    });
    const pileAt = i => 1400 + i * 400;
    const PILE_TOP = SW_Y + 44 - ROWS * (CH + 2);

    // steady agent: one constant pace, a merge dropped on every beat, crossing review and the finish
    const stX = g => lerp(X0, XF, clamp(g / T_END));
    const trail = s("rect", { x: X0, y: ST_Y - 5, width: 0, height: 10, rx: 5, class: `${P}-trail` });
    const steady = s("g", { "data-cr-chart-mark": "" },
      s("circle", { cx: 0, cy: 0, r: 30, class: `${P}-agb` }),
      icon("copilot", 0, 0, 32, `${P}-icb`));
    const BEATS = 10;
    const merges = Array.from({ length: BEATS }, (_, i) => {
      const at = (T_END * (i + 1)) / (BEATS + 1);
      const m = s("g", { class: `${P}-rv`, "data-cr-chart-mark": "" }, icon("merge", stX(at), ST_Y + 40, 22, `${P}-icb`));
      return { m, at };
    });
    const T_GATE = T_END * (GATE - X0) / (XF - X0);

    const gateLab = tx(GATE, TOP - 34, `${P}-lab`, "Review", "middle");
    const pileLab = s("g", { class: `${P}-rv` },
      tx(GATE - 52 - COLS * (CW + 4), PILE_TOP + 24, `${P}-big ${P}-pk`, "Review queue piles up", "end"),
      tx(GATE - 52 - COLS * (CW + 4), PILE_TOP + 58, `${P}-sub`, "12 agents, one human reviewer", "end"));
    const finLab = s("g", { class: `${P}-rv` },
      tx(XF - 52, ST_Y - 70, `${P}-big ${P}-bl`, "Finished first", "end"),
      tx(XF - 52, ST_Y - 38, `${P}-sub`, "small PRs, one at a time", "end"));
    const passCheck = s("g", { class: `${P}-rv` }, s("circle", { cx: GATE, cy: ST_Y, r: 22, class: `${P}-pass` }), icon("check", GATE, ST_Y, 28, `${P}-icw`));

    const chart = s("g", { "data-cr-chart": "" },
      tx(64, SW_Y - 6, `${P}-lab ${P}-pk`, "Swarm"),
      tx(64, SW_Y + 26, `${P}-sub`, "12 agents at once"),
      tx(64, ST_Y - 6, `${P}-lab ${P}-bl`, "Steady"),
      tx(64, ST_Y + 26, `${P}-sub`, "1 agent, one pace"),
      s("line", { x1: X0, y1: SW_Y, x2: XF, y2: SW_Y, class: `${P}-track` }),
      s("line", { x1: X0, y1: ST_Y, x2: XF, y2: ST_Y, class: `${P}-track` }),
      trail,
      s("line", { x1: GATE, y1: TOP, x2: GATE, y2: BOT, class: `${P}-gate` }),
      gateLab,
      s("line", { x1: XF, y1: TOP, x2: XF, y2: BOT, class: `${P}-fin` }),
      tx(XF, BOT + 34, `${P}-lab`, "Finish", "middle"),
      merges.map(r => r.m),
      pile, pileLab, passCheck, finLab,
      swarmEls, steady);

    const tag = s("g", {},
      s("rect", { x: 1520, y: 40, width: 336, height: 40, rx: 6, class: `${P}-tag` }),
      tx(1688, 67, `${P}-m`, "Illustrative race", "middle"));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" }, chart, tag);
    const root = frame(`u-process ${P}`, eyebrow("The Steady Factory"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "A swarm stalls at review.", h("br"),
        h("span", { class: "u-em" }, "One steady agent finishes first.")),
      svg);
    const slideEl = root.firstChild;

    let now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      const live = !settled && !window.CracktroDeck.reducedMotion();
      const g = Math.min(T_END, el);
      SW.forEach((_, i) => {
        const [x, y] = swarmPos(i, g, live);
        swarmEls[i].setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      });
      pile.forEach((c, i) => c.classList.toggle("on", g >= pileAt(i)));
      pileLab.classList.toggle("on", g >= pileAt(13));
      merges.forEach(r => r.m.classList.toggle("on", g >= r.at));
      passCheck.classList.toggle("on", g >= T_GATE);
      finLab.classList.toggle("on", g >= T_END);
      const sx = stX(g);
      steady.setAttribute("transform", `translate(${sx.toFixed(1)} ${ST_Y})`);
      trail.setAttribute("width", Math.max(0, sx - X0).toFixed(1));
    };
    const finish = () => {
      settled = true;
      slideEl.classList.add(`${P}-inst`);
      draw();
      void slideEl.offsetWidth;
      slideEl.classList.remove(`${P}-inst`);
    };
    return {
      id: "tortoise-and-hare",
      group: "steady",
      notes:
        "What: An illustrative race, not a measurement. Twelve agents burst toward review and pile up a tower of pull requests in front of one gate; a single steady agent keeps one pace, merges on every beat, clears review with small pull requests and finishes first.\nWhy: Review capacity is the real constraint. A burst you cannot review is not throughput; it is a queue you have to babysit. A factory pays off by being reliable, predictable and manageable.\nWhen: After Steady achieves throughput, second in The Steady Factory band. Ask who has cleaned up after a burst of agent PRs, let the race run by itself (about eleven seconds: burst, pile-up, finish), then ask: if steady wins, why does setting it up feel so slow? Advance to the freight train.",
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
