// Band opener for "Scale the factory". Establish the move: copy a working factory instead of hand-building each one.
// Left, a person lays bricks on a second factory by hand. Centre, one working factory buds into copies, doubling each
// generation into a fan of 32, every copy carrying the same green merge door. Then each copy takes a local tint (the
// engine its repo picked) while every door stays green; a tag hands "how copies differ" to #factory-of-factories.
// Conceptual picture, no data. Step 0 plants both scenes; step 1 grows the fan; step 2 tints the copies and hands off.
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
    .s-st-tint { stroke: none; fill: var(--u-blue); opacity: .4; transition: fill .4s ease; transition-delay: var(--m, 0ms); }
    .s-st-local .e1 .s-st-tint { fill: var(--u-orange); } .s-st-local .e2 .s-st-tint { fill: var(--u-purple); }
    .s-st-root .s-st-fac { fill: var(--u-blue); stroke-width: 4; }
    .s-st-edge { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
    .s-st-edge { stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; }
    .s-st-gen { opacity: 0; transform: translate(var(--px), var(--py)) scale(.35); transform-origin: var(--ox) var(--oy); }
    .s-st-grow .s-st-edge { stroke-dashoffset: 0; opacity: 1; transition: stroke-dashoffset .55s ease-out, opacity .05s linear; transition-delay: var(--d, 0ms); }
    .s-st-grow .s-st-gen { opacity: 1; transform: none; transition: transform .6s cubic-bezier(.2,.8,.2,1), opacity .12s linear; transition-delay: var(--d, 0ms); }
    .s-st-door { fill: var(--u-green); stroke: var(--u-green-ink); stroke-width: 1; }
    .s-st-pi { fill: var(--u-canvas); }
    .s-st-k { font: 400 22px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-st-t { font: 400 30px/1.2 var(--sans); fill: var(--u-ink); }
    .s-st-n { font: 400 28px/1.2 var(--sans); fill: var(--u-ink-2); }
    .s-st-gr { fill: var(--u-green-ink); } .s-st-bl { fill: var(--u-blue-ink); }
    .s-st-k, .s-st-t, .s-st-n, .s-st-next { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; stroke-linejoin: round; }
    .s-st-slot { fill: var(--u-ink-3); opacity: .55; }
    .s-st-ghost { fill: none; stroke: var(--u-ink-3); stroke-width: 3; stroke-dasharray: 10 8; stroke-linejoin: round; }
    .s-st-brick { fill: var(--u-ink-2); stroke: var(--u-canvas); stroke-width: 2; }
    .s-st-pole { stroke: var(--u-ink-3); stroke-width: 3; stroke-linecap: round; }
    .s-st-hand, .s-st-hand g { fill: var(--u-ink); }
    .s-st-b2 { opacity: 0; transition: opacity .5s ease 2.2s; }
    .s-st-grow .s-st-b2 { opacity: 1; }
    .s-st-x0, .s-st-x1, .s-st-x2 { transition: opacity .45s ease; }
    .s-st-x1, .s-st-x2 { opacity: 0; }
    .s-st-grow .s-st-x0 { opacity: 0; }
    .s-st-grow .s-st-x1 { opacity: 1; transition-delay: .45s; }
    .s-st-local .s-st-x2 { opacity: 1; transition-delay: .5s; }
    .s-st-box { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; }
    .s-st-sw { stroke: var(--u-ink); stroke-width: 1.5; }
    .s-st-sw.e0 { fill: var(--u-blue); } .s-st-sw.e1 { fill: var(--u-orange); } .s-st-sw.e2 { fill: var(--u-purple); }
    .s-st-sw { fill-opacity: .4; }
    .s-st-ic, .s-st-ic g { fill: var(--u-ink); }
    .s-st-next { font: 600 30px/1 var(--sans); fill: var(--u-ink); }
    .s-st-arr { fill: none; stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
    .still .s-st-tint, .still .s-st-gen, .still .s-st-edge, .still .s-st-b2, .still .s-st-x0, .still .s-st-x1, .still .s-st-x2,
    .motion-off .s-st-tint, .motion-off .s-st-gen, .motion-off .s-st-edge, .motion-off .s-st-b2, .motion-off .s-st-x0, .motion-off .s-st-x1, .motion-off .s-st-x2,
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
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

    // Binary fan: root at (CX, BASE); generation g (1..GENS) on radius r(g); N leaves span A0..A1 degrees.
    const CX = 1110, BASE = 1000, GENS = 5, R0 = 185, R = 620, A0 = 166, A1 = 14;
    const rad = g => R0 + (R - R0) * (g - 1) / (GENS - 1);
    const size = [150, 70, 56, 46, 38, 31];
    const N = 1 << GENS;
    const leafA = i => A0 + (A1 - A0) * (i + .5) / N;
    const pos = (g, i) => {
      const span = N >> g, a = (leafA(i * span) + leafA(i * span + span - 1)) / 2 * Math.PI / 180, r = rad(g);
      return [CX + r * Math.cos(a), BASE - 40 - r * Math.sin(a)];
    };
    const GD = 420, edges = [], nodes = [];
    for (let g = 1; g <= GENS; g++)
      for (let i = 0; i < 1 << g; i++) {
        const [x, y] = pos(g, i), w = size[g], by = y + w * .1;
        const [px, py] = g === 1 ? [CX, BASE - 70] : pos(g - 1, i >> 1);
        edges.push(s("line", { class: "s-st-edge", pathLength: 1, x1: px.toFixed(1), y1: py.toFixed(1), x2: x.toFixed(1), y2: (y - w * .4).toFixed(1), style: `--d:${(g - 1) * GD}ms` }));
        const e = Math.floor(rnd() * 3);
        nodes.push(s("g", { class: `s-st-gen e${e}`, style: `--d:${(g - 1) * GD}ms; --m:${g * 120}ms; --px:${(px - x).toFixed(1)}px; --py:${(py - y).toFixed(1)}px; --ox:${x.toFixed(1)}px; --oy:${by.toFixed(1)}px` },
          s("path", { class: "s-st-fac", d: facD(x, by, w) }),
          s("path", { class: "s-st-tint", d: facD(x, by, w) }),
          ...door(x, by, w)));
      }

    // Hand-built scene: a dashed ghost of a second factory, a few brick rows laid, scaffold poles and one person.
    const HX = 290, HW = 300;
    const bricks = (r0, r1, cls) => {
      const out = [];
      for (let r = r0; r < r1; r++)
        for (let c = 0; c < 11; c++) {
          const bx = HX - HW / 2 + c * 30 - (r % 2 ? 15 : 0);
          if (bx < HX - HW / 2 - 1 || bx + 30 > HX + HW / 2 + 1) continue;
          out.push(s("rect", { class: "s-st-brick", x: bx, y: BASE - (r + 1) * 14, width: 30, height: 14 }));
        }
      return s("g", { class: cls }, ...out);
    };
    const handScene = s("g", {},
      s("path", { class: "s-st-ghost", d: facD(HX, BASE, HW) }),
      bricks(0, 3, ""), bricks(3, 4, "s-st-b2"),
      s("line", { class: "s-st-pole", x1: HX - HW / 2 - 18, y1: BASE, x2: HX - HW / 2 - 18, y2: BASE - 250 }),
      s("line", { class: "s-st-pole", x1: HX + HW / 2 + 18, y1: BASE, x2: HX + HW / 2 + 18, y2: BASE - 250 }),
      s("line", { class: "s-st-pole", x1: HX - HW / 2 - 18, y1: BASE - 150, x2: HX + HW / 2 + 18, y2: BASE - 150 }),
      icon("person", HX + 70, BASE - 188, 68, "s-st-hand"),
      tx(110, 620, "s-st-k", "By hand"),
      s("g", { class: "s-st-x0" }, tx(110, 666, "s-st-t", "One factory"), tx(110, 706, "s-st-t", "at a time.")),
      s("g", { class: "s-st-x1" }, tx(110, 666, "s-st-t", "Still on"), tx(110, 706, "s-st-t", "the second one.")));

    // Step 2 legend: tint = the engine each repo picked; the door stays green. Hands off to the next slide.
    const LX = 1390, LY = 96;
    const legend = s("g", { class: "s-st-x2" },
      s("rect", { class: "s-st-box", x: LX, y: LY, width: 490, height: 250, rx: 14 }),
      tx(LX + 22, LY + 38, "s-st-k", "Copied, then tuned"),
      s("rect", { class: "s-st-sw e0", x: LX + 22, y: LY + 58, width: 26, height: 26, rx: 4 }),
      s("rect", { class: "s-st-sw e1", x: LX + 54, y: LY + 58, width: 26, height: 26, rx: 4 }),
      s("rect", { class: "s-st-sw e2", x: LX + 86, y: LY + 58, width: 26, height: 26, rx: 4 }),
      tx(LX + 126, LY + 82, "s-st-n", "engine each repo picks"),
      s("rect", { class: "s-st-door", x: LX + 54, y: LY + 102, width: 26, height: 28, rx: 2 }),
      tx(LX + 126, LY + 126, "s-st-n", "the same merge door"),
      s("line", { x1: LX + 22, y1: LY + 156, x2: LX + 468, y2: LY + 166, class: "s-st-pole" }),
      tx(LX + 22, LY + 214, "s-st-next", "Next: how the copies differ"),
      s("path", { class: "s-st-arr", d: `M${LX + 420} ${LY + 204}h36m-12 -12l12 12l-12 12` }));

    const svg = s("svg", { class: "s-st-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("line", { x1: 110, y1: BASE, x2: 1810, y2: BASE, class: "s-st-ground" }),
      handScene,
      ...Array.from({ length: N }, (_, i) => {
        const [x, y] = pos(GENS, i);
        return s("circle", { class: "s-st-slot", cx: x.toFixed(1), cy: (y - 4).toFixed(1), r: 4 });
      }),
      s("g", { class: "s-st-x0" }, tx(1810, 880, "s-st-n", "↑ the next hundred repos", "end")),
      ...edges, ...nodes,
      s("g", { class: "s-st-root" }, s("path", { class: "s-st-fac", d: facD(CX, BASE, size[0]) }), ...door(CX, BASE, size[0])),
      s("g", { class: "s-st-x0" }, tx(CX + 100, BASE - 40, "s-st-t s-st-bl", "A working factory")),
      s("g", { class: "s-st-x1" }, tx(CX + 650, BASE - 30, "s-st-n", "copied: doubling each generation", "end")),
      legend);

    const root = frame("u-process s-st", eyebrow("One repo to many"),
      h("h2", { class: "u-h s-st-h" }, h("span", {}, "Copy a working factory."), " ", h("span", { class: "u-em" }, "Don't hand-build the next hundred.")),
      svg);

    let inst = 0;
    const show = (k, instant) => {
      if (instant) root.classList.add("s-st-inst");
      root.classList.toggle("s-st-grow", k >= 1);
      root.classList.toggle("s-st-local", k >= 2);
      if (instant) inst = 2;
    };

    const SAY = [
      "Two scenes on one floor. On the left, labelled By hand, one factory at a time: a person on scaffolding lays bricks on a dashed outline of a second factory, three rows up. At centre right stands one blue working factory with a green merge door and a person in it, under a faint arc of empty dots marked the next hundred repos.",
      "The working factory buds. Lines branch out, doubling each generation, two, four, up to thirty-two copies fanned in a wide arc, each the same shape with the same green door. On the left the hand-builder has laid one more row and is still on the second one.",
      "Each copy takes a local tint, blue, orange or purple, for the engine its repo picks, while every merge door stays green. A legend at the top right reads copied, then tuned: engine each repo picks, the same merge door, and next: how the copies differ.",
    ];
    const st = stepper(2, {
      el: root,
      onStep: (k, n, o) => show(k, o.instant || D.reducedMotion() || (k === 0 && o.direction > 0) || (k === n && o.direction < 0)),
      describe: k => SAY[k],
    });
    return {
      group: "scale",
      notes: "What: Left, a person hand-builds a second factory brick by brick. Centre, one working factory is copied, doubling each generation into 32 copies with the same green merge door; then each copy takes a local tint for its engine. Conceptual picture, no data; 32 is a picture, not a count.\nWhy: Open the band with its move: once one repo's factory works, copy it to the next hundred repos instead of hand-building each; copies are tuned locally, and the next slide shows how they differ.\nWhen: Opens the Scale the factory band, after eat the toil and before factory of factories. Press Next twice: grow the copies, then tint them and hand off.",
      el: root,
      ...st,
      tick() { if (inst && --inst === 0) root.classList.remove("s-st-inst"); },
    };
  },
});
