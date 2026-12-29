// Band opener for "The Steady Factory". One sketchable image: two identical tanks of the same 21 pull requests, from the
// same agents, over two identical funnels whose narrow necks are the same reviewers. Only the release rate differs. Left,
// the tank floor slides away: the neck wedges, the funnel heaps up and the rest spills. Right, a tap lets one through a day, and
// 14 wait in the tank. Conceptual picture, no data, labelled so. Step 0 sets up both sides and asks the band's question;
// step 1 drops the burst; step 2 opens the tap and answers. Tile motion runs on the deck clock (`tick`) as a finite
// tween; reduced motion and stills jump to each step's end state.
window.CracktroDeck.slide({
  id: "the-steady-factory",
  scope: true,
  css: `
    .s-sf-h { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 104px; margin: 0; font-size: 76px; line-height: 1.04; }
    .s-sf-h > span { display: block; line-height: 1.12; }
    .s-sf-em, .s-sf-q { transition: opacity .5s ease; }
    .s-sf-h.s-sf-q { top: calc(104px + 1.12em); line-height: 1.12; color: var(--u-ink-2); }
    .s-sf-em { opacity: 0; }
    .s-sf-ans .s-sf-q { opacity: 0; } .s-sf-ans .s-sf-em { opacity: 1; }
    .s-sf-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
    .s-sf-fun { fill: none; stroke: var(--u-ink); stroke-width: 6; stroke-linejoin: round; stroke-linecap: round; }
    .s-sf-ground { stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; }
    .s-sf-tag { position: absolute; right: var(--u-mx); top: 40px; }
    .s-sf-tank { fill: none; stroke: var(--u-ink); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
    .s-sf-door { transition: transform .35s ease-in; }
    .s-sf-burst .s-sf-door { transform: scaleX(.12); }
    .s-sf-valve { fill: var(--u-blue); stroke: var(--u-ink); stroke-width: 3; transition: transform .6s ease; transform-box: fill-box; transform-origin: left; }
    .s-sf-open .s-sf-valve { transform: translateX(64px); }
    .s-sf-slot { fill: none; stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 6; }
    .s-sf-tile rect { stroke: var(--u-ink); stroke-width: 3; fill: var(--u-canvas); }
    .s-sf-tile g { fill: var(--u-ink-3); }
    .s-sf-tile .s-sf-ok rect { fill: var(--u-green-1); }
    .s-sf-tile .s-sf-ok g { fill: var(--u-green-ink); }
    .s-sf-tile .s-sf-bad rect { fill: var(--u-pink-lt); stroke: var(--u-pink-ink); }
    .s-sf-tile .s-sf-bad g { fill: var(--u-pink-ink); }
    .s-sf-few g { fill: var(--u-ink); }
    .s-sf-ppl g { fill: var(--u-ink-2); }
    .s-sf-k { font: 400 36px/1 var(--display); letter-spacing: -.01em; fill: var(--u-ink); }
    .s-sf-t { font: 400 36px/1 var(--sans); fill: var(--u-ink); }
    .s-sf-d { font: 400 24px/1 var(--mono); letter-spacing: .02em; fill: var(--u-green-ink); }
    .s-sf-pk { fill: var(--u-pink-ink); } .s-sf-gr { fill: var(--u-green-ink); }
    .s-sf-k, .s-sf-t, .s-sf-d { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; stroke-linejoin: round; }
    .s-sf-x { opacity: 0; transition: opacity .45s ease; }
    .s-sf-burst .s-sf-x1, .s-sf-open .s-sf-x2 { opacity: 1; }
    .s-sf-burst .s-sf-x1, .s-sf-burst .s-sf-pre1 { transition-delay: .75s; }
    .s-sf-burst .s-sf-pre1, .s-sf-open .s-sf-pre2 { opacity: 0; }
    .s-sf-pre1, .s-sf-pre2 { transition: opacity .45s ease; }
    .still .s-sf-svg *, .motion-off .s-sf-svg *, .still .s-sf-h *, .motion-off .s-sf-h *,
    .still .s-sf-q, .motion-off .s-sf-q, .still .s-sf-valve, .still .s-sf-door, .still .s-sf-x, .still .s-sf-pre1, .still .s-sf-pre2 { transition: none !important; }
    @media (prefers-reduced-motion: reduce) { .s-sf-svg *, .s-sf-h, .s-sf-h * { transition: none !important; animation: none !important; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const D = window.CracktroDeck, aw = D.aw;
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

    // Two identical funnels: rim at y RIM (half-width RW), neck at y NECK (half-width NW), tube to y TUBE.
    const L = 560, R = 1360, RIM = 572, RW = 205, NECK = 764, NW = 40, TUBE = 822, FLOOR = 962, SLOT_Y = 884;
    const TOTAL = 21, COLS = 7, SCALE = 1.25, PX = 60, PY = 54, TANK = { y: 352, h: 174, w: 440 };
    const funnel = cx => s("path", { class: "s-sf-fun",
      d: `M${cx - RW} ${RIM} L${cx - NW} ${NECK} L${cx - NW} ${TUBE} M${cx + RW} ${RIM} L${cx + NW} ${NECK} L${cx + NW} ${TUBE}` });
    const SLOTS = 7, PITCH = 64;
    const slotX = (cx, i) => cx - (SLOTS - 1) * PITCH / 2 + i * PITCH;
    const slots = cx => s("g", {}, ...Array.from({ length: SLOTS }, (_, i) =>
      s("rect", { x: slotX(cx, i) - 29, y: SLOT_Y - 27, width: 58, height: 54, rx: 9, class: "s-sf-slot" })));
    // The same 21 pull requests wait in the same grid on both sides, bottom row first.
    const store = (cx, i) => [cx - (COLS - 1) * PX / 2 + (i % COLS) * PX, TANK.y + TANK.h - 34 - Math.floor(i / COLS) * PY];

    const tile = () => {
      const ok = s("g", { class: "s-sf-ok", opacity: 0 }, s("rect", { x: -22, y: -20, width: 44, height: 40, rx: 6 }), aw.icon("check", 0, 0, 24, null));
      const bad = s("g", { class: "s-sf-bad", opacity: 0 }, s("rect", { x: -22, y: -20, width: 44, height: 40, rx: 6 }), aw.icon("xCircle", 0, 0, 24, null));
      const g = s("g", { class: "s-sf-tile" }, s("rect", { x: -22, y: -20, width: 44, height: 40, rx: 6 }), aw.icon("pr", 0, 0, 24, null), ok, bad);
      return { g, ok, bad };
    };

    // ---- left: the burst. One tile ships, three wedge in the neck, eleven heap up behind them and six spill.
    const LT = [
      { x: slotX(L, 0), y: SLOT_Y, r: 0, kind: "ok" },
      { x: L - 25, y: NECK - 14, r: -38 }, { x: L + 25, y: NECK - 14, r: 34 }, { x: L, y: NECK - 62, r: 8 },
    ];
    for (const [y, n] of [[NECK - 112, 4], [NECK - 162, 5], [NECK - 212, 2]])
      for (let i = 0; i < n; i++) LT.push({ x: L - (n - 1) * 30 + i * 60 + (rnd() - .5) * 8, y: y + (rnd() - .5) * 6, r: (rnd() - .5) * 26 });
    // the overflow lands on the floor between the slots and the divider, so it stays on the burst side
    for (const side of [-1, 1])
      for (const [row, n] of [[0, 2], [1, 1]])
        for (let i = 0; i < n; i++)
          LT.push({ x: L + side * (268 + i * 64 + row * 32) + (rnd() - .5) * 8, y: FLOOR - 29 - row * 52, r: (rnd() - .5) * 40, kind: "bad", via: [L + side * (RW + 12), RIM - 26] });
    const left = LT.map((t, i) => ({ ...t, ...tile(), from: store(L, i), delay: Math.floor(i / COLS) * 130 + (i % COLS) * 24 }));

    // ---- right: the tap lets one through at a time. Seven land merged; the other fourteen stay in the tank.
    const SPOUT = [R, TANK.y + TANK.h - 34];
    const right = Array.from({ length: TOTAL }, (_, i) => ({ ...tile(), i, from: store(R, i) }));
    const tank = cx => s("path", { class: "s-sf-tank", d: `M${cx - TANK.w / 2} ${TANK.y + TANK.h} V${TANK.y} M${cx + TANK.w / 2} ${TANK.y} V${TANK.y + TANK.h}` });
    const doors = s("g", {}, ...[-1, 1].map(side => s("path", { class: "s-sf-tank s-sf-door", style: `transform-origin: ${L + side * TANK.w / 2}px ${TANK.y + TANK.h}px`,
      d: `M${L + side * TANK.w / 2} ${TANK.y + TANK.h} H${L}` })));
    const tap = s("g", {},
      s("path", { class: "s-sf-tank", d: `M${R - TANK.w / 2} ${TANK.y + TANK.h} H${R - 36} V${TANK.y + TANK.h + 26} M${R + 36} ${TANK.y + TANK.h + 26} V${TANK.y + TANK.h} H${R + TANK.w / 2}` }),
      s("rect", { x: R - 36, y: TANK.y + TANK.h + 4, width: 72, height: 16, rx: 6, class: "s-sf-valve" }));
    const agents = cx => s("g", { class: "s-sf-few" }, ...[0, 1, 2].map(i => aw.icon("copilot", cx - TANK.w / 2 - 52, TANK.y + 30 + i * 58, 50, null)));
    const ppl = cx => s("g", { class: "s-sf-ppl" }, aw.icon("person", cx + NW + 46, 794, 44, null), aw.icon("person", cx - NW - 46, 794, 44, null));
    const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

    const svg = s("svg", { class: "s-sf-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("line", { x1: 196, y1: FLOOR, x2: 1810, y2: FLOOR, class: "s-sf-ground" }),
      s("line", { x1: 960, y1: 330, x2: 960, y2: FLOOR + 40, class: "s-sf-slot" }),
      tx(L, 332, "s-sf-k", `Burst: ${TOTAL} pull requests at once`, "middle"),
      tx(R, 332, "s-sf-k", `Steady: ${TOTAL} pull requests, one a day`, "middle"),
      slots(L), slots(R), funnel(L), funnel(R), ppl(L), ppl(R), agents(L), agents(R), tank(L), tank(R), doors, tap,
      s("g", { class: "s-sf-x s-sf-x2" }, ...days.map((d, i) => tx(slotX(R, i), SLOT_Y + 57, "s-sf-d", d, "middle"))),
      ...left.map(t => t.g), ...right.map(t => t.g),
      tx(L + NW + 82, 806, "s-sf-t s-sf-pre1", "Your reviewers"),
      s("g", { class: "s-sf-x s-sf-x1" }, tx(L + NW + 82, 806, "s-sf-t s-sf-pk", "Jammed")),
      tx(R + NW + 82, 806, "s-sf-t s-sf-pre2", "Same reviewers"),
      s("g", { class: "s-sf-x s-sf-x2" }, tx(R + NW + 82, 806, "s-sf-t s-sf-gr", "Keeping up")),
      s("g", { class: "s-sf-x s-sf-x1" }, tx(L, 1002, "s-sf-k s-sf-pk", "Spilled: stale, conflicting, unread", "middle")),
      s("g", { class: "s-sf-x s-sf-x2" }, tx(R, 1002, "s-sf-k s-sf-gr", "Merged, one a day", "middle")));

    const root = frame("u-process s-sf", eyebrow("Bursts to subscriptions"),
      h("span", { class: "u-pill s-sf-tag" }, "Conceptual, not measured"),
      h("h2", { class: "u-h s-sf-h" }, h("span", {}, "Bursts can jam the review queue."), " ",
        h("span", { class: "u-em s-sf-em" }, "A steady tap ships every day.")),
      // the opening question sits over the second heading line, outside the h2, so the heading itself stays the claim
      h("p", { class: "u-h s-sf-h s-sf-q" }, "Why run agents slow and steady?"),
      svg);

    const ease = u => u * u;
    const lerp = (a, b, u) => a + (b - a) * u;
    const put = (t, x, y, r) => {
      t.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${SCALE})`);
    };
    const FALL = 760, DRIP = 700, D0 = 260, D1 = 460, D2 = 260, D3 = 380, SETTLE = 420;
    const LEFT_END = left[left.length - 1].delay + FALL, RIGHT_END = (SLOTS - 1) * DRIP + D0 + D1 + D2 + D3 + SETTLE;
    let step = 0, now = 0, tL = -Infinity, tR = -Infinity;
    const draw = () => {
      const eL = step >= 1 ? now - tL : -1;
      for (const t of left) {
        const u = eL < 0 ? 0 : Math.max(0, Math.min(1, (eL - t.delay) / FALL));
        let x, y;
        if (t.via) {
          const a = Math.min(1, u * 1.6), b = Math.max(0, (u - .62) / .38);
          x = b > 0 ? lerp(t.via[0], t.x, b) : lerp(t.from[0], t.via[0], ease(a));
          y = b > 0 ? lerp(t.via[1], t.y, ease(b)) : lerp(t.from[1], t.via[1], ease(a));
        } else if (t.kind === "ok") {
          const a = Math.min(1, u * 1.5), b = Math.max(0, (u - .66) / .34);
          x = b > 0 ? lerp(L, t.x, b) : lerp(t.from[0], L, a); y = b > 0 ? lerp(TUBE, t.y, b) : lerp(t.from[1], TUBE, ease(a));
        } else { x = lerp(t.from[0], t.x, u); y = lerp(t.from[1], t.y, ease(u)); }
        put(t, x, y, t.r * u);
        t.ok.setAttribute("opacity", t.kind === "ok" && u >= 1 ? 1 : 0);
        t.bad.setAttribute("opacity", t.kind === "bad" && u >= 1 ? 1 : 0);
      }
      const eR = step >= 2 ? now - tR : -1;
      const drop = Math.max(0, Math.min(1, (eR - SLOTS * DRIP) / SETTLE));
      for (const t of right) {
        if (t.i >= SLOTS) { put(t, t.from[0], t.from[1] + PY * ease(drop), 0); continue; }
        const e = eR - t.i * DRIP;
        let [x, y] = t.from;
        if (e > 0) {
          const a = e - D0, b = a - D1, c = b - D2;
          if (a < 0) x = lerp(t.from[0], SPOUT[0], e / D0);
          else if (b < 0) { x = R; y = lerp(SPOUT[1], NECK - 22, ease(a / D1)); }
          else if (c < 0) { x = R; y = lerp(NECK - 22, TUBE + 10, b / D2); }
          else { const u = Math.min(1, c / D3); x = lerp(R, slotX(R, t.i), u); y = lerp(TUBE + 10, SLOT_Y, u); }
        }
        put(t, x, y, 0);
        t.ok.setAttribute("opacity", e >= D0 + D1 + D2 ? 1 : 0);
      }
    };
    const show = (k, instant) => {
      const prev = step;
      step = k; now = D.now();
      if (k >= 1 && (prev < 1 || instant)) tL = instant ? -Infinity : now;
      if (k >= 2 && (prev < 2 || instant)) tR = instant ? -Infinity : now;
      if (instant) { if (k >= 1) tL = now - LEFT_END - 1; if (k >= 2) tR = now - RIGHT_END - 1; }
      root.classList.toggle("s-sf-burst", k >= 1);
      root.classList.toggle("s-sf-open", k >= 2);
      root.classList.toggle("s-sf-ans", k >= 2);
      draw();
    };

    const SAY = [
      "Tagged conceptual, not measured. Two sides start the same: three Copilot agents, a tank of 21 pull requests, a funnel whose narrow neck is the same reviewers, and seven empty slots. Left is labelled Burst: 21 pull requests at once; right, Steady: 21 pull requests, one a day. Only the release rate differs. The heading asks why run agents slow and steady.",
      "The floor of the left tank slides open and all 21 pull requests fall at once. Tiles wedge crosswise in the neck, marked Jammed; more heap up behind them, and six spill onto the floor as pink tiles: stale, conflicting, unread. One pull request got through and sits merged in the first slot.",
      "The blue tap on the right tank opens and lets one pull request through at a time. Each slides through the neck, marked Keeping up, and lands green in the next slot, Monday through Sunday: seven merged. The other fourteen wait in the tank. The heading answers: bursts can jam the review queue; a steady tap ships every day.",
    ];
    const st = stepper(2, {
      el: root,
      onStep: (k, n, o) => show(k, o.instant || D.reducedMotion() || (k === 0 && o.direction > 0) || (k === n && o.direction < 0)),
      describe: k => SAY[k],
    });
    return {
      group: "steady",
      notes: "What: Same agents, same 21 pull requests, same reviewers at the neck; only the release rate differs. In this picture, released at once, the neck jams, some spill and one ships. Released one a day, seven land merged in a week and fourteen wait their turn in the tank. Conceptual picture, not measured: the counts are drawing choices, and one against seven assumes conflicts and rework slow the burst.\nWhy: Open the band with its claim: a burst can overload review, so meter agents to what the team can absorb instead of unleashing a swarm.\nWhen: Opens The Steady Factory band, before steady throughput. Press Next twice: drop the burst, then open the tap.",
      el: root,
      ...st,
      remaining() {
        const l = step >= 1 ? Math.max(0, LEFT_END - (now - tL)) : 0, r = step >= 2 ? Math.max(0, RIGHT_END - (now - tR)) : 0;
        return Math.max(l, r);
      },
      tick(t) { now = t; draw(); },
    };
  },
});
