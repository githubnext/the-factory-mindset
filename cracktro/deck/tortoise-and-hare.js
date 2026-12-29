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
      .${P}-ln { stroke: var(--u-pink); stroke-width: 3; stroke-linecap: round; opacity: .6; }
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
    const SW_Y = 543, ST_Y = 800, TOP = 350, BOT = 880;
    const BEATS = 10, BEAT = 680, OPEN = 500, TO_GATE = 900, TO_SLOT = 450, SZ = 38;
    const opened = (g, each) => Math.max(0, Math.min(BEATS * each, Math.floor((g - OPEN) / (BEAT / each)) + 1));
    const reviewed = g => Math.max(0, Math.min(BEATS, Math.floor((g - OPEN - TO_GATE) / BEAT) + 1));

    // swarm: twelve agents burst to the review gate, then their own unread pile grows out from it and pushes them back
    const N = 12;
    // the pile: exactly one card per unread PR, heaped against the gate, uneven like a real stack; it fills from the gate outwards
    const HEAP = [14, 13, 13, 12, 12, 11, 10, 9, 8, 5, 3], CW = 54, CH = 26;
    const rnd = k => { const v = Math.sin(k * 127.1 + 11.7) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };
    const HEAP_AT = HEAP.flatMap((n, row) => Array.from({ length: n }, (_, j) => {
      const k = row * 20 + j;
      return { x: 1164 + row * 2.5 - j * 47 + rnd(k) * 7, y: 697 - row * 29 + rnd(k + 400) * 4.5, a: rnd(k + 800) * 13, w: CW + rnd(k + 1200) * 7, o: j + row * .55 + rnd(k + 1600) * .3 };
    })).sort((a, b) => a.o - b.o);
    const PILE_EDGE = HEAP_AT.reduce((all, c) => [...all, Math.min(all[all.length - 1], c.x - CW / 2 - 4)], [1192]);
    const pileEdge = n => PILE_EDGE[Math.max(0, Math.min(HEAP_AT.length, n))];
    const SW = Array.from({ length: N }, (_, i) => ({ y: SW_Y + (i % 4 - 1.5) * 74, back: 42 + Math.floor(i / 4) * 62, ph: i * 1.7, d: (i * 37) % 11 }));
    const swarmEls = SW.map(() => s("g", { "data-cr-chart-mark": "" },
      s("circle", { cx: 0, cy: 0, r: 27, class: `${P}-ag` }),
      icon("copilot", 0, 0, 31, `${P}-icp`)));
    const waiting = g => opened(g, N) - reviewed(g);
    const swarmPos = (i, g, live) => {
      const a = SW[i];
      const x = lerp(X0, pileEdge(waiting(g)) - a.back, ease(g / (BURST - a.d * 40)));
      const stuck = live && g > BURST + 300 && g < OPEN + BEATS * BEAT;
      return [x + (stuck ? Math.sin(g / 90 + a.ph) * 4 : 0), a.y + (stuck ? Math.cos(g / 110 + a.ph) * 3 : 0)];
    };
    const pile = HEAP_AT.map(c => s("g", { transform: `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) rotate(${c.a.toFixed(1)})` },
      s("g", { class: `${P}-x`, "data-cr-chart-mark": "" },
        s("rect", { x: -c.w / 2, y: -CH / 2, width: c.w, height: CH, rx: 4, class: `${P}-card` }),
        s("line", { x1: -c.w / 2 + 9, x2: c.w / 2 - 18, y1: 0, y2: 0, class: `${P}-ln` }))));

    // steady agent: one constant pace to the finish, opening a small pull request on every beat
    const stX = g => lerp(X0, XF, clamp(g / T_END));
    const trail = s("rect", { x: X0, y: ST_Y - 6, width: 0, height: 12, rx: 5, class: `${P}-trail` });
    const steady = s("g", { "data-cr-chart-mark": "" },
      s("circle", { cx: 0, cy: 0, r: 36, class: `${P}-agb` }),
      icon("copilot", 0, 0, 40, `${P}-icb`));
    // each small PR runs ahead to the gate, is reviewed there, and only then merges into its place past the gate
    const prs = Array.from({ length: BEATS }, (_, i) => {
      const at = OPEN + i * BEAT;
      const el = s("g", { class: `${P}-pr`, "data-cr-chart-mark": "" },
        s("rect", { x: -SZ / 2, y: -SZ / 2, width: SZ, height: SZ, rx: 7 }),
        icon("pr", 0, 0, 24, `${P}-op`), icon("merge", 0, 0, 24, `${P}-mg`));
      const slot = GATE + 66 + (BEATS - 1 - i) * 46;
      return { el, at, reviewed: at + TO_GATE, slot };
    });
    const prPos = ({ at, reviewed, slot }, g) => {
      if (g < reviewed) return lerp(stX(at), GATE, clamp((g - at) / TO_GATE));
      return lerp(GATE, slot, ease((g - reviewed) / TO_SLOT));
    };

    // the swarm's ten merges leave the gate at the same moments as the steady agent's
    const swPrs = prs.map(r => ({ at: r.reviewed, slot: r.slot,
      el: s("g", { class: `${P}-pr sw done`, "data-cr-chart-mark": "" },
        s("rect", { x: -SZ / 2, y: -SZ / 2, width: SZ, height: SZ, rx: 7 }), icon("merge", 0, 0, 24, `${P}-mg`)) }));
    const swPos = ({ at, slot }, g) => lerp(GATE, slot, ease((g - at) / TO_SLOT));

    const MID = GATE + 66 + 4.5 * 46;
    const swWait = tx(940, 372, `${P}-big ${P}-huge ${P}-pk`, "", "end");
    const swDone = tx(MID, SW_Y - 52, `${P}-big ${P}-pk`, "", "middle");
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
      tx(GATE, TOP - 16, `${P}-sub`, "one review per beat, both lanes", "middle"),
      s("line", { x1: XF, y1: TOP, x2: XF, y2: BOT, class: `${P}-fin` }),
      tx(1856, TOP - 50, `${P}-lab`, "Finish", "end"),
      tx(1856, TOP - 16, `${P}-sub`, "nothing left to review", "end"),
      pile, swarmEls, swPrs.map(r => r.el), prs.map(r => r.el), reviewer(SW_Y), reviewer(ST_Y), steady, swWait, swDone, stDone);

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
      pile.forEach((c, i) => c.firstChild.classList.toggle("on", i < wait));
      swWait.textContent = wait > 0 ? `${wait} PRs waiting` : "";
      swDone.textContent = done ? `${done} merged` : "";
      stDone.textContent = done ? `${done} merged${done === BEATS ? ", 0 waiting" : ""}` : "";
      swPrs.forEach(r => {
        r.el.setAttribute("transform", `translate(${swPos(r, g).toFixed(1)} ${SW_Y})`);
        r.el.style.opacity = g >= r.at ? 1 : 0;
      });
      prs.forEach(r => {
        r.el.setAttribute("transform", `translate(${prPos(r, g).toFixed(1)} ${ST_Y})`);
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
        "What: An illustrative race, not a measurement, with one printed assumption: the same reviewer pace in both lanes, one pull request per beat. Every agent opens ten small pull requests. One steady agent opens one per beat, each is reviewed as it arrives, and it crosses the finish with ten merged and nothing left to review. Twelve agents open a hundred and twenty in the same time; ten are merged, and the other hundred and ten heap up against the reviewer and push the swarm back.\nWhy: The funnel showed the jam and the highway showed the pacing; this one counts what the extra agents bought: the same ten merges plus a queue to babysit. When review is the constraint, more agents add waiting, not output. If reviewers have slack, more agents do help.\nWhen: After Steady achieves throughput, third in The Steady Factory band. Ask who has cleaned up after a burst of agent PRs, let the race run by itself (about eleven seconds: burst, pile-up, ten merges in each lane, finish), then ask: if steady wins, why does setting it up feel so slow? Advance to the freight train.",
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
