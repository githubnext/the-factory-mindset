// Definition: a software factory is a production line where humans sit at the decisions and agents work the middle.
// A person drops an intent card on the belt, two agent arms draft and check it, a human inspector stamps it reviewed
// and the feature rolls off onto the shipped stack. The belt indexes on the deck clock (tick); reduced motion and
// still() jump to each step's held frame.
window.CracktroDeck.slide({
  id: "factory-definition",
  scope: true,
  css: `
    .s-factory-definition .u-h { position: absolute; left: var(--u-mx); top: 104px; margin: 0; font-size: 84px; line-height: 1.08; }
    .s-factory-definition .u-h > span { display: block; }
    .s-def-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; }
    .s-def-svg text { font: 400 24px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; fill: var(--u-ink-2); }
    .s-def-human { --u-c: var(--u-purple); } .s-def-agent { --u-c: var(--u-blue); } .s-def-done { --u-c: var(--u-green); }
    .s-def-body { fill: var(--u-c); }
    .s-def-limb { fill: none; stroke: var(--u-c); stroke-width: 26; stroke-linecap: round; }
    .s-def-belt { fill: var(--u-ink-2); }
    .s-def-tread { fill: none; stroke: var(--u-canvas); stroke-width: 4; stroke-dasharray: 18 22; opacity: .55; }
    .s-def-roller { fill: var(--u-canvas); opacity: .5; }
    .s-def-beam, .s-def-floor { fill: var(--u-ink-3); }
    .s-def-carriage { fill: var(--u-ink-2); }
    .s-def-rod { fill: var(--u-ink-3); }
    .s-def-head { fill: var(--u-canvas); stroke: var(--u-c); stroke-width: 6; }
    .s-def-ic { fill: var(--u-c); }
    .s-def-stamp { fill: var(--u-ink-2); }
    .s-def-stamp-pad { fill: var(--u-green); }
    .s-def-svg text.s-def-tag { font-size: 26px; fill: var(--u-ink); }
    .s-def-brace { fill: none; stroke: var(--u-c); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
    .s-def-svg text.s-def-who { font-size: 24px; fill: var(--u-c); }
    .s-def-human .s-def-who, .s-def-human.s-def-who { fill: var(--u-purple-ink); }
    .s-def-agent .s-def-who, .s-def-agent.s-def-who { fill: var(--u-blue-ink); }
    .s-def-box > rect.s-def-card { fill: var(--u-canvas); stroke: var(--u-c); stroke-width: 5; }
    .s-def-svg .s-def-box text { font-size: 19px; fill: var(--u-ink); }
    .s-def-note { fill: var(--u-muted); }
    .s-def-code { fill: var(--u-blue); }
    .s-def-badge { fill: var(--u-green); }
    .s-def-tick { fill: none; stroke: var(--u-canvas); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
    .s-def-seal rect { fill: var(--u-canvas); stroke: var(--u-green); stroke-width: 4; }
    .s-def-svg .s-def-seal text { font-size: 18px; font-weight: 700; fill: var(--u-green-ink); letter-spacing: .1em; }
    .s-def-box .s-def-st1, .s-def-box .s-def-st2, .s-def-box .s-def-st3 { display: none; }
    .s-def-box[data-st="1"] .s-def-st1, .s-def-box[data-st="2"] .s-def-st1, .s-def-box[data-st="3"] .s-def-st1,
    .s-def-box[data-st="2"] .s-def-st2, .s-def-box[data-st="3"] .s-def-st2, .s-def-box[data-st="3"] .s-def-st3 { display: inline; }
    .s-def-box[data-st="0"] { --u-c: var(--u-purple); } .s-def-box[data-st="1"], .s-def-box[data-st="2"] { --u-c: var(--u-blue); }
    .s-def-box[data-st="3"] { --u-c: var(--u-green); }
    .s-def-box[data-st="1"] .s-def-st0, .s-def-box[data-st="2"] .s-def-st0, .s-def-box[data-st="3"] .s-def-st0 { display: none; }
    .s-def-part > * { transition: opacity .6s; }
    .s-def-part.is-off > :not(.s-def-tag) { opacity: .22; }
    .s-def-svg [data-reveal] { transition: opacity .6s; }
    .s-def-svg [data-reveal].is-off { opacity: 0; }
    .s-def-still .s-def-part > *, .s-def-still [data-reveal] { transition: none; }
    @media (prefers-reduced-motion: reduce) { .s-def-part > *, .s-def-svg [data-reveal] { transition: none; } }
  `,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const aw = window.CracktroDeck.aw;
    const P = "s-def";
    // Station centres along the belt: the intent drop, two agent arms, the human inspector; then the shipped stack.
    const S = [400, 760, 1100, 1440];
    const TOP = 800; // belt surface
    const BW = 150, BH = 100;
    const PILE = 1790, FLOOR = 944;
    const C = 1500; // ms per index: move, then the stations act
    const MOVE = 0.42, ACT = 0.62;
    const U_END = [1, 3, 7]; // belt indexes completed at the end of each step
    const ease = x => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

    const person = (cx, y0, hand, extra) => s("g", { class: `${P}-human` },
      s("path", { class: `${P}-limb`, d: `M${cx + (hand[0] < cx ? -48 : 48)} ${y0 + 130} L${hand[0]} ${hand[1]}` }),
      s("path", { class: `${P}-body`, d: `M${cx - 78} ${TOP} V${y0 + 160} Q${cx - 78} ${y0 + 100} ${cx - 20} ${y0 + 100} H${cx + 20} Q${cx + 78} ${y0 + 100} ${cx + 78} ${y0 + 160} V${TOP} Z` }),
      s("circle", { class: `${P}-body`, cx, cy: y0 + 46, r: 42 }),
      extra);

    // The human inspector's rubber stamp: it rides on a group that dips onto the box at station 3.
    const stamp = s("g", { class: `${P}-stampg` },
      s("path", { class: `${P}-limb`, d: `M1540 595 L${S[3] + 16} 600` }),
      s("rect", { class: `${P}-stamp`, x: S[3] - 10, y: 586, width: 20, height: 46, rx: 6 }),
      s("circle", { class: `${P}-stamp`, cx: S[3], cy: 584, r: 16 }),
      s("rect", { class: `${P}-stamp`, x: S[3] - 54, y: 628, width: 108, height: 18, rx: 4 }),
      s("rect", { class: `${P}-stamp-pad`, x: S[3] - 50, y: 644, width: 100, height: 8, rx: 2 }));
    const left = s("g", { class: `${P}-part` },
      person(220, 470, [S[0] - 70, 640]),
      s("text", { class: `${P}-tag`, x: 220, y: 440, "text-anchor": "middle" }, "Intent"));
    const right = s("g", { class: `${P}-part` },
      s("g", { class: `${P}-human` },
        s("path", { class: `${P}-body`, d: `M${1610 - 78} ${TOP} V630 Q${1610 - 78} 570 ${1610 - 20} 570 H${1610 + 20} Q${1610 + 78} 570 ${1610 + 78} 630 V${TOP} Z` }),
        s("circle", { class: `${P}-body`, cx: 1610, cy: 516, r: 42 }),
        stamp),
      s("text", { class: `${P}-tag`, x: 1610, y: 440, "text-anchor": "middle" }, "Review"));

    const arm = (x, label) => {
      const head = s("g", {},
        s("rect", { class: `${P}-rod`, x: x - 9, y: 380, width: 18, height: 180 }),
        s("g", { class: `${P}-agent` },
          s("circle", { class: `${P}-head`, cx: x, cy: 604, r: 46 }),
          s("g", { class: `${P}-ic` }, aw.icon("copilot", x, 604, 52, null))),
        s("path", { class: `${P}-rod`, d: `M${x - 36} 646 h14 v14 h-14 Z M${x + 22} 646 h14 v14 h-14 Z` }));
      const g = s("g", { class: `${P}-part` }, head,
        s("rect", { class: `${P}-carriage`, x: x - 44, y: 394, width: 88, height: 60, rx: 10 }),
        s("text", { class: `${P}-tag`, x, y: 378, "text-anchor": "middle" }, label));
      return { g, head };
    };
    const arms = [arm(S[1], "Draft"), arm(S[2], "Check")];

    const brace = (x0, x1, role, label, n) => s("g", { class: `${P}-${role}`, "data-reveal": n },
      s("path", { class: `${P}-brace`, d: `M${x0} 884 v14 H${x1} v-14 M${(x0 + x1) / 2} 898 v12` }),
      s("text", { class: `${P}-who`, x: (x0 + x1) / 2, y: 944, "text-anchor": "middle" }, label));

    const treadLen = 1520;
    const tread = s("path", { class: `${P}-tread`, d: `M150 806 H1660` });
    const box = () => {
      const g = s("g", { class: `${P}-box`, "data-st": "0" },
        s("rect", { class: `${P}-card`, x: 0, y: 0, width: BW, height: BH, rx: 12 }),
        s("text", { class: `${P}-st0`, x: BW / 2, y: 32, "text-anchor": "middle" }, "intent"),
        s("rect", { class: `${P}-note ${P}-st0`, x: 25, y: 50, width: 100, height: 8, rx: 4 }),
        s("rect", { class: `${P}-note ${P}-st0`, x: 25, y: 68, width: 70, height: 8, rx: 4 }),
        s("text", { class: `${P}-st1`, x: BW / 2, y: 32, "text-anchor": "middle" }, "pr"),
        s("rect", { class: `${P}-code ${P}-st1`, x: 22, y: 48, width: 60, height: 8, rx: 4 }),
        s("rect", { class: `${P}-code ${P}-st1`, x: 40, y: 64, width: 84, height: 8, rx: 4 }),
        s("rect", { class: `${P}-code ${P}-st1`, x: 40, y: 80, width: 50, height: 8, rx: 4 }),
        s("g", { class: `${P}-st2` },
          s("circle", { class: `${P}-badge`, cx: BW - 6, cy: 6, r: 20 }),
          s("path", { class: `${P}-tick`, "data-cracktro-arrow": "ignore", d: `M${BW - 16} 6 l7 7 l13 -14` })),
        s("g", { class: `${P}-seal ${P}-st3`, transform: `rotate(-10 ${BW / 2} ${BH / 2 + 8})` },
          s("rect", { x: 8, y: 38, width: BW - 16, height: 40, rx: 6 }),
          s("text", { x: BW / 2, y: 65, "text-anchor": "middle" }, "reviewed")));
      return g;
    };
    const items = Array.from({ length: U_END[2] + 1 }, box);

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", role: "img", focusable: "false" },
      s("rect", { class: `${P}-beam`, x: 640, y: 412, width: 580, height: 20, rx: 6 }),
      left, right, arms[0].g, arms[1].g,
      ...items,
      s("rect", { class: `${P}-belt`, x: 150, y: TOP, width: 1510, height: 52, rx: 26 }),
      tread,
      ...Array.from({ length: 19 }, (_, i) => s("circle", { class: `${P}-roller`, cx: 186 + i * 80, cy: 828, r: 9 })),
      s("path", { class: `${P}-belt`, d: `M1652 812 L1712 ${FLOOR - 4} L1730 ${FLOOR - 12} L1676 806 Z` }),
      s("rect", { class: `${P}-floor`, x: 1700, y: FLOOR, width: 180, height: 8, rx: 4 }),
      s("text", { class: `${P}-tag`, x: PILE, y: FLOOR + 44, "text-anchor": "middle" }, "Shipped"),
      brace(S[0] - 110, S[0] + 110, "human", "Humans set intent", 0),
      brace(S[1] - 110, S[2] + 110, "agent", "Agents draft and check", 1),
      brace(S[3] - 110, S[3] + 110, "human", "Humans sign off", 2));
    const parts = [left, ...arms.map(a => a.g), right]; // lit from steps 0, 1, 1, 2
    const LIT = [0, 1, 1, 2];

    // Item j is dropped during index j. At belt time u (indexes), it sits at station pos = m - j - 1 + eased move,
    // and has been worked to stage m - j - 1 (+1 once the stations act in this index).
    const place = u => {
      const m = Math.floor(u), f = u - m;
      const e = ease(Math.min(1, f / MOVE));
      const acted = f >= ACT ? 1 : 0;
      items.forEach((g, j) => {
        if (j > m) { g.style.display = "none"; return; }
        g.style.display = "";
        const pos = m - j - 1 + e;
        const st = Math.max(0, Math.min(3, m - j - 1 + acted));
        g.dataset.st = String(st);
        let x, y, r = 0;
        if (pos <= 0) { // held over the belt, then dropped
          const k = pos + 1;
          x = S[0]; y = 640 + (TOP - 640) * k * k; r = -8 * (1 - k);
        } else if (pos <= 3) {
          const i = Math.floor(pos), k = pos - i;
          x = S[i] + (S[Math.min(3, i + 1)] - S[i]) * k; y = TOP;
        } else { // off the end, down the chute onto the shipped stack
          const k = Math.min(1, pos - 3);
          x = S[3] + (PILE - S[3]) * k;
          const slot = FLOOR - j * (BH + 4);
          y = k < 0.5 ? TOP - 60 * Math.sin(Math.PI * k) : TOP + (slot - TOP) * (k - 0.5) * 2 - 60 * Math.sin(Math.PI * k);
        }
        g.setAttribute("transform", `translate(${x - BW / 2} ${y - BH}) rotate(${r} ${BW / 2} ${BH / 2})`);
      });
      // a station acts only while an item has just arrived at it this index
      const dip = s3 => (f > MOVE && f < 0.85 && m - s3 >= 0 && m - s3 <= U_END[2] ? Math.sin(Math.PI * (f - MOVE) / (0.85 - MOVE)) : 0);
      arms.forEach((a, i) => a.head.setAttribute("transform", `translate(0 ${Math.round(46 * dip(i + 1))})`));
      stamp.setAttribute("transform", `translate(0 ${Math.round(50 * dip(3))})`);
      const moved = m - 1 + e;
      tread.style.strokeDashoffset = String(-((moved * 340) % 40));
    };

    const SAY = [
      "Humans set intent. A person drops an intent card onto a factory conveyor; two agent arms and a human inspector wait further down the line.",
      "Agents do the work in between. The belt indexes forward: the first agent arm turns the intent into a draft pull request and the second checks it, adding a green tick.",
      "Humans sign off. The inspector stamps each checked pull request reviewed and it rolls off the end onto a stack of shipped features while the next intents keep coming.",
    ];
    let step = 0, u0 = 0, u1 = U_END[0], t0 = 0;
    const reduced = () => window.CracktroDeck.reducedMotion();
    const show = k => {
      step = k;
      parts.forEach((p, i) => p.classList.toggle("is-off", LIT[i] > k));
      svg.querySelectorAll("[data-reveal]").forEach(n => n.classList.toggle("is-off", Number(n.dataset.reveal) > k));
      svg.setAttribute("aria-label", SAY.slice(0, k + 1).join(" "));
    };
    const root = frame(`u-process s-factory-definition`, eyebrow("Definition: the software factory"),
      h("h2", { class: "u-h" },
        h("span", {}, "Humans set intent and sign off;"), " ",
        h("span", { class: "u-em" }, "agents do the work in between.")),
      svg);
    const slideEl = root.firstChild;
    const jump = k => { show(k); u0 = u1 = U_END[k]; place(u1); slideEl.classList.add(`${P}-still`); };
    const run = k => {
      show(k);
      slideEl.classList.remove(`${P}-still`);
      u0 = k === 0 ? 0 : U_END[k - 1];
      u1 = U_END[k];
      if (k === 2) u1 = Math.min(U_END[2], u0 + Math.max(1, window.CracktroDeck.animationLoops()));
      t0 = window.CracktroDeck.now();
      if (reduced()) { u0 = u1; slideEl.classList.add(`${P}-still`); }
      place(u0);
    };
    const st = stepper(2, {
      el: slideEl,
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        if (via === "enter" && k === 0 || via === "next") run(k);
        else jump(k);
      },
      describe: k => SAY[k],
    });
    show(0); place(U_END[0]);
    return {
      group: "definition",
      notes: "What: A software factory is made of human agent processes: humans set intent and sign off, agents do the work in between. Illustrative line: real reviews also send work back.\nWhy: The factory is the process people and agents share, not a single tool; people stay accountable for intent and review.\nWhen: After the Agents are Power Tools band: let the intent drop, press → for the agent arms, → again for the review stamp and shipped stack, then advance to Transform your process.",
      el: root,
      ...st,
      tick() {
        if (u0 === u1) return;
        const u = Math.min(u1, u0 + (window.CracktroDeck.now() - t0) / C);
        place(u);
        if (u >= u1) u0 = u1;
      },
    };
  },
});
