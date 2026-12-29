// Closing metaphor as a Powers-of-Ten pull-back. Step 0 fills a lens with one Copilot power drill working one pull
// request. Step 1 zooms out: the drill shrinks into a small lens tied to the Code station of a line of machine tools
// (triage, code, review) that ripen pull requests on a belt. Step 2 zooms out again: that line becomes one lit window of
// a large factory whose every window is a line and whose door ships reviewed pull requests onto a stack. The camera
// tween runs on the deck clock (`tick`); ambient loops are capped by animationLoops and stop under reduced motion.
window.CracktroDeck.slide({
  id: "factory-metaphor",
  scope: true,
  css: `
    .s-fm-h { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 104px; margin: 0; font-size: 76px; line-height: 1.04; }
    .s-fm-h span { display: block; line-height: 1.12; }
    .s-fm-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
    .s-fm-ink { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
    .s-fm-dk { fill: var(--u-ink); }
    .s-fm-g { fill: var(--u-green); } .s-fm-b { fill: var(--u-blue); }
    .s-fm-ground { stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; }
    .s-fm-belt { fill: none; stroke: var(--u-ink); stroke-width: 4; stroke-dasharray: 14 10; }
    .s-fm-spark { stroke: var(--u-mustard); stroke-width: 5; stroke-linecap: round; }
    .s-fm-flute { stroke: var(--u-canvas); stroke-width: 4; stroke-dasharray: 6 8; }
    .s-fm-win { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
    .s-fm-smoke { fill: var(--u-muted); opacity: .7; transform-box: fill-box; transform-origin: center; }
    .s-fm-tile rect { stroke: var(--u-ink); stroke-width: 3; fill: var(--u-canvas); }
    .s-fm-tile g { fill: var(--u-ink-3); }
    .s-fm-done rect { fill: var(--u-green-1); }
    .s-fm-done g { fill: var(--u-green-ink); }
    .s-fm-lensbg { fill: var(--u-canvas); }
    .s-fm-ring { fill: none; stroke: var(--u-ink); stroke-width: 4; vector-effect: non-scaling-stroke; }
    .s-fm-cone { fill: none; stroke: var(--u-green); stroke-width: 3; stroke-dasharray: 10 10; stroke-linecap: round; }
    .s-fm-hit { fill: none; stroke: var(--u-green); stroke-width: 6; }
    .s-fm-k { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-fm-v { font: 400 38px/1 var(--display); letter-spacing: -0.02em; fill: var(--u-ink); }
    .s-fm-st { font: 400 26px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-fm-k, .s-fm-v, .s-fm-st { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; stroke-linejoin: round; }

    .active .s-fm-drill { animation: s-fm-buzz .12s linear var(--s-fm-l12, infinite); }
    .active .s-fm-flute { animation: s-fm-flow .25s linear var(--s-fm-l25, infinite); }
    .active .s-fm-spark { animation: s-fm-blink .3s steps(2) var(--s-fm-l30, infinite); }
    .active .s-fm-belt { animation: s-fm-belt 1s linear var(--s-fm-l1, infinite); }
    .active .s-fm-press { animation: s-fm-press 1.6s ease-in-out var(--s-fm-l1, infinite) both; animation-delay: calc(var(--d) * -530ms); }
    .active .s-fm-item { animation: s-fm-move 6s linear var(--s-fm-l1, infinite) both; animation-delay: calc(var(--d) * -1.5s); }
    .active .s-fm-item rect { animation: s-fm-ripe 6s linear var(--s-fm-l1, infinite) both; animation-delay: calc(var(--d) * -1.5s); }
    .active .s-fm-win { animation: s-fm-lit 2.4s linear var(--s-fm-l1, infinite) both; animation-delay: calc(var(--d) * 200ms - var(--r) * 600ms); }
    .active .s-fm-smoke { animation: s-fm-smoke 3.6s ease-out var(--s-fm-l1, infinite) both; animation-delay: calc(var(--d) * -1.2s); }
    .active .s-fm-out { animation: s-fm-ship 4s linear var(--s-fm-l1, infinite) both; animation-delay: calc(var(--d) * -1.33s); }
    .motion-off .active .s-fm-svg *, .still .s-fm-svg * { animation: none !important; }
    @media (prefers-reduced-motion: reduce) {
      .active .s-fm-drill, .active .s-fm-flute, .active .s-fm-spark, .active .s-fm-belt, .active .s-fm-press,
      .active .s-fm-item, .active .s-fm-item rect, .active .s-fm-win, .active .s-fm-smoke, .active .s-fm-out { animation: none; }
    }
    .s-fm-item { transform: translateX(calc(var(--d) * 150px)); }
    .s-fm-out { transform: translateX(calc(var(--d) * 150px)); }

    @keyframes s-fm-flow { to { stroke-dashoffset: -28; } }
    @keyframes s-fm-belt { to { stroke-dashoffset: -24; } }
    @keyframes s-fm-buzz { 25% { transform: translate(1px, -1px); } 75% { transform: translate(-1px, 1px); } }
    @keyframes s-fm-blink { 50% { opacity: 0; } }
    @keyframes s-fm-press { 0%, 30% { transform: none; } 50%, 60% { transform: translateY(30px); } 85%, 100% { transform: none; } }
    @keyframes s-fm-move { from { transform: translateX(0); } to { transform: translateX(480px); } }
    @keyframes s-fm-ripe { 0%, 60% { fill: var(--u-canvas); } 68%, 100% { fill: var(--u-green-1); } }
    @keyframes s-fm-lit { 0%, 100% { fill: var(--u-canvas); } 12%, 40% { fill: var(--u-green-2); } }
    @keyframes s-fm-smoke { 0% { opacity: 0; transform: translateY(0) scale(.5); }
      20% { opacity: .8; } 100% { opacity: 0; transform: translateY(-120px) translateX(30px) scale(1.6); } }
    @keyframes s-fm-ship { from { transform: translateX(0); opacity: 1; } 85% { opacity: 1; } to { transform: translateX(450px); opacity: 0; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame, uid, url }) => {
    const aw = window.CracktroDeck.aw;
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const tile = (x, y, done, cls = "", style = "") => s("g", { class: `s-fm-tile ${done ? "s-fm-done" : ""} ${cls}`, style },
      s("rect", { x, y, width: 44, height: 40, rx: 6 }), aw.icon(done ? "check" : "pr", x + 22, y + 20, 24, null));
    const RL = 400; // every lens scene is drawn in local units inside a circle of this radius

    // Lens A · one Copilot power drill boring into one pull request (local units, centred)
    const drillArt = s("g", { transform: "scale(1.2) translate(-410 -530)" },
      s("line", { x1: 110, y1: 676, x2: 710, y2: 676, class: "s-fm-ground" }),
      s("g", { class: "s-fm-drill" },
        s("rect", { x: 150, y: 600, width: 190, height: 52, rx: 10, class: "s-fm-ink" }),
        s("rect", { x: 170, y: 614, width: 54, height: 10, rx: 4, class: "s-fm-g" }),
        s("path", { d: "M236 486 L326 486 L306 602 L216 602 Z", class: "s-fm-ink" }),
        s("rect", { x: 318, y: 492, width: 22, height: 40, rx: 8, class: "s-fm-ink" }),
        s("rect", { x: 152, y: 390, width: 274, height: 104, rx: 36, class: "s-fm-ink" }),
        s("rect", { x: 130, y: 408, width: 34, height: 68, rx: 12, class: "s-fm-ink" }),
        icon("copilot", 290, 442, 64, "s-fm-g"),
        s("rect", { x: 424, y: 412, width: 58, height: 60, rx: 8, class: "s-fm-dk" }),
        s("rect", { x: 482, y: 432, width: 92, height: 20, rx: 4, class: "s-fm-dk" }),
        s("line", { x1: 486, y1: 442, x2: 570, y2: 442, class: "s-fm-flute" })),
      s("line", { x1: 584, y1: 424, x2: 600, y2: 406, class: "s-fm-spark" }),
      s("line", { x1: 584, y1: 460, x2: 600, y2: 478, class: "s-fm-spark" }),
      s("g", { transform: "translate(612 400) scale(1.6)" }, tile(0, 0, false)));

    // Lens B · three Copilot machine tools on a belt; pull requests ripen from raw to reviewed as they pass
    const STATIONS = [["Triage", 790], ["Code", 960], ["Review", 1130]];
    const items = [0, 1, 2, 3].map(d => tile(676, 584, false, "s-fm-item", `--d: ${d}`));
    const codeHit = s("rect", { x: 884, y: 390, width: 152, height: 106, rx: 18, class: "s-fm-hit" });
    const beltArt = s("g", { transform: "scale(1.15) translate(-960 -505)" },
      s("line", { x1: 670, y1: 676, x2: 1250, y2: 676, class: "s-fm-ground" }),
      ...STATIONS.map(([name, x], d) => s("g", {},
        s("rect", { x: x - 18, y: 352, width: 36, height: 60, class: "s-fm-dk" }),
        s("g", { class: "s-fm-press", style: `--d: ${d}` },
          s("rect", { x: x - 6, y: 470, width: 12, height: 60, class: "s-fm-dk" }),
          s("path", { d: `M${x - 16} 530 L${x + 16} 530 L${x} 552 Z`, class: "s-fm-dk" })),
        s("rect", { x: x - 66, y: 400, width: 132, height: 86, rx: 14, class: "s-fm-ink" }),
        icon("copilot", x, 443, 52, d === 2 ? "s-fm-g" : "s-fm-b"),
        s("text", { x, y: 334, "text-anchor": "middle", class: "s-fm-st" }, name))),
      codeHit,
      s("rect", { x: 680, y: 624, width: 560, height: 36, rx: 18, class: "s-fm-ink" }),
      s("line", { x1: 700, y1: 642, x2: 1220, y2: 642, class: "s-fm-belt" }),
      s("svg", { x: 676, y: 560, width: 568, height: 80, overflow: "hidden", viewBox: "676 560 568 80" }, ...items),
      s("rect", { x: 696, y: 660, width: 14, height: 16, class: "s-fm-dk" }),
      s("rect", { x: 1210, y: 660, width: 14, height: 16, class: "s-fm-dk" }));
    // the Code station's box in lens-local units (for the zoom cone from lens A)
    const CODE = [[(884 - 960) * 1.15, (390 - 505) * 1.15], [(1036 - 960) * 1.15, (496 - 505) * 1.15]];

    // Scene C · the factory in stage units: every window is a production line; reviewed PRs leave by the door
    const FX = 820, FR = 1660, GROUND = 1000, WALL = 640;
    const WIN = { x: 860, y: 722, w: 80, h: 40 }; // the window lens B came from
    const windows = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++)
      windows.push(s("rect", { x: 860 + c * 110, y: 660 + r * 62, width: 80, height: 40, rx: 4,
        class: "s-fm-win", style: `--d: ${c}; --r: ${r}` }));
    const smoke = (x, y, d) => s("circle", { cx: x, cy: y, r: 22, class: "s-fm-smoke", style: `--d: ${d}` });
    const winHit = s("rect", { x: WIN.x - 8, y: WIN.y - 8, width: WIN.w + 16, height: WIN.h + 16, rx: 8, class: "s-fm-hit" });
    const factory = s("g", {},
      s("line", { x1: 780, y1: GROUND, x2: 1880, y2: GROUND, class: "s-fm-ground" }),
      smoke(1480, 410, 0), smoke(1480, 410, 1), smoke(1480, 410, 2), smoke(1560, 440, .5), smoke(1560, 440, 1.5), smoke(1560, 440, 2.5),
      s("rect", { x: 1460, y: 430, width: 40, height: 200, class: "s-fm-ink" }),
      s("rect", { x: 1540, y: 460, width: 40, height: 170, class: "s-fm-ink" }),
      s("path", { d: `M${FX} ${GROUND} L${FX} 540 L1100 ${WALL} L1100 540 L1380 ${WALL} L1380 540 L${FR} ${WALL} L${FR} ${GROUND} Z`,
        class: "s-fm-ink" }),
      s("line", { x1: FX, y1: WALL, x2: FR, y2: WALL, class: "s-fm-ground" }),
      ...windows, winHit,
      s("rect", { x: 1180, y: 912, width: 120, height: 88, rx: 6, class: "s-fm-dk" }),
      icon("copilot", 1240, 950, 40, "s-fm-g"),
      s("svg", { x: 1300, y: 950, width: 470, height: 50, overflow: "hidden", viewBox: "1300 950 470 50" },
        ...[0, 1, 2].map(d => tile(1300, 958, true, "s-fm-out", `--d: ${d}`))),
      tile(1790, 958, true), tile(1790, 914, true), tile(1790, 870, true), tile(1836, 958, true),
      s("text", { x: 1790, y: 846, "text-anchor": "middle", class: "s-fm-k" }, "Reviewed PRs"));

    const clipId = uid("lens");
    const lensScene = art => s("g", {},
      s("rect", { x: -RL, y: -RL, width: 2 * RL, height: 2 * RL, rx: RL, class: "s-fm-lensbg" }),
      s("g", { "clip-path": url("lens") }, art),
      s("path", { d: `M${-RL} 0A${RL} ${RL} 0 1 0 ${RL} 0A${RL} ${RL} 0 1 0 ${-RL} 0`, class: "s-fm-ring" }));
    const gA = lensScene(drillArt), gB = lensScene(beltArt), gC = s("g", {}, factory);
    const label = (k, v) => s("g", {}, s("text", { x: 0, y: -56, "text-anchor": "middle", class: "s-fm-k" }, k),
      s("text", { x: 0, y: 0, "text-anchor": "middle", class: "s-fm-v" }, v));
    const lA = label("One agent", "a power tool"), lB = label("One agentic workflow", "a line of machine tools"),
      lC = label("Many workflows", "a factory");
    const coneA = s("path", { class: "s-fm-cone" }), coneB = s("path", { class: "s-fm-cone" });
    const svg = s("svg", { class: "s-fm-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("defs", {}, s("clipPath", { id: clipId }, s("circle", { cx: 0, cy: 0, r: RL }))),
      gC, coneB, coneA, gB, gA, lA, lB, lC);

    // camera states per step: lens centre (cx, cy) and radius r on stage, opacity o; the factory's anchor is its
    // highlighted window, and r 400 means actual size
    const WC = [WIN.x + WIN.w / 2, WIN.y + WIN.h / 2];
    const STATES = [
      { A: [960, 690, 300, 1], B: [960, 690, 1800, 0], C: [WC[0], WC[1], 2400, 0], ca: 0, cb: 0 },
      { A: [400, 620, 140, 1], B: [1110, 690, 300, 1], C: [WC[0], WC[1], 1600, 0], ca: 1, cb: 0 },
      { A: [200, 520, 100, 1], B: [520, 770, 200, 1], C: [WC[0], WC[1], 400, 1], ca: 1, cb: 1 },
    ];
    const lerp = (a, b, u) => a + (b - a) * u;
    const mix = (P, Q, u) => {
      const v = x => [lerp(P[x][0], Q[x][0], u), lerp(P[x][1], Q[x][1], u), Math.exp(lerp(Math.log(P[x][2]), Math.log(Q[x][2]), u)), lerp(P[x][3], Q[x][3], u)];
      return { A: v("A"), B: v("B"), C: v("C"), ca: lerp(P.ca, Q.ca, u), cb: lerp(P.cb, Q.cb, u) };
    };
    const map = ([cx, cy, r], x, y, ax = 0, ay = 0) => [cx + (x - ax) * r / RL, cy + (y - ay) * r / RL];
    const cone = ([cx, cy, r], [x0, y0], [x1, y1]) =>
      `M${cx} ${cy - r} L${x0} ${y0} M${cx} ${cy + r} L${x0} ${y1}`;
    const place = (g, [cx, cy, r, o], ax = 0, ay = 0) => {
      g.setAttribute("transform", `translate(${cx} ${cy}) scale(${r / RL}) translate(${-ax} ${-ay})`);
      g.style.opacity = o;
    };
    const tag = (g, [cx, cy, r, o], dy, show) => {
      g.setAttribute("transform", `translate(${cx} ${cy - r - dy})`);
      g.style.opacity = show * o;
    };
    const paint = st => {
      place(gA, st.A); place(gB, st.B); place(gC, st.C, WC[0], WC[1]);
      tag(lA, st.A, 24, 1);
      tag(lB, st.B, 24, st.B[2] < 900 ? 1 : 0);
      tag(lC, [1040, 520, 0, st.C[3]], 0, st.C[2] < 600 ? 1 : 0);
      // cone A: lens A to the Code station inside lens B
      const p0 = map(st.B, CODE[0][0], CODE[0][1]), p1 = map(st.B, CODE[1][0], CODE[1][1]);
      coneA.setAttribute("d", cone(st.A, p0, p1)); coneA.style.opacity = st.ca * st.B[3];
      codeHit.style.opacity = st.ca;
      // cone B: lens B to the highlighted factory window
      const q0 = map(st.C, WIN.x, WIN.y, WC[0], WC[1]), q1 = map(st.C, WIN.x + WIN.w, WIN.y + WIN.h, WC[0], WC[1]);
      coneB.setAttribute("d", cone(st.B, q0, q1)); coneB.style.opacity = st.cb * st.C[3];
      winHit.style.opacity = st.cb;
    };

    const DUR = 1500;
    const ease = u => (u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    let from = STATES[0], to = STATES[0], cur = STATES[0], now = 0, t0 = 0, settled = true;
    const draw = () => {
      const u = settled ? 1 : Math.min(1, (now - t0) / DUR);
      cur = mix(from, to, ease(u));
      paint(cur);
      if (u >= 1) settled = true;
    };
    const show = (k, instant) => {
      from = cur; to = STATES[k];
      t0 = now = window.CracktroDeck.now();
      settled = !!instant;
      draw();
    };

    const root = frame("s-fm", eyebrow("The metaphor"),
      h("h2", { class: "u-h s-fm-h" }, h("span", {}, "Stop hand-holding power tools."), " ",
        h("span", { class: "u-em" }, "Build the factory that ships reviewed PRs.")),
      svg);
    const slideEl = root.firstChild || root;
    const loops = window.CracktroDeck.animationLoops();
    const n = (cycle) => (loops === Infinity ? "infinite" : String(Math.max(1, Math.round(loops * 6 / cycle))));
    [["l12", .12], ["l25", .25], ["l30", .3], ["l1", 6]].forEach(([k, c]) => slideEl.style.setProperty(`--s-fm-${k}`, n(c)));

    const SAY = [
      "Inside a round lens, one Copilot power drill, held level on its handle, bores into a single pull request tile while sparks fly. Label: One agent, a power tool.",
      "The camera pulls back. The drill shrinks into a small lens at upper left, joined by a green dashed zoom cone to the Code station of a larger lens: three Copilot machine tools, triage, code and review, stamp pull requests that ripen to green on a moving belt. Label: One agentic workflow, a line of machine tools.",
      "The camera pulls back again. The belt lens shrinks and its cone points into one highlighted window of a large sawtooth-roofed factory with smoking chimneys. All 28 windows light row by row like production lines, and green reviewed pull requests roll out of the door onto a stack labelled Reviewed PRs. Label: Many workflows, a factory. Drill, belt and factory now read left to right as one zoom.",
    ];
    const st = stepper(2, {
      onStep: (k, n, o) => show(k, o.instant || window.CracktroDeck.reducedMotion() || (k === 0 && o.direction > 0) || (k === n && o.direction < 0)),
      describe: k => SAY[k],
    });
    return {
      group: "metaphor",
      notes: "What: One Powers-of-Ten pull-back. A Copilot drill on one pull request (an agent is a power tool) becomes one station on a line of machine tools (an agentic workflow), and that line becomes one lit window of a factory that ships reviewed pull requests (many workflows make a factory). Conceptual picture, no data.\nWhy: End the talk on a single image the audience can sketch: stop holding the tool yourself and build the place that runs it, with a person still merging what comes out.\nWhen: The very last slide, right after the evidence band. Press Next twice to pull the camera back, then close with the question: can I automate a part of this?",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, DUR - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
