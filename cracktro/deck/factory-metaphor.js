// Closing metaphor in three growing scenes: a Copilot power drill, a line of Copilot machine tools working pull
// requests along a belt, and a factory whose windows are production lines. Pure SVG and CSS loops; motion stops
// under motion-off and prefers-reduced-motion.
window.CracktroDeck.slide({
  id: "factory-metaphor",
  scope: true,
  css: `
    .s-fm-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
    .s-fm-svg text { font: 400 20px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-fm-ink { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
    .s-fm-dk { fill: var(--u-ink); }
    .s-fm-g { fill: var(--u-green); } .s-fm-b { fill: var(--u-blue); }
    .s-fm-ground { stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; }
    .s-fm-arrow { fill: none; stroke: var(--u-ink-3); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round;
      stroke-dasharray: 10 12; }
    .s-fm-belt { fill: none; stroke: var(--u-ink); stroke-width: 4; stroke-dasharray: 14 10; }
    .s-fm-spark { stroke: var(--u-mustard); stroke-width: 5; stroke-linecap: round; }
    .s-fm-flute { stroke: var(--u-canvas); stroke-width: 4; stroke-dasharray: 6 8; }
    .s-fm-win { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
    .s-fm-smoke { fill: var(--u-muted); opacity: 0; transform-box: fill-box; transform-origin: center; }
    .s-fm-item rect { stroke: var(--u-ink); stroke-width: 3; fill: var(--u-canvas); }
    .s-fm-item g { fill: var(--u-ink-3); }

    .s-fm-head { position: absolute; left: var(--u-mx); top: 96px; }
    .s-fm-head .u-h { font-size: 92px; }
    .s-fm-head .u-lede { margin-top: 6px; }
    .s-fm-col { position: absolute; top: 742px; width: 520px; margin: 0; }
    .s-fm-n { margin: 0 0 18px; font: 400 22px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase;
      color: var(--u-ink-3); }
    .s-fm-t { margin: 0; font: 400 56px/1.08 var(--display); font-variation-settings: "wght" 400, "wdth" var(--u-dwdth);
      letter-spacing: -0.03em; color: var(--u-ink); text-wrap: balance; }

    .active .s-fm-stage { animation: rise .8s cubic-bezier(.2,.9,.2,1) both calc(var(--n) * 700ms + .15s); }
    .active .s-fm-arrow { animation: s-fm-flow 1.2s linear infinite; }
    .active .s-fm-drill { animation: s-fm-buzz .12s linear infinite; }
    .active .s-fm-flute { animation: s-fm-flow .25s linear infinite; }
    .active .s-fm-spark { animation: s-fm-blink .3s steps(2) infinite; }
    .active .s-fm-belt { animation: s-fm-belt 1s linear infinite; }
    .active .s-fm-press { animation: s-fm-press 1.6s ease-in-out infinite; animation-delay: calc(var(--d) * -530ms); }
    .active .s-fm-item { animation: s-fm-move 6s linear infinite; animation-delay: calc(var(--d) * -1.5s); }
    .active .s-fm-item rect { animation: s-fm-done 6s linear infinite; animation-delay: calc(var(--d) * -1.5s); }
    .active .s-fm-win { animation: s-fm-lit 2.4s linear infinite; animation-delay: calc(var(--d) * 200ms - var(--r) * 700ms); }
    .active .s-fm-smoke { animation: s-fm-smoke 3.6s ease-out infinite; animation-delay: calc(var(--d) * -1.2s); }
    .motion-off .active .s-fm-svg *, .motion-off .active .s-fm-stage { animation: none; }
    @media (prefers-reduced-motion: reduce) { .active .s-fm-svg *, .active .s-fm-stage { animation: none; } }
    .motion-off .s-fm-smoke { opacity: .7; }
    .motion-off .s-fm-item { transform: translateX(calc(var(--d) * 120px)); }
    @media (prefers-reduced-motion: reduce) {
      .s-fm-smoke { opacity: .7; }
      .s-fm-item { transform: translateX(calc(var(--d) * 120px)); }
    }

    @keyframes s-fm-flow { to { stroke-dashoffset: -44; } }
    @keyframes s-fm-belt { to { stroke-dashoffset: -24; } }
    @keyframes s-fm-buzz { 25% { transform: translate(1px, -1px); } 75% { transform: translate(-1px, 1px); } }
    @keyframes s-fm-blink { 50% { opacity: 0; } }
    @keyframes s-fm-press { 0%, 30% { transform: none; } 50%, 60% { transform: translateY(30px); } 85%, 100% { transform: none; } }
    @keyframes s-fm-move { from { transform: translateX(0); } to { transform: translateX(480px); } }
    @keyframes s-fm-done { 0%, 22% { fill: var(--u-canvas); } 30%, 55% { fill: #e6efff; } 63%, 100% { fill: #dcf5e3; } }
    @keyframes s-fm-lit { 0%, 100% { fill: var(--u-canvas); } 12%, 40% { fill: var(--u-green-2); } }
    @keyframes s-fm-smoke { 0% { opacity: 0; transform: translateY(0) scale(.5); }
      20% { opacity: .8; } 100% { opacity: 0; transform: translateY(-120px) translateX(30px) scale(1.6); } }
  `,
  build: ({ h, s, eyebrow, frame }) => {
    const aw = window.CracktroDeck.aw;
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const stage = (n, ...kids) => s("g", { class: "s-fm-stage", style: `--n: ${n}` }, ...kids);
    const label = (x, y, text) => s("text", { x, y, "text-anchor": "middle" }, text);
    const GROUND = 676;

    // 01 · a cordless drill with a Copilot badge: one agent, one powerful tool in a person's hand
    const drill = stage(0,
      s("line", { x1: 90, y1: GROUND, x2: 600, y2: GROUND, class: "s-fm-ground" }),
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
      s("line", { x1: 588, y1: 442, x2: 612, y2: 442, class: "s-fm-spark" }),
      s("line", { x1: 584, y1: 424, x2: 602, y2: 404, class: "s-fm-spark" }),
      s("line", { x1: 584, y1: 460, x2: 602, y2: 480, class: "s-fm-spark" }),
      label(345, 300, "One agent"));

    // 02 · three Copilot machine tools along a belt; pull requests ripen from raw to reviewed as they pass
    const STATIONS = [["Triage", 790], ["Code", 960], ["Review", 1130]];
    const items = [0, 1, 2, 3].map(d => s("g", { class: "s-fm-item", style: `--d: ${d}` },
      s("rect", { x: 676, y: 584, width: 44, height: 40, rx: 6 }),
      aw.icon("pr", 698, 604, 24, null)));
    const line = stage(1,
      s("line", { x1: 690, y1: GROUND, x2: 1230, y2: GROUND, class: "s-fm-ground" }),
      ...STATIONS.map(([name, x], d) => s("g", {},
        s("rect", { x: x - 18, y: 352, width: 36, height: 60, class: "s-fm-dk" }),
        s("g", { class: "s-fm-press", style: `--d: ${d}` },
          s("rect", { x: x - 6, y: 470, width: 12, height: 60, class: "s-fm-dk" }),
          s("path", { d: `M${x - 16} 530 L${x + 16} 530 L${x} 552 Z`, class: "s-fm-dk" })),
        s("rect", { x: x - 66, y: 400, width: 132, height: 86, rx: 14, class: "s-fm-ink" }),
        icon("copilot", x, 443, 52, d === 2 ? "s-fm-g" : "s-fm-b"),
        label(x, 330, name))),
      s("rect", { x: 680, y: 624, width: 560, height: 36, rx: 18, class: "s-fm-ink" }),
      s("line", { x1: 700, y1: 642, x2: 1220, y2: 642, class: "s-fm-belt" }),
      s("svg", { x: 676, y: 560, width: 568, height: 80, overflow: "hidden", viewBox: "676 560 568 80" }, ...items),
      s("rect", { x: 696, y: 660, width: 14, height: 16, class: "s-fm-dk" }),
      s("rect", { x: 1210, y: 660, width: 14, height: 16, class: "s-fm-dk" }));

    // 03 · a sawtooth-roofed factory; each lit window row is one production line running left to right
    const ROWS = 3, COLS = 6, FX = 1340, FW = 480;
    const windows = [];
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++)
      windows.push(s("rect", { x: FX + 40 + c * 70, y: 484 + r * 44, width: 48, height: 28, rx: 4,
        class: "s-fm-win", style: `--d: ${c}; --r: ${r}` }));
    const smoke = (x, d) => s("circle", { cx: x, cy: 296, r: 20, class: "s-fm-smoke", style: `--d: ${d}` });
    const factory = stage(2,
      s("line", { x1: 1300, y1: GROUND, x2: 1860, y2: GROUND, class: "s-fm-ground" }),
      smoke(1708, 0), smoke(1708, 1), smoke(1708, 2), smoke(1784, 0.5), smoke(1784, 1.5), smoke(1784, 2.5),
      s("rect", { x: 1688, y: 316, width: 40, height: 140, class: "s-fm-ink" }),
      s("rect", { x: 1764, y: 336, width: 40, height: 120, class: "s-fm-ink" }),
      s("path", { d: `M${FX} 676 L${FX} 466 L${FX} 386 L${FX + 160} 466 L${FX + 160} 386 L${FX + 320} 466 ` +
        `L${FX + 320} 386 L${FX + FW} 466 L${FX + FW} 676 Z`, class: "s-fm-ink" }),
      s("line", { x1: FX, y1: 466, x2: FX + FW, y2: 466, class: "s-fm-ground" }),
      ...windows,
      s("rect", { x: FX + FW / 2 - 50, y: 618, width: 100, height: 58, rx: 6, class: "s-fm-dk" }),
      icon("copilot", FX + FW / 2, 648, 36, "s-fm-g"),
      label(FX + FW / 2, 300, "Many processes"));

    const arrow = x => s("path", { d: `M${x} 520 L${x + 60} 520 M${x + 44} 502 L${x + 62} 520 L${x + 44} 538`, class: "s-fm-arrow" });
    const col = (n, left, num, plain, em) => h("div", { class: "s-fm-col s-fm-stage", style: `left: ${left}px; --n: ${n}` },
      h("p", { class: "s-fm-n" }, num),
      h("h2", { class: "s-fm-t" }, plain, " ", h("span", { class: "u-em" }, em)));

    return {
      group: "metaphor",
      notes: "What: The factory metaphor in three growing pictures: agents are power tools; agentic workflows are processes using machine tools; processes make factories.\nWhy: Leave the audience with one image that scales from a single agent to a whole factory.\nWhen: The very last slide, right after the evidence band; let the pictures play while you take questions.",
      el: frame("s-fm", eyebrow("The metaphor"),
        h("div", { class: "s-fm-head" },
          h("h2", { class: "u-h" }, "The factory ", h("span", { class: "u-em" }, "mindset")),
          h("p", { class: "u-lede" }, "can I automate a part of this?")),
        s("svg", { class: "s-fm-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
          drill, line, factory,
          stage(0.5, arrow(612)), stage(1.5, arrow(1240))),
        col(0, 90, "01 · Tool", "Agents are", "power tools."),
        col(1, 700, "02 · Process", "Agentic workflows are", "processes using machine tools."),
        col(2, 1320, "03 · Factory", "Processes", "make factories.")),
    };
  },
});
