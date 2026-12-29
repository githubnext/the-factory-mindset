// Band opener for "Scale the factory". Establish the move: copy a working factory instead of hand-building each one.
// Left, by hand: one finished brick factory and a person laying one more course of the second per step. Centre, one working
// factory buds into copies, doubling each generation (2, 4, 8, then 16, 32, 64: 126 in all), every copy with the same green door.
// Conceptual picture, no data. Step 0 plants both scenes; step 1 grows three generations; step 2 grows three more, past a hundred.
// Each line draws out of its parent and the copy travels along it, so the doubling is visible as motion; stills, Back and reduced motion jump to each end state.
window.CracktroDeck.slide({
  id: "scale-the-factory",
  scope: true,
  css: `
    .s-st-h { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 96px; margin: 0; font-size: 64px; line-height: 1.04; }
    .s-st-h > span { display: block; line-height: 1.14; }
    .s-st-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
    .s-st-ground { stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; }
    .s-st-fac { stroke: var(--u-ink); stroke-width: 2; stroke-linejoin: round; fill: var(--u-canvas); }
    .s-st-tint { stroke: none; fill: var(--u-blue); opacity: .4; }
    .s-st-root .s-st-fac { fill: var(--u-blue); stroke-width: 4; }
    .s-st-edge { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
    .s-st-edge { stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; }
    .s-st-gen { opacity: 0; transform: translate(var(--px), var(--py)) scale(.35); transform-origin: var(--ox) var(--oy); }
    .s-st-grow .s-st-near.s-st-edge, .s-st-full .s-st-edge { stroke-dashoffset: 0; opacity: 1; transition: stroke-dashoffset .55s ease-out, opacity .05s linear; transition-delay: var(--d, 0ms); }
    .s-st-grow .s-st-near.s-st-gen, .s-st-full .s-st-gen { opacity: 1; transform: none; transition: transform .6s cubic-bezier(.2,.8,.2,1), opacity .12s linear; transition-delay: var(--d, 0ms); }
    .s-st-door { fill: var(--u-green); stroke: var(--u-green-ink); stroke-width: 1; }
    .s-st-pi { fill: var(--u-canvas); }
    .s-st-k { font: 400 22px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-st-num { font: 400 104px/1 var(--display); letter-spacing: -.04em; fill: var(--u-blue-ink); }
    .s-st-tag { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 1.5; }
    .s-st-seam { stroke: var(--u-canvas); stroke-width: 2; }
    .s-st-built { fill: var(--u-ink-2); stroke: var(--u-ink-2); stroke-width: 3; stroke-linejoin: round; }
    .s-st-t { font: 400 40px/1.2 var(--sans); fill: var(--u-ink); }
    .s-st-n { font: 400 28px/1.2 var(--sans); fill: var(--u-ink-2); }
    .s-st-gr { fill: var(--u-green-ink); } .s-st-bl { fill: var(--u-blue-ink); }
    .s-st-k, .s-st-t, .s-st-n, .s-st-num { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; stroke-linejoin: round; }
    .s-st-slot { fill: var(--u-ink-3); opacity: .55; }
    .s-st-ghost { fill: none; stroke: var(--u-ink-3); stroke-width: 3; stroke-dasharray: 10 8; stroke-linejoin: round; }
    .s-st-brick { fill: var(--u-ink-2); stroke: var(--u-canvas); stroke-width: 2; }
    .s-st-pole { stroke: var(--u-ink-3); stroke-width: 3; stroke-linecap: round; }
    .s-st-hand, .s-st-hand g { fill: var(--u-ink); }
    .s-st-lay .s-st-brick { opacity: 0; transform: translateY(-60px); }
    .s-st-grow .s-st-b2 .s-st-brick, .s-st-full .s-st-b3 .s-st-brick { opacity: 1; transform: none;
      transition: transform .35s cubic-bezier(.5,0,.9,.6), opacity .1s linear; transition-delay: var(--d); }
    .s-st-x0, .s-st-x1, .s-st-x2 { transition: opacity .45s ease; }
    .s-st-x1, .s-st-x2 { opacity: 0; }
    .s-st-grow .s-st-x0 { opacity: 0; }
    .s-st-grow:not(.s-st-full) .s-st-x1 { opacity: 1; transition-delay: .45s; }
    .s-st-grow:not(.s-st-full) .s-st-sum { transition-delay: 1.4s; }
    .s-st-full .s-st-x2 { opacity: 1; transition-delay: .5s; }
    .s-st-full .s-st-sum.s-st-x2 { transition-delay: 1.5s; }
    .still .s-st-gen, .still .s-st-edge, .still .s-st-brick, .still .s-st-x0, .still .s-st-x1, .still .s-st-x2,
    .motion-off .s-st-gen, .motion-off .s-st-edge, .motion-off .s-st-brick, .motion-off .s-st-x0, .motion-off .s-st-x1, .motion-off .s-st-x2,
    .s-st-inst *, .still .s-st-svg *, .motion-off .s-st-svg * { transition: none !important; }
    @media (prefers-reduced-motion: reduce) { .s-st-svg * { transition: none !important; animation: none !important; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const D = window.CracktroDeck, aw = D.aw;
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    // Sawtooth-roof factory of width w, origin at bottom centre: three teeth and a chimney, the same shape on every copy.
    const facD = (x, y, w) => {
      const X = a => (x + a * w).toFixed(1), Y = b => (y + b * w).toFixed(1);
      const B = -.45, T = B - .27, tw = .8 / 3;
      let d = `M${X(-.5)} ${Y(0)}V${Y(T)}`;
      for (let k = 0; k < 3; k++) d += `L${X(-.5 + (k + 1) * tw)} ${Y(B)}` + (k < 2 ? `V${Y(T)}` : "");
      return d + `V${Y(B - .5)}H${X(.44)}V${Y(B)}H${X(.5)}V${Y(0)}Z`;
    };
    // The merge gate: the same green door (with a person when big enough) at the foot of every factory.
    const door = (x, by, w) => {
      const dw = Math.max(8, w * .42), dh = Math.max(7, Math.min(w * .5, w * .45 - 1));
      return [s("rect", { class: "s-st-door", x: (x - dw / 2).toFixed(1), y: (by - dh).toFixed(1), width: dw.toFixed(1), height: dh.toFixed(1), rx: 1.5 }),
        ...(w >= 30 ? [s("g", { class: "s-st-pi" }, aw.icon("person", x, by - dh / 2, dw * .8, null))] : [])];
    };

    // Binary fan: root at (CX, BASE); generation g (1..GENS) on radius RAD[g]; N leaves span A0..A1 degrees.
    // The last generation alternates between two radii, so 64 copies keep a readable size.
    const CX = 1180, BASE = 1000, GENS = 6, NEAR = 3, A0 = 164, A1 = 16;
    const RAD = [0, 205, 318, 415, 500, 576, 640];
    const rad = (g, i) => RAD[g] + (g === GENS && i % 2 ? 48 : 0);
    const size = [170, 88, 70, 56, 46, 38, 33];
    const N = 1 << GENS;
    const leafA = i => A0 + (A1 - A0) * (i + .5) / N;
    const pos = (g, i) => {
      const span = N >> g, a = (leafA(i * span) + leafA(i * span + span - 1)) / 2 * Math.PI / 180, r = rad(g, i);
      return [CX + r * Math.cos(a), BASE - 40 - r * Math.sin(a)];
    };
    const GD = 420, edges = [], nodes = [];
    for (let g = 1; g <= GENS; g++)
      for (let i = 0; i < 1 << g; i++) {
        const [x, y] = pos(g, i), w = size[g], by = y + w * .1;
        const near = g <= NEAR ? " s-st-near" : "", d = ((g - 1) % NEAR) * GD;
        const [px, py] = g === 1 ? [CX, BASE - 70] : pos(g - 1, i >> 1);
        edges.push(s("line", { class: `s-st-edge${near}`, pathLength: 1, x1: px.toFixed(1), y1: py.toFixed(1), x2: x.toFixed(1), y2: (y - w * .4).toFixed(1), style: `--d:${d}ms` }));
        nodes.push(s("g", { class: `s-st-gen${near}`, "data-cr-chart-mark": "", style: `--d:${d}ms; --px:${(px - x).toFixed(1)}px; --py:${(py - y).toFixed(1)}px; --ox:${x.toFixed(1)}px; --oy:${by.toFixed(1)}px` },
          s("path", { class: "s-st-fac", d: facD(x, by, w) }),
          s("path", { class: "s-st-tint", d: facD(x, by, w) }),
          ...door(x, by, w)));
      }

    // By hand: one finished brick factory, then a dashed second one with a few courses laid, a scaffold and one person.
    const HW = 160, H1 = 285, H2 = 484, BW = 20, BH = 13;
    const bricks = (r0, r1, cls) => {
      const out = [];
      for (let r = r0; r < r1; r++)
        for (let c = 0; c < 9; c++) {
          const bx = H2 - HW / 2 + c * BW - (r % 2 ? BW / 2 : 0);
          if (bx < H2 - HW / 2 - 1 || bx + BW > H2 + HW / 2 + 1) continue;
          out.push(s("rect", { class: "s-st-brick", x: bx, y: BASE - (r + 1) * BH, width: BW, height: BH, style: `--d:${out.length * 190}ms` }));
        }
      return s("g", { class: cls }, ...out);
    };
    const seams = Array.from({ length: 5 }, (_, r) => {
      const y = BASE - (r + 1) * BH, out = [s("line", { class: "s-st-seam", x1: H1 - HW / 2, x2: H1 + HW / 2, y1: y, y2: y })];
      for (let x = H1 - HW / 2 + (r % 2 ? BW / 2 : BW); x < H1 + HW / 2; x += BW) out.push(s("line", { class: "s-st-seam", x1: x, x2: x, y1: y, y2: y + BH }));
      return out;
    });
    const pole = (x1, y1, x2, y2) => s("line", { class: "s-st-pole", x1, y1, x2, y2 });
    const PL = H2 - HW / 2 - 12, PR = H2 + HW / 2 + 12, DECK = BASE - 88;
    const say = (cls, a, b) => s("g", { class: cls }, tx(H1 - HW / 2, 640, "s-st-t", a), tx(H1 - HW / 2, 690, "s-st-t", b));
    const handScene = s("g", {},
      s("path", { class: "s-st-built", d: facD(H1, BASE, HW) }), seams, ...door(H1, BASE, HW),
      s("path", { class: "s-st-ghost", d: facD(H2, BASE, HW) }),
      bricks(0, 2, ""), bricks(2, 3, "s-st-lay s-st-b2"), bricks(3, 4, "s-st-lay s-st-b3"),
      pole(PL, BASE, PL, BASE - 170), pole(PR, BASE, PR, BASE - 170), pole(PL, DECK, PR, DECK),
      icon("person", H2 - 14, DECK - 34, 66, "s-st-hand"),
      tx(H1 - HW / 2, 590, "s-st-k", "By hand"),
      say("s-st-x0", "One factory", "at a time."), say("s-st-x1", "One more", "row of bricks."), say("s-st-x2", "Still on", "the second one."));

    const total = g => (2 << g) - 2;
    const count = (cls, n) => s("g", { class: `${cls} s-st-sum` }, tx(CX + 104, BASE - 14, "s-st-num", String(n)),
      tx(CX + (n > 99 ? 276 : 220), BASE - 14, "s-st-t s-st-bl", "copies"));
    const svg = s("svg", { class: "s-st-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true", "data-cr-chart": "copies" },
      s("line", { x1: 190, y1: BASE, x2: 1810, y2: BASE, class: "s-st-ground" }),
      handScene,
      ...Array.from({ length: GENS }, (_, k) => Array.from({ length: 2 << k }, (_, i) => {
        const [x, y] = pos(k + 1, i);
        return s("circle", { class: "s-st-slot", cx: x.toFixed(1), cy: (y - 4).toFixed(1), r: 4 });
      })).flat(),
      ...edges, ...nodes,
      s("g", { class: "s-st-root" }, s("path", { class: "s-st-fac", d: facD(CX, BASE, size[0]) }), ...door(CX, BASE, size[0])),
      s("g", { class: "s-st-x0" }, tx(CX + 108, BASE - 22, "s-st-t s-st-bl", "A working factory"), tx(1836, 880, "s-st-n", "\u2191 the next hundred repos", "end")),
      count("s-st-x1", total(NEAR)), count("s-st-x2", total(GENS)),
      s("rect", { class: "s-st-tag", x: 1412, y: 120, width: 444, height: 44, rx: 6 }), tx(1634, 150, "s-st-k", "Illustrative · not a count", "middle"));

    const root = frame("u-process s-st", eyebrow("One repo to many"),
      h("h2", { class: "u-h s-st-h" }, h("span", {}, "Copy a working factory."), " ", h("span", { class: "u-em" }, "Don't hand-build the next hundred.")),
      svg);

    let inst = 0;
    const show = (k, instant) => {
      if (instant) root.classList.add("s-st-inst");
      root.classList.toggle("s-st-grow", k >= 1);
      root.classList.toggle("s-st-full", k >= 2);
      if (instant) inst = 2;
    };

    const SAY = [
      "Two scenes on one floor, tagged Illustrative, not a count. On the left, labelled By hand, one factory at a time: a finished brick factory, and beside it a person on scaffolding laying bricks on the dashed outline of a second, two rows up. At centre right stands one blue working factory with a green merge door and a person in it, under a fan of empty dots marked the next hundred repos.",
      "The working factory buds. Lines branch out, doubling each generation: two, four and eight copies, fourteen in all, each the same shape with the same green door. In the same time the hand-builder has laid one more row of bricks.",
      "Three more doublings, sixteen, thirty-two and sixty-four: 126 copies fill the fan, past the next hundred. The hand-builder has laid another row and is still on the second one.",
    ];
    const st = stepper(2, {
      el: root,
      onStep: (k, n, o) => show(k, o.instant || D.reducedMotion() || (k === 0 && o.direction > 0) || o.direction < 0),
      describe: k => SAY[k],
    });
    return {
      group: "scale",
      notes: "What: Left, a person has one hand-built factory finished and lays bricks on the second. Centre, one working factory is copied, doubling each generation (2, 4, 8, then 16, 32, 64) into 126 copies with the same green merge door. Conceptual picture, no data; the 126 copies and the hand-builder's pace are drawing choices, not a fleet count or a build time.\nWhy: Open the band with its move: once one repo's factory works, copy it to the next hundred repos instead of hand-building each; copies are then tuned locally, and the next slide shows how they differ.\nWhen: Opens the Scale the factory band, after eat the toil and before factory of factories. Press Next twice: 14 copies, then 126. The hand-builder lays one row of bricks each time.",
      el: root,
      ...st,
      tick() { if (inst && --inst === 0) root.classList.remove("s-st-inst"); },
    };
  },
});
