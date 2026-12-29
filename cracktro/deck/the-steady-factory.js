// Band opener for "The Steady Factory". One sketchable image: two identical funnels whose narrow necks are the same
// team of reviewers. Left, a swarm of agents dumps a burst of pull requests at once: the neck wedges, the funnel heaps
// over and the overflow spills on the floor. Right, a scheduled tap drips one pull request at a time: each passes the
// neck and lands merged, a day at a time. Conceptual picture, no data. Step 0 sets up the two funnels and asks the band's
// question; step 1 drops the burst; step 2 opens the tap and answers. Tile motion runs on the deck clock (`tick`) as a
// finite tween; reduced motion and stills jump to each step's end state.
window.CracktroDeck.slide({
  id: "the-steady-factory",
  scope: true,
  css: `
    .s-sf-h { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 104px; margin: 0; font-size: 76px; line-height: 1.04; }
    .s-sf-h > span { display: block; line-height: 1.12; }
    .s-sf-l2 { display: grid !important; }
    .s-sf-l2 > span { grid-area: 1 / 1; transition: opacity .5s ease; }
    .s-sf-q { color: var(--u-ink-2); }
    .s-sf-em { opacity: 0; }
    .s-sf-ans .s-sf-q { opacity: 0; } .s-sf-ans .s-sf-em { opacity: 1; }
    .s-sf-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
    .s-sf-fun { fill: none; stroke: var(--u-ink); stroke-width: 6; stroke-linejoin: round; stroke-linecap: round; }
    .s-sf-ground { stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; }
    .s-sf-pipe { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
    .s-sf-valve { fill: var(--u-blue); stroke: var(--u-ink); stroke-width: 3; transition: transform .6s ease; transform-box: fill-box; transform-origin: center; }
    .s-sf-open .s-sf-valve { transform: rotate(90deg); }
    .s-sf-slot { fill: none; stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 6; }
    .s-sf-tile rect { stroke: var(--u-ink); stroke-width: 3; fill: var(--u-canvas); }
    .s-sf-tile g { fill: var(--u-ink-3); }
    .s-sf-tile .s-sf-ok rect { fill: var(--u-green-1); }
    .s-sf-tile .s-sf-ok g { fill: var(--u-green-ink); }
    .s-sf-tile .s-sf-bad rect { fill: var(--u-pink-lt); stroke: var(--u-pink-ink); }
    .s-sf-tile .s-sf-bad g { fill: var(--u-pink-ink); }
    .s-sf-swarm g { fill: var(--u-ink); }
    .s-sf-few g { fill: var(--u-ink); }
    .s-sf-ppl g { fill: var(--u-ink-2); }
    .s-sf-k { font: 400 24px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-sf-t { font: 400 30px/1 var(--sans); fill: var(--u-ink); }
    .s-sf-d { font: 400 20px/1 var(--mono); letter-spacing: .08em; fill: var(--u-green-ink); }
    .s-sf-pk { fill: var(--u-pink-ink); } .s-sf-gr { fill: var(--u-green-ink); }
    .s-sf-k, .s-sf-t, .s-sf-d { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; stroke-linejoin: round; }
    .s-sf-x { opacity: 0; transition: opacity .45s ease; }
    .s-sf-burst .s-sf-x1, .s-sf-open .s-sf-x2 { opacity: 1; }
    .s-sf-burst .s-sf-pre1, .s-sf-open .s-sf-pre2 { opacity: 0; }
    .s-sf-pre1, .s-sf-pre2 { transition: opacity .45s ease; }
    .still .s-sf-svg *, .motion-off .s-sf-svg *, .still .s-sf-h *, .motion-off .s-sf-h *,
    .still .s-sf-l2 > span, .still .s-sf-valve, .still .s-sf-x, .still .s-sf-pre1, .still .s-sf-pre2 { transition: none !important; }
    @media (prefers-reduced-motion: reduce) { .s-sf-svg *, .s-sf-h * { transition: none !important; animation: none !important; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const D = window.CracktroDeck, aw = D.aw;
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

    // Two identical funnels: rim at y RIM (half-width RW), neck at y NECK (half-width NW), tube to y TUBE.
    const L = 560, R = 1360, RIM = 540, RW = 230, NECK = 770, NW = 34, TUBE = 830, FLOOR = 962, SLOT_Y = 898;
    const hw = y => NW + (NECK - y) / (NECK - RIM) * (RW - NW);
    const funnel = cx => s("path", { class: "s-sf-fun",
      d: `M${cx - RW} ${RIM} L${cx - NW} ${NECK} L${cx - NW} ${TUBE} M${cx + RW} ${RIM} L${cx + NW} ${NECK} L${cx + NW} ${TUBE}` });
    const SLOTS = 7, PITCH = 56;
    const slotX = (cx, i) => cx - (SLOTS - 1) * PITCH / 2 + i * PITCH;
    const slots = cx => s("g", {}, ...Array.from({ length: SLOTS }, (_, i) =>
      s("rect", { x: slotX(cx, i) - 24, y: SLOT_Y - 22, width: 48, height: 44, rx: 8, class: "s-sf-slot" })));

    const tile = () => {
      const ok = s("g", { class: "s-sf-ok", opacity: 0 }, s("rect", { x: -22, y: -20, width: 44, height: 40, rx: 6 }), aw.icon("check", 0, 0, 24, null));
      const bad = s("g", { class: "s-sf-bad", opacity: 0 }, s("rect", { x: -22, y: -20, width: 44, height: 40, rx: 6 }), aw.icon("xCircle", 0, 0, 24, null));
      const g = s("g", { class: "s-sf-tile", opacity: 0 }, s("rect", { x: -22, y: -20, width: 44, height: 40, rx: 6 }), aw.icon("pr", 0, 0, 24, null), ok, bad);
      return { g, ok, bad };
    };

    // ---- left: the burst. Targets: one tile ships, three wedge in the neck, the rest heap up and spill.
    const swarmAt = Array.from({ length: 11 }, (_, i) => [L - 200 + (i % 6) * 80 + (i >= 6 ? 40 : 0), 384 + (i >= 6 ? 54 : 0)]);
    const swarm = s("g", { class: "s-sf-swarm" }, ...swarmAt.map(([x, y]) => aw.icon("copilot", x, y, 46, null)));
    const LT = [];
    LT.push({ x: slotX(L, 0), y: SLOT_Y, r: 0, kind: "ok" });
    LT.push({ x: L - 20, y: NECK - 14, r: -38 }, { x: L + 20, y: NECK - 14, r: 34 }, { x: L, y: NECK - 50, r: 8 });
    for (let y = NECK - 88; y >= RIM - 10; y -= 42) {
      const w = (y > RIM ? hw(y) : RW) - 28, n = Math.max(1, Math.floor(2 * w / 50) + 1);
      for (let i = 0; i < n; i++) LT.push({ x: L - (n - 1) * 25 + i * 50 + (rnd() - .5) * 10, y: y + (rnd() - .5) * 6, r: (rnd() - .5) * 30 });
    }
    for (const [y, n] of [[RIM - 48, 8]])
      for (let i = 0; i < n; i++) LT.push({ x: L - (n - 1) * 26 + i * 52, y: y + (rnd() - .5) * 8, r: (rnd() - .5) * 40 });
    // the overflow heaps on the floor between the slots and the divider, so it stays on the burst side
    for (const side of [-1, 1])
      for (const [row, n] of [[0, 3], [1, 3], [2, 2]])
        for (let i = 0; i < n; i++) {
          const x = L + side * (RW - 6 + i * 54 + (row === 2 ? 27 : 0)) + (rnd() - .5) * 10;
          LT.push({ x, y: FLOOR - 24 - row * 42 + (rnd() - .5) * 6, r: (rnd() - .5) * 50, kind: "bad", via: [L + side * (RW - 10), RIM - 30] });
        }
    const left = LT.map((t, i) => ({ ...t, ...tile(), from: swarmAt[i % swarmAt.length], delay: i * 32 }));

    // ---- right: the tap drips one PR at a time; seven land merged, one waits at the neck.
    const SPOUT = [R, 470];
    const right = Array.from({ length: SLOTS + 1 }, (_, i) => ({ ...tile(), i, last: i === SLOTS }));
    const pipe = s("g", {},
      s("path", { class: "s-sf-pipe", d: `M1840 404 H${R - 22} V470 H${R + 22} V448 H1840 Z` }),
      s("rect", { x: R + 70, y: 380, width: 16, height: 24, class: "s-sf-pipe" }),
      s("rect", { x: R + 46, y: 362, width: 64, height: 18, rx: 9, class: "s-sf-valve" }));
    const few = s("g", { class: "s-sf-few" }, ...[1620, 1700, 1780].map(x => aw.icon("copilot", x, 372, 46, null)));
    const ppl = cx => s("g", { class: "s-sf-ppl" }, aw.icon("person", cx + NW + 44, 800, 40, null), aw.icon("person", cx - NW - 44, 800, 40, null));
    const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

    const svg = s("svg", { class: "s-sf-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("line", { x1: 110, y1: FLOOR, x2: 1810, y2: FLOOR, class: "s-sf-ground" }),
      s("line", { x1: 960, y1: 330, x2: 960, y2: FLOOR + 40, class: "s-sf-slot" }),
      tx(L, 336, "s-sf-k", "Burst · a swarm, all at once", "middle"),
      tx(R, 336, "s-sf-k", "Steady · a few agents, daily", "middle"),
      slots(L), slots(R), funnel(L), funnel(R), ppl(L), ppl(R), swarm, few, pipe,
      s("g", { class: "s-sf-x s-sf-x2" }, ...days.map((d, i) => tx(slotX(R, i), SLOT_Y + 48, "s-sf-d", d, "middle"))),
      ...left.map(t => t.g), ...right.map(t => t.g),
      tx(L + NW + 80, 790, "s-sf-t s-sf-pre1", "Your reviewers"),
      s("g", { class: "s-sf-x s-sf-x1" }, tx(L + NW + 80, 790, "s-sf-t s-sf-pk", "Jammed")),
      tx(R + NW + 80, 790, "s-sf-t s-sf-pre2", "Same reviewers"),
      s("g", { class: "s-sf-x s-sf-x2" }, tx(R + NW + 80, 790, "s-sf-t s-sf-gr", "Keeping up")),
      s("g", { class: "s-sf-x s-sf-x1" }, tx(L, 1004, "s-sf-k s-sf-pk", "Spilled: stale, conflicting, unread", "middle")),
      s("g", { class: "s-sf-x s-sf-x2" }, tx(R, 1004, "s-sf-k s-sf-gr", "Merged, one a day", "middle")));

    const l2 = h("span", { class: "s-sf-l2" },
      h("span", { class: "s-sf-q" }, "Why run agents slow and steady?"),
      h("span", { class: "u-em s-sf-em" }, "A steady tap ships every day."));
    const root = frame("u-process s-sf", eyebrow("Bursts to subscriptions"),
      h("h2", { class: "u-h s-sf-h" }, h("span", {}, "Bursts jam the review queue."), l2),
      svg);

    const ease = u => u * u;
    const lerp = (a, b, u) => a + (b - a) * u;
    const put = (t, x, y, r, show) => {
      t.g.setAttribute("opacity", show ? 1 : 0);
      t.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`);
    };
    const FALL = 760, DRIP = 700, D1 = 460, D2 = 260, D3 = 380;
    const LEFT_END = left[left.length - 1].delay + FALL, RIGHT_END = SLOTS * DRIP + D1;
    let step = 0, now = 0, tL = -Infinity, tR = -Infinity;
    const draw = () => {
      const eL = step >= 1 ? now - tL : -1;
      for (const t of left) {
        const u = Math.max(0, Math.min(1, (eL - t.delay) / FALL));
        if (eL < 0 || u <= 0) { put(t, t.from[0], t.from[1], 0, false); t.ok.setAttribute("opacity", 0); t.bad.setAttribute("opacity", 0); continue; }
        let x, y;
        if (t.via) {
          const a = Math.min(1, u * 1.6), b = Math.max(0, (u - .62) / .38);
          x = b > 0 ? lerp(t.via[0], t.x, b) : lerp(t.from[0], t.via[0], ease(a));
          y = b > 0 ? lerp(t.via[1], t.y, ease(b)) : lerp(t.from[1], t.via[1], ease(a));
        } else if (t.kind === "ok") {
          const a = Math.min(1, u * 1.5), b = Math.max(0, (u - .66) / .34);
          x = b > 0 ? lerp(L, t.x, b) : L; y = b > 0 ? lerp(TUBE, t.y, b) : lerp(t.from[1], TUBE, ease(a));
        } else { x = lerp(t.from[0], t.x, u); y = lerp(t.from[1], t.y, ease(u)); }
        put(t, x, y, t.r * u, true);
        t.ok.setAttribute("opacity", t.kind === "ok" && u >= 1 ? 1 : 0);
        t.bad.setAttribute("opacity", t.kind === "bad" && u >= 1 ? 1 : 0);
      }
      const eR = step >= 2 ? now - tR : -1;
      for (const t of right) {
        const e = eR - t.i * DRIP;
        if (eR < 0 || e <= 0) { put(t, SPOUT[0], SPOUT[1], 0, false); t.ok.setAttribute("opacity", 0); continue; }
        const bottom = NECK - 22;
        let x = R, y;
        if (e < D1 || t.last) y = lerp(SPOUT[1], bottom, ease(Math.min(1, e / D1)));
        else if (e < D1 + D2) y = lerp(bottom, TUBE + 40, (e - D1) / D2);
        else { const u = Math.min(1, (e - D1 - D2) / D3); x = lerp(R, slotX(R, t.i), u); y = lerp(TUBE + 40, SLOT_Y, u); }
        put(t, x, y, 0, true);
        t.ok.setAttribute("opacity", !t.last && e >= D1 + D2 ? 1 : 0);
      }
    };
    const show = (k, instant) => {
      const prev = step;
      step = k; now = D.now();
      if (k >= 1 && (prev < 1 || instant)) tL = instant ? -Infinity : now;
      if (k >= 2 && (prev < 2 || instant)) tR = instant ? -Infinity : now;
      if (instant) { if (k >= 1) tL = now - LEFT_END - 1; if (k >= 2) tR = now - RIGHT_END - DRIP - 1; }
      root.classList.toggle("s-sf-burst", k >= 1);
      root.classList.toggle("s-sf-open", k >= 2);
      root.classList.toggle("s-sf-ans", k >= 2);
      draw();
    };

    const SAY = [
      "Two identical funnels stand side by side; each narrow neck is the same team of reviewers. Above the left funnel hovers a swarm of eleven Copilot agents labelled Burst, a swarm, all at once. Over the right funnel a closed tap with three agents is labelled Steady, a few agents, daily. Below each, seven empty dashed slots wait. The heading asks why run agents slow and steady.",
      "The swarm dumps a burst of pull requests at once. Tiles wedge crosswise in the left neck, marked Jammed; the funnel heaps over its rim and the overflow spills onto the floor as pink tiles: stale, conflicting, unread. One lone pull request got through and sits merged in the first slot.",
      "The blue valve turns and the tap drips one pull request at a time. Each falls into the right funnel, slides through the neck, marked Keeping up, and lands green in the next slot, Monday through Sunday, while one more waits at the neck. The heading answers: a steady tap ships every day.",
    ];
    const st = stepper(2, {
      el: root,
      onStep: (k, n, o) => show(k, o.instant || D.reducedMotion() || (k === 0 && o.direction > 0) || (k === n && o.direction < 0)),
      describe: k => SAY[k],
    });
    return {
      group: "steady",
      notes: "What: Two identical funnels; the neck is the same team of reviewers. A swarm dumps a burst of pull requests into the left one: the neck jams, the heap spills, one PR ships. A scheduled tap drips into the right one: one PR a day passes and lands merged. Conceptual picture, no data.\nWhy: Open the band with its claim: the factory pays off by being predictable and manageable, so meter agents to what the team can absorb instead of unleashing a swarm.\nWhen: Opens The Steady Factory band, before steady throughput. Press Next twice: drop the burst, then open the tap.",
      el: root,
      ...st,
      remaining() {
        const l = step >= 1 ? Math.max(0, LEFT_END - (now - tL)) : 0, r = step >= 2 ? Math.max(0, RIGHT_END + DRIP - (now - tR)) : 0;
        return Math.max(l, r);
      },
      tick(t) { now = t; draw(); },
    };
  },
});
