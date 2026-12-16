// Definition: a software factory is a loop of human and agent stations. A person states intent, agents draft and
// check, a person reviews, and the work goes round again. Pure SVG and CSS; the token stops under motion-off and
// prefers-reduced-motion.
window.CracktroDeck.slide({
  id: "factory-definition",
  scope: true,
  css: `
    .s-factory-definition .u-h { margin-top: 120px; }
    .s-factory-definition .u-h > span { display: block; }
    .s-def-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; pointer-events: none; }
    .s-def-svg text { font: 400 22px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-def-belt { fill: none; stroke: var(--u-ink-3); stroke-width: 4; stroke-dasharray: 10 12; }
    .s-def-token { fill: none; stroke: var(--u-green); stroke-width: 12; stroke-linecap: round; }
    .s-def-arrow { fill: var(--u-ink-3); }
    .s-def-card { fill: var(--u-canvas); stroke: var(--u-c); stroke-width: 4; }
    .s-def-ic { fill: var(--u-c); }
    .s-def-human { --u-c: var(--u-purple); } .s-def-agent { --u-c: var(--u-blue); }
    .s-def-key { fill: var(--u-c); }
    .active .s-def-station { animation: rise .8s cubic-bezier(.2,.9,.2,1) both calc(var(--n) * 160ms + .2s); }
    .active .s-def-belt { animation: s-def-belt 1.2s linear infinite; }
    .active .s-def-token { animation: s-def-token 8s linear infinite; }
    .motion-off .active .s-def-station, .motion-off .active .s-def-belt, .motion-off .active .s-def-token { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      .active .s-def-station, .active .s-def-belt, .active .s-def-token { animation: none; }
    }
    @keyframes s-def-belt { to { stroke-dashoffset: -44; } }
    @keyframes s-def-token { to { stroke-dashoffset: calc(-1 * var(--len)); } }
  `,
  build: ({ h, s, eyebrow, frame }) => {
    const aw = window.CracktroDeck.aw;
    // A stadium-shaped belt, clockwise from the top-left straight: across the top, down the right end, back along
    // the bottom and up the left end.
    const L = 1220, R = 1660, T = 660, B = 900, RAD = (B - T) / 2;
    const LEN = Math.round(2 * (R - L) + 2 * Math.PI * RAD);
    const loop = `M${L} ${T} H${R} A${RAD} ${RAD} 0 0 1 ${R} ${B} H${L} A${RAD} ${RAD} 0 0 1 ${L} ${T} Z`;
    // [label, role, x, y, label above?]: people set intent and review; agents draft and check in between.
    const STATIONS = [
      ["Intent", "human", 1300, T, true], ["Draft", "agent", 1580, T, true],
      ["Check", "agent", 1580, B, false], ["Review", "human", 1300, B, false],
    ];
    const station = ([label, role, x, y, above], n) => s("g", { class: `s-def-station s-def-${role}`, style: `--n: ${n}` },
      s("rect", { class: "s-def-card", x: x - 60, y: y - 50, width: 120, height: 100, rx: 16 }),
      s("g", { class: "s-def-ic" }, aw.icon(role === "human" ? "person" : "copilot", x, y, 52, null)),
      s("text", { x, y: above ? y - 74 : y + 96, "text-anchor": "middle" }, label));
    const arrow = (x, y, up) => s("path", { class: "s-def-arrow",
      d: up ? `M${x - 14} ${y + 10} L${x} ${y - 12} L${x + 14} ${y + 10} Z` : `M${x - 14} ${y - 10} L${x} ${y + 12} L${x + 14} ${y - 10} Z` });
    const key = (x, role, label) => s("g", { class: `s-def-${role}` },
      s("rect", { class: "s-def-key", x, y: (T + B) / 2 - 9, width: 18, height: 18, rx: 4 }),
      s("text", { x: x + 30, y: (T + B) / 2 + 8 }, label));
    const art = s("svg", { class: "s-def-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("path", { class: "s-def-belt", d: loop }),
      s("path", { class: "s-def-token", d: loop, style: `--len: ${LEN}px`, "stroke-dasharray": `56 ${LEN - 56}` }),
      arrow(R + RAD, (T + B) / 2, false), arrow(L - RAD, (T + B) / 2, true),
      key(1306, "human", "Human"), key(1486, "agent", "Agent"),
      ...STATIONS.map(station));
    return {
      group: "definition",
      notes: "What: A software factory is made of human agent processes.\nWhy: The factory is the process people and agents participate in, not just an individual tool: people set intent and review, agents draft and check, and the work loops.\nWhen: Define the factory after the Agents are Power Tools band, before showing how to transform an existing process.",
      el: frame("u-process s-factory-definition", eyebrow("Definition"),
        h("h2", { class: "u-h" },
          h("span", {}, "A software factory is"), " ",
          h("span", { class: "u-em" }, "made of human agent processes.")),
        art),
    };
  },
});
