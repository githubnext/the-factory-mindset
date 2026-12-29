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
      .${P} .${P}-m { font: 400 22px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 500 32px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; }
      .${P} .${P}-big { font: 600 50px/1 var(--display); letter-spacing: -0.02em; }
      .${P} .${P}-sub { font-size: 27px; fill: var(--u-ink-2); }
      .${P} .${P}-pk { fill: var(--u-pink-ink); } .${P} .${P}-bl { fill: var(--u-blue-ink); }
      .${P}-track { stroke: var(--u-muted); stroke-width: 3; }
      .${P}-trail { fill: var(--u-blue); }
      .${P}-gate { stroke: var(--u-ink-3); stroke-width: 3; stroke-dasharray: 10 8; }
      .${P}-fin { stroke: var(--u-ink-2); stroke-width: 5; }
      .${P}-ag { fill: var(--u-canvas); stroke: var(--u-pink); stroke-width: 3; }
      .${P}-agb { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 5; }
      .${P}-icp { fill: var(--u-pink-ink); } .${P}-icb { fill: var(--u-blue-ink); } .${P}-icw { fill: var(--u-canvas); }
      .${P}-pass { fill: var(--u-blue); }
      .${P}-pr rect { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 3; }
      .${P}-pr g { fill: var(--u-blue-ink); }
      .${P}-pr .${P}-mg, .${P}-pr.done .${P}-op { display: none; }
      .${P}-pr.done .${P}-mg { display: inline; }
      .${P}-pr.done rect { fill: var(--u-blue); }
      .${P}-pr.done g { fill: var(--u-canvas); }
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

    const X0 = 330, XF = 1780, GATE = 1240;
    const SW_Y = 580, ST_Y = 790, PR_Y = 915, TOP = 330, BOT = 985;

    // swarm: twelve agents burst to the review gate, then jam behind their own pile of pull requests
    const N = 12;
    const SW = Array.from({ length: N }, (_, i) => {
      const row = i % 3, col = Math.floor(i / 3);
      return { y: SW_Y - 62 + row * 62, jam: 965 - col * 74 - row * 18, ph: i * 1.7, d: (i * 37) % 11 };
    });
    const swarmEls = SW.map(() => s("g", { "data-cr-chart-mark": "" },
      s("circle", { cx: 0, cy: 0, r: 30, class: `${P}-ag` }),
      icon("copilot", 0, 0, 34, `${P}-icp`)));
    const swarmPos = (i, g, live) => {
      const a = SW[i];
      const x = lerp(X0, a.jam, ease(g / (BURST - a.d * 40)));
      const stuck = live && g > BURST + 300 && g < T_END;
      return [x + (stuck ? Math.sin(g / 90 + a.ph) * 5 : 0), a.y + (stuck ? Math.cos(g / 110 + a.ph) * 3 : 0)];
    };
    // the pile: a tower of PR cards waiting against the gate, two wide, one landing every 400 ms
    const COLS = 2, ROWS = 10, CW = 104, CH = 32;
    const pile = Array.from({ length: COLS * ROWS }, (_, i) => {
      const r = Math.floor(i / COLS), c = i % COLS;
      const x = GATE - 12 - (COLS - c) * (CW + 4) + (r % 2 ? 6 : 0), y = SW_Y + 92 - (r + 1) * (CH + 2);
      return s("g", { class: `${P}-x`, "data-cr-chart-mark": "" },
        s("rect", { x, y, width: CW, height: CH, rx: 5, class: `${P}-card` }),
        icon("pr", x + 20, y + CH / 2, 22, `${P}-icp`),
        s("rect", { x: x + 38, y: y + CH / 2 - 4, width: CW - 52, height: 8, rx: 3, class: `${P}-slot` }));
    });
    const pileAt = i => 1400 + i * 400;
    const PILE_TOP = SW_Y + 92 - ROWS * (CH + 2);

    // steady agent: one constant pace to the finish, opening a small pull request on every beat
    const stX = g => lerp(X0, XF, clamp(g / T_END));
    const trail = s("rect", { x: X0, y: ST_Y - 6, width: 0, height: 12, rx: 5, class: `${P}-trail` });
    const steady = s("g", { "data-cr-chart-mark": "" },
      s("circle", { cx: 0, cy: 0, r: 40, class: `${P}-agb` }),
      icon("copilot", 0, 0, 44, `${P}-icb`));
    // each small PR runs ahead to the gate, is reviewed there, and only then merges into its place past the gate
    const BEATS = 10, BEAT = 680, OPEN = 500, TO_GATE = 900, TO_SLOT = 450, SZ = 60;
    const prs = Array.from({ length: BEATS }, (_, i) => {
      const at = OPEN + i * BEAT;
      const el = s("g", { class: `${P}-pr`, "data-cr-chart-mark": "" },
        s("rect", { x: -SZ / 2, y: -SZ / 2, width: SZ, height: SZ, rx: 9 }),
        icon("pr", 0, 0, 34, `${P}-op`), icon("merge", 0, 0, 34, `${P}-mg`));
      const slot = [GATE + 86 + (4 - i % 5) * 92, PR_Y + (i < 5 ? 36 : -36)];
      return { el, at, reviewed: at + TO_GATE, slot };
    });
    const prPos = ({ at, reviewed, slot }, g) => {
      if (g < reviewed) {
        const u = clamp((g - at) / TO_GATE);
        return [lerp(stX(at), GATE, u), lerp(ST_Y, PR_Y, ease(u * 3))];
      }
      const u = ease((g - reviewed) / TO_SLOT);
      return [lerp(GATE, slot[0], u), lerp(PR_Y, slot[1], u)];
    };

    const gateLab = tx(GATE, TOP - 22, `${P}-lab`, "Review", "middle");
    const pileLab = s("g", { class: `${P}-rv` },
      tx(GATE - 40 - COLS * (CW + 4), PILE_TOP + 40, `${P}-big ${P}-pk`, "Review queue piles up", "end"),
      tx(GATE - 40 - COLS * (CW + 4), PILE_TOP + 82, `${P}-sub`, "12 agents, one human reviewer", "end"));
    const finLab = s("g", { class: `${P}-rv` },
      tx(XF - 40, ST_Y - 100, `${P}-big ${P}-bl`, "Finished first", "end"),
      tx(XF - 40, ST_Y - 60, `${P}-sub`, "small PRs, reviewed one at a time", "end"));
    const passCheck = s("g", { class: `${P}-rv` }, s("circle", { cx: GATE, cy: PR_Y, r: 38, class: `${P}-pass` }), icon("check", GATE, PR_Y, 44, `${P}-icw`));

    const chart = s("g", { "data-cr-chart": "" },
      tx(64, SW_Y - 6, `${P}-lab ${P}-pk`, "Swarm"),
      tx(64, SW_Y + 30, `${P}-sub`, "12 agents at once"),
      tx(64, ST_Y - 6, `${P}-lab ${P}-bl`, "Steady"),
      tx(64, ST_Y + 30, `${P}-sub`, "1 agent, one pace"),
      s("line", { x1: X0, y1: SW_Y, x2: XF, y2: SW_Y, class: `${P}-track` }),
      s("line", { x1: X0, y1: ST_Y, x2: XF, y2: ST_Y, class: `${P}-track` }),
      trail,
      s("line", { x1: GATE, y1: TOP, x2: GATE, y2: BOT, class: `${P}-gate` }),
      gateLab,
      s("line", { x1: XF, y1: TOP, x2: XF, y2: BOT, class: `${P}-fin` }),
      tx(XF, TOP - 22, `${P}-lab`, "Finish", "middle"),
      pile, pileLab, finLab,
      swarmEls, prs.map(r => r.el), passCheck, steady);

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
      prs.forEach(r => {
        const [x, y] = prPos(r, g);
        r.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        r.el.style.opacity = g >= r.at ? 1 : 0;
        r.el.classList.toggle("done", g >= r.reviewed);
      });
      passCheck.classList.toggle("on", g >= prs[0].reviewed - 200);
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
        "What: An illustrative race, not a measurement. Twelve agents burst toward review and pile up a tower of pull requests in front of one gate; a single steady agent keeps one pace and opens a small pull request on every beat; each is reviewed at the gate, then merges beyond it, and the agent finishes first.\nWhy: Review capacity is the real constraint. A burst you cannot review is not throughput; it is a queue you have to babysit. A factory pays off by being reliable, predictable and manageable.\nWhen: After Steady achieves throughput, second in The Steady Factory band. Ask who has cleaned up after a burst of agent PRs, let the race run by itself (about eleven seconds: burst, pile-up, ten PRs reviewed then merged, finish), then ask: if steady wins, why does setting it up feel so slow? Advance to the freight train.",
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
