window.CracktroDeck.slide({
  id: "tortoise-and-hare",
  scope: true,
  build: ({ h, s, eyebrow, frame }) => {
    const P = "s-tnh";
    // one self-running clock (ms): burst, pile-up, finish, then hold. Every agent opens ten PRs, one per beat, and the
    // reviewer clears one PR per beat in each lane, so both lanes merge ten and only the unread pile differs.
    const BURST = 2200, T_END = 11000, END = T_END + 1000;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; line-height: 1.04; margin: 0; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 22px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 500 32px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; }
      .${P} .${P}-big { font: 600 50px/1 var(--display); letter-spacing: -0.02em; }
      .${P} .${P}-huge { font-size: 66px; }
      .${P} .${P}-sub { font-size: 27px; fill: var(--u-ink-2); }
      .${P} .${P}-pk { fill: var(--u-pink-ink); } .${P} .${P}-bl { fill: var(--u-blue-ink); }
      .${P}-track { stroke: var(--u-muted); stroke-width: 3; }
      .${P}-trail { fill: var(--u-blue); }
      .${P}-gate { stroke: var(--u-ink-3); stroke-width: 3; stroke-dasharray: 10 8; }
      .${P}-fin { stroke: var(--u-ink-2); stroke-width: 5; }
      .${P}-ag { fill: var(--u-canvas); stroke: var(--u-pink); stroke-width: 3; }
      .${P}-agb { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 5; }
      .${P}-icp { fill: var(--u-pink-ink); } .${P}-icb { fill: var(--u-blue-ink); } .${P}-icw { fill: var(--u-canvas); }
      .${P}-pr rect { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 3; }
      .${P}-pr g { fill: var(--u-blue-ink); }
      .${P}-pr .${P}-mg, .${P}-pr.done .${P}-op { display: none; }
      .${P}-pr.done .${P}-mg { display: inline; }
      .${P}-pr.done rect { fill: var(--u-blue); }
      .${P}-pr.done g { fill: var(--u-canvas); }
      .${P} .${P}-h .u-em { color: var(--u-pink-ink); }
      .${P}-pr.sw rect { stroke: var(--u-pink); } .${P}-pr.sw.done rect { fill: var(--u-pink-ink); }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-pink); stroke-width: 2.5; }
      .${P}-rev { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
      .${P}-icr { fill: var(--u-ink); }
      .${P}-tag { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-x { opacity: 0; transition: opacity .25s, transform .35s cubic-bezier(.2,.9,.2,1); transform: translateY(-40px); }
      .${P}-x.on { opacity: 1; transform: none; }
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
    const SW_Y = 543, ST_Y = 780, PR_Y = 895, TOP = 350, BOT = 985;
    const BEATS = 10, BEAT = 680, OPEN = 500, TO_GATE = 900, TO_SLOT = 450, SZ = 60;
    const opened = (g, each) => Math.max(0, Math.min(BEATS * each, Math.floor((g - OPEN) / (BEAT / each)) + 1));
    const reviewed = g => Math.max(0, Math.min(BEATS, Math.floor((g - OPEN - TO_GATE) / BEAT) + 1));

    // swarm: twelve agents burst to the review gate, then their own unread pile grows out from it and pushes them back
    const N = 12, COLS = 10, ROWS = 11, CW = 62, CH = 24, PX = 1190, PY = 691;
    const pileEdge = n => PX - (n / ROWS) * (CW + 2);
    const SW = Array.from({ length: N }, (_, i) => ({ y: SW_Y + (i % 4 - 1.5) * 74, back: 42 + Math.floor(i / 4) * 62, ph: i * 1.7, d: (i * 37) % 11 }));
    const swarmEls = SW.map(() => s("g", { "data-cr-chart-mark": "" },
      s("circle", { cx: 0, cy: 0, r: 27, class: `${P}-ag` }),
      icon("copilot", 0, 0, 31, `${P}-icp`)));
    const waiting = g => opened(g, N) - reviewed(g);
    const swarmPos = (i, g, live) => {
      const a = SW[i];
      const x = lerp(X0, Math.min(PX, pileEdge(waiting(g))) - a.back, ease(g / (BURST - a.d * 40)));
      const stuck = live && g > BURST + 300 && g < OPEN + BEATS * BEAT;
      return [x + (stuck ? Math.sin(g / 90 + a.ph) * 4 : 0), a.y + (stuck ? Math.cos(g / 110 + a.ph) * 3 : 0)];
    };
    // the pile: one card per unread PR, filling from the gate outwards
    const pile = Array.from({ length: COLS * ROWS }, (_, i) => {
      const x = PX - (Math.floor(i / ROWS) + 1) * (CW + 2), y = PY - (i % ROWS + 1) * (CH + 3);
      return s("rect", { x, y, width: CW, height: CH, rx: 4, class: `${P}-card ${P}-x`, "data-cr-chart-mark": "" });
    });

    // steady agent: one constant pace to the finish, opening a small pull request on every beat
    const stX = g => lerp(X0, XF, clamp(g / T_END));
    const trail = s("rect", { x: X0, y: ST_Y - 6, width: 0, height: 12, rx: 5, class: `${P}-trail` });
    const steady = s("g", { "data-cr-chart-mark": "" },
      s("circle", { cx: 0, cy: 0, r: 40, class: `${P}-agb` }),
      icon("copilot", 0, 0, 44, `${P}-icb`));
    // each small PR runs ahead to the gate, is reviewed there, and only then merges into its place past the gate
    const prs = Array.from({ length: BEATS }, (_, i) => {
      const at = OPEN + i * BEAT;
      const el = s("g", { class: `${P}-pr`, "data-cr-chart-mark": "" },
        s("rect", { x: -SZ / 2, y: -SZ / 2, width: SZ, height: SZ, rx: 9 }),
        icon("pr", 0, 0, 34, `${P}-op`), icon("merge", 0, 0, 34, `${P}-mg`));
      const slot = [GATE + 86 + (4 - i % 5) * 92, PR_Y + (i < 5 ? 34 : -34)];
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

    // the swarm's ten merges leave the gate at the same moments as the steady agent's
    const swPrs = prs.map((r, i) => ({ at: r.reviewed, slot: [r.slot[0], SW_Y + (i < 5 ? 34 : -34)],
      el: s("g", { class: `${P}-pr sw done`, "data-cr-chart-mark": "" },
        s("rect", { x: -SZ / 2, y: -SZ / 2, width: SZ, height: SZ, rx: 9 }), icon("merge", 0, 0, 34, `${P}-mg`)) }));
    const swPos = ({ at, slot }, g) => { const u = ease((g - at) / TO_SLOT); return [lerp(GATE, slot[0], u), lerp(SW_Y, slot[1], u)]; };

    const MID = GATE + 86 + 2 * 92;
    const swWait = tx(0, PY - ROWS * (CH + 3) - 16, `${P}-big ${P}-huge ${P}-pk`, "");
    const swDone = tx(MID, SW_Y - 86, `${P}-big ${P}-pk`, "", "middle");
    const stDone = tx(MID, ST_Y - 52, `${P}-big ${P}-bl`, "", "middle");
    const reviewer = y => s("g", {}, s("circle", { cx: GATE, cy: y, r: 36, class: `${P}-rev` }), icon("person", GATE, y, 42, `${P}-icr`));

    const chart = s("g", { "data-cr-chart": "" },
      tx(64, SW_Y - 6, `${P}-lab ${P}-pk`, "Swarm"),
      tx(64, SW_Y + 30, `${P}-sub`, "12 agents,"),
      tx(64, SW_Y + 62, `${P}-sub`, "10 PRs each"),
      tx(64, ST_Y - 6, `${P}-lab ${P}-bl`, "Steady"),
      tx(64, ST_Y + 30, `${P}-sub`, "1 agent, 10 PRs"),
      s("line", { x1: X0, y1: SW_Y, x2: XF, y2: SW_Y, class: `${P}-track` }),
      s("line", { x1: X0, y1: ST_Y, x2: XF, y2: ST_Y, class: `${P}-track` }),
      trail,
      s("line", { x1: GATE, y1: TOP, x2: GATE, y2: BOT, class: `${P}-gate` }),
      tx(GATE, TOP - 50, `${P}-lab`, "Review", "middle"),
      tx(GATE, TOP - 16, `${P}-sub`, "same reviewer pace in both lanes", "middle"),
      s("line", { x1: XF, y1: TOP, x2: XF, y2: BOT, class: `${P}-fin` }),
      tx(1856, TOP - 50, `${P}-lab`, "Finish", "end"),
      tx(1856, TOP - 16, `${P}-sub`, "nothing left to review", "end"),
      pile, swarmEls, swPrs.map(r => r.el), prs.map(r => r.el), reviewer(SW_Y), reviewer(PR_Y), steady, swWait, swDone, stDone);

    const tag = s("g", {},
      s("rect", { x: 1520, y: 40, width: 336, height: 40, rx: 6, class: `${P}-tag` }),
      tx(1688, 67, `${P}-m`, "Illustrative race", "middle"));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" }, chart, tag);
    const root = frame(`u-process ${P}`, eyebrow("The Steady Factory"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "One steady agent merges as much as twelve.", h("br"),
        h("span", { class: "u-em" }, "The swarm's extra PRs just pile up.")),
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
      const wait = waiting(g), done = reviewed(g);
      pile.forEach((c, i) => c.classList.toggle("on", i < wait));
      swWait.textContent = wait > 0 ? `${wait} PRs waiting` : "";
      // the count rides on the pile's leading edge
      swWait.setAttribute("x", Math.min(560, pileEdge(wait)).toFixed(1));
      swDone.textContent = done ? `${done} merged` : "";
      stDone.textContent = done ? `${done} merged${done === BEATS ? ", 0 waiting" : ""}` : "";
      swPrs.forEach(r => {
        const [x, y] = swPos(r, g);
        r.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        r.el.style.opacity = g >= r.at ? 1 : 0;
      });
      prs.forEach(r => {
        const [x, y] = prPos(r, g);
        r.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        r.el.style.opacity = g >= r.at ? 1 : 0;
        r.el.classList.toggle("done", g >= r.reviewed);
      });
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
        "What: An illustrative race, not a measurement, with one printed assumption: the same reviewer pace in both lanes, one pull request per beat. Every agent opens ten small pull requests. One steady agent opens one per beat, each is reviewed as it arrives, and it crosses the finish with ten merged and nothing left to review. Twelve agents open a hundred and twenty in the same time; ten are merged, and the other hundred and ten form a pile that grows out from the gate and pushes the swarm back.\nWhy: The funnel showed the jam and the highway showed the pacing; this one counts what the extra agents bought: the same ten merges plus a queue to babysit. When review is the constraint, more agents add waiting, not output. If reviewers have slack, more agents do help.\nWhen: After Steady achieves throughput, third in The Steady Factory band. Ask who has cleaned up after a burst of agent PRs, let the race run by itself (about eleven seconds: burst, pile-up, ten merges in each lane, finish), then ask: if steady wins, why does setting it up feel so slow? Advance to the freight train.",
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
