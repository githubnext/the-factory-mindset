// Band opener for "Agents are Power Tools". One sketchable image: a Copilot power drill that starts loose (held by
// hand, wobbling, sparks flying) and is bolted into a station on a conveyor of pull requests. Step 0 shows the empty
// station and asks the band's question; step 1 swings the drill into the clamp and starts the belt (raw PRs leave the
// station green); step 2 pins the band's six slides onto the parts of the station. Conceptual picture, no data.
// The drill and belt retain their procedural motion; the second presenter step scores the six map pins together.
window.CracktroDeck.slide({
  id: "process",
  scope: true,
  css: `
    .s-pr-h { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 104px; margin: 0; font-size: 76px; line-height: 1.04; }
    .s-pr-h > span { display: block; line-height: 1.12; }
    .s-pr-hq { top: calc(104px + 76px * 1.12); line-height: 1.12; }
    .s-pr-q, .s-pr-em { transition: opacity .5s ease; }
    .s-pr-q { color: var(--u-ink-2); }
    .s-pr-em { opacity: 0; }
    .s-pr-on .s-pr-q { opacity: 0; } .s-pr-on .s-pr-em { opacity: 1; }
    .s-pr-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
    .s-pr-ink { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
    .s-pr-dk { fill: var(--u-ink); }
    .s-pr-ground { stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; }
    .s-pr-belt { fill: none; stroke: var(--u-ink); stroke-width: 4; stroke-dasharray: 14 10; }
    .s-pr-flute { stroke: var(--u-canvas); stroke-width: 4; stroke-dasharray: 6 8; }
    .s-pr-spark { stroke: var(--u-mustard); stroke-width: 5; stroke-linecap: round; }
    .s-pr-ghost { fill: none; stroke: var(--u-ink-3); stroke-width: 3; stroke-dasharray: 10 10; transition: opacity .4s; }
    .s-pr-on .s-pr-ghost { opacity: 0; }
    .s-pr-shield { fill: var(--u-blue); fill-opacity: .08; stroke: var(--u-blue); stroke-width: 4; }
    .s-pr-clamp { transition: opacity .35s ease; opacity: 0; }
    .s-pr-on .s-pr-clamp.s-pr-set { opacity: 1; }
    .s-pr-bolt { fill: var(--u-blue); stroke: var(--u-ink); stroke-width: 3; }
    .s-pr-tile rect { stroke: var(--u-ink); stroke-width: 3; fill: var(--u-canvas); }
    .s-pr-tile g { fill: var(--u-ink-3); }
    .s-pr-tile .s-pr-ok rect { fill: var(--u-green-1); }
    .s-pr-tile .s-pr-ok g { fill: var(--u-green-ink); }
    .s-pr-k { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-pr-t { font: 400 30px/1 var(--sans); fill: var(--u-ink); }
    .s-pr-k, .s-pr-t { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; stroke-linejoin: round; }
    .s-pr-pin rect { fill: var(--u-blue); }
    .s-pr-pin text { font: 400 24px/1 var(--mono); fill: var(--u-canvas); paint-order: stroke; stroke: var(--u-blue); stroke-width: 6px; }
    .s-pr-lead { fill: none; stroke: var(--u-blue); stroke-width: 3; }
    .s-pr-dot { fill: var(--u-blue); }
    .s-pr-tag { transition: opacity .4s ease; }
    .s-pr-map { visibility: hidden; }
    .s-pr-mapon .s-pr-map {
      visibility: visible;
      opacity: clamp(0, calc(2 * var(--reveal-2, 1) - var(--i) / 5), 1);
    }
    .s-pr-instant .s-pr-map { opacity: 1; }
    .s-pr-on .s-pr-free { opacity: 0; }
    .active .s-pr-spark { animation: s-pr-blink .3s steps(2) var(--s-pr-n, infinite); }
    .active .s-pr-belt.s-pr-run { animation: s-pr-belt 1s linear var(--s-pr-nb, infinite); }
    .still .s-pr-q, .still .s-pr-em, .still .s-pr-ghost, .still .s-pr-clamp, .still .s-pr-tag,
    .motion-off .s-pr-q, .motion-off .s-pr-em, .motion-off .s-pr-ghost, .motion-off .s-pr-clamp, .motion-off .s-pr-tag { transition: none !important; }
    .still .s-pr-svg *, .motion-off .s-pr-svg * { animation: none !important; }
    @media (prefers-reduced-motion: reduce) {
      .s-pr-q, .s-pr-em, .s-pr-ghost, .s-pr-clamp, .s-pr-tag { transition: none !important; }
      .active .s-pr-spark, .active .s-pr-belt.s-pr-run { animation: none; }
    }
    @keyframes s-pr-blink { 50% { opacity: 0; } }
    @keyframes s-pr-belt { to { stroke-dashoffset: -24; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const D = window.CracktroDeck, aw = D.aw;
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));

    // Drill in local units: bit tip at the origin, pointing down; motor body above; pistol grip out to the right.
    const drill = s("g", {},
      s("rect", { x: 56, y: -262, width: 116, height: 50, rx: 14, class: "s-pr-ink" }),
      s("rect", { x: 70, y: -214, width: 26, height: 30, rx: 6, class: "s-pr-ink" }),
      s("rect", { x: 132, y: -252, width: 28, height: 10, rx: 4, fill: "var(--u-green)" }),
      s("rect", { x: -74, y: -380, width: 148, height: 200, rx: 44, class: "s-pr-ink" }),
      icon("copilot", 0, -290, 78, "s-pr-ico"),
      s("path", { d: "M-46 -182 L46 -182 L28 -130 L-28 -130 Z", class: "s-pr-ink" }),
      s("rect", { x: -12, y: -132, width: 24, height: 116, class: "s-pr-dk" }),
      s("line", { x1: 0, y1: -126, x2: 0, y2: -20, class: "s-pr-flute" }),
      s("path", { d: "M-12 -18 L12 -18 L0 0 Z", class: "s-pr-dk" }),
      s("line", { x1: -16, y1: 6, x2: -40, y2: 20, class: "s-pr-spark" }),
      s("line", { x1: 16, y1: 6, x2: 40, y2: 20, class: "s-pr-spark" }),
      s("line", { x1: -10, y1: 14, x2: -22, y2: 38, class: "s-pr-spark" }),
      s("line", { x1: 10, y1: 14, x2: 22, y2: 38, class: "s-pr-spark" }));
    const drillG = s("g", {}, drill);

    // Station, centred on the bit at x 960; tiles ride the belt top at y 852.
    const SX = 960, TIP = 846, BELT = 900;
    const ghost = s("path", { class: "s-pr-ghost",
      d: `M${SX - 74} ${TIP - 336} q0 -44 44 -44 h60 q44 0 44 44 v112 q0 44 -44 44 h-60 q-44 0 -44 -44 Z M${SX} ${TIP - 180} V${TIP}` });
    const clamp = s("g", { class: "s-pr-clamp" },
      s("rect", { x: SX - 20, y: 470, width: 40, height: 40, class: "s-pr-dk" }),
      ...[TIP - 350, TIP - 236].map(y => s("g", {},
        s("rect", { x: SX - 96, y, width: 192, height: 26, rx: 6, class: "s-pr-ink" }),
        s("circle", { cx: SX - 80, cy: y + 13, r: 10, class: "s-pr-bolt" }),
        s("circle", { cx: SX + 80, cy: y + 13, r: 10, class: "s-pr-bolt" }))));
    const N = 6, PITCH = 280, X0 = 120, RUN = N * PITCH;
    const tiles = Array.from({ length: N }, () => {
      const ok = s("g", { class: "s-pr-ok", opacity: 0 },
        s("rect", { x: 0, y: 0, width: 44, height: 40, rx: 6 }), aw.icon("check", 22, 20, 24, null));
      const g = s("g", { class: "s-pr-tile" },
        s("rect", { x: 0, y: 0, width: 44, height: 40, rx: 6 }), aw.icon("pr", 22, 20, 24, null), ok);
      return { g, ok };
    });
    const belt = s("line", { x1: 150, y1: BELT + 18, x2: 1770, y2: BELT + 18, class: "s-pr-belt" });
    const station = s("g", {},
      s("line", { x1: 90, y1: 1010, x2: 1830, y2: 1010, class: "s-pr-ground" }),
      ...[170, 560, 1360, 1750].map(x => s("rect", { x: x - 8, y: BELT + 36, width: 16, height: 74, class: "s-pr-dk" })),
      s("rect", { x: 750, y: 440, width: 36, height: BELT - 440, class: "s-pr-ink" }),
      s("rect", { x: 1134, y: 440, width: 36, height: BELT - 440, class: "s-pr-ink" }),
      s("rect", { x: 720, y: 430, width: 480, height: 44, rx: 8, class: "s-pr-ink" }),
      // work order clipped to the left post
      s("line", { x1: 750, y1: 560, x2: 712, y2: 580, class: "s-pr-ground" }),
      s("rect", { x: 640, y: 576, width: 96, height: 124, rx: 8, class: "s-pr-ink" }),
      s("rect", { x: 666, y: 566, width: 44, height: 18, rx: 4, class: "s-pr-dk" }),
      ...[610, 634, 658, 682].map((y, i) => s("line", { x1: 656, y1: y, x2: i === 3 ? 690 : 720, y2: y, class: "s-pr-ground" })),
      // v1 tag hanging from the crossbeam
      s("line", { x1: 1090, y1: 474, x2: 1090, y2: 512, class: "s-pr-ground" }),
      s("rect", { x: 1056, y: 512, width: 68, height: 44, rx: 8, class: "s-pr-ink" }),
      s("text", { x: 1090, y: 543, "text-anchor": "middle", class: "s-pr-k", style: "fill: var(--u-ink); text-transform: none" }, "v1"),
      // blast shield around the bit
      s("rect", { x: SX - 92, y: 660, width: 184, height: 200, rx: 22, class: "s-pr-shield" }),
      // exit gate: only declared outputs pass
      s("rect", { x: 1330, y: 740, width: 22, height: BELT - 740, class: "s-pr-dk" }),
      s("rect", { x: 1488, y: 740, width: 22, height: BELT - 740, class: "s-pr-dk" }),
      s("rect", { x: 1316, y: 724, width: 208, height: 40, rx: 8, class: "s-pr-ink" }),
      icon("shieldCheck", 1420, 744, 30, "s-pr-ico"),
      // belt
      s("rect", { x: 130, y: BELT, width: 1660, height: 36, rx: 18, class: "s-pr-ink" }),
      belt,
      s("svg", { x: 120, y: 840, width: 1690, height: 60, overflow: "hidden", viewBox: "120 840 1690 60" },
        ...tiles.map(t => t.g)));

    // left labels end at xe with the pin after the text; right labels start with the pin at x
    const lab = (i, n, text, [x, y], [tx, ty], left) => {
      const px = left ? x + 34 : x + 18, py = y - 10, d = Math.hypot(tx - px, ty - py) || 1;
      const ex = px + (tx - px) * 22 / d, ey = py + (ty - py) * 22 / d;
      return s("g", { class: "s-pr-map", style: `--i: ${i}` },
        s("path", { class: "s-pr-lead", d: `M${ex.toFixed(1)} ${ey.toFixed(1)} L${tx} ${ty}` }),
        s("circle", { cx: tx, cy: ty, r: 7, class: "s-pr-dot" }),
        s("g", { class: "s-pr-pin" },
          s("rect", { x: px - 22, y: py - 22, width: 44, height: 44, rx: 22 }),
          s("text", { x: px, y: y - 2, "text-anchor": "middle" }, n)),
        s("text", { x: left ? x : x + 52, y, "text-anchor": left ? "end" : "start", class: "s-pr-t" }, text));
    };
    const MAP = [
      ["1", "Rails: the CI/CD you run", [560, 800], [600, BELT + 18], true],
      ["2", "Clamp: swap in any engine", [560, 520], [SX - 96, TIP - 337], true],
      ["3", "Blast shield: contain it", [1230, 590], [SX + 92, 700], false],
      ["4", "Exit gate: declared outputs", [1230, 670], [1330, 730], false],
      ["5", "Work order: a prompt", [560, 660], [640, 640], true],
      ["6", "v1: a spark to tune", [1230, 500], [1124, 534], false],
    ];
    const map = MAP.map((m, i) => lab(i, ...m));
    const tagFree = s("g", { class: "s-pr-tag s-pr-free" },
      s("text", { x: 130, y: 380, class: "s-pr-k" }, "One agent"),
      s("text", { x: 130, y: 422, class: "s-pr-t" }, "held by hand"));
    const tagLine = s("g", { class: "s-pr-tag s-pr-free" },
      s("text", { x: 1230, y: 420, class: "s-pr-k" }, "A production line"),
      s("text", { x: 1230, y: 462, class: "s-pr-t" }, "with an empty station"));

    const svg = s("svg", { class: "s-pr-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      station, ghost, drillG, clamp, tagFree, tagLine, ...map);
    const root = frame("u-process s-pr", eyebrow("Coding to designing"),
      h("h2", { class: "u-h s-pr-h" }, h("span", {}, "Agents are power tools."), " ",
        h("span", { class: "u-em s-pr-em" }, "Workflows bolt them to the line.")),
      h("p", { class: "u-h s-pr-h s-pr-hq s-pr-q" }, "How do agents become part of a production line?"),
      svg);
    const slideEl = root.firstChild || root;
    const loops = D.animationLoops();
    const cap = c => (loops === Infinity ? "infinite" : String(Math.max(1, Math.round(loops * 12 / c))));
    slideEl.style.setProperty("--s-pr-n", cap(.3));
    slideEl.style.setProperty("--s-pr-nb", cap(1));

    // drill pose [x, y, rotation]: loose at left, then bolted in the station
    const FREE = [420, 846, -25], SET = [SX, TIP, 0];
    const DUR = 1300, T = 12000, HOLD = loops === Infinity ? Infinity : loops * T;
    const ease = u => (u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    let step = 0, from = FREE, to = FREE, now = 0, t0 = 0, settled = true, calm = false, belt0 = 0;
    const quiet = () => calm || D.reducedMotion();
    const draw = () => {
      const u = settled ? 1 : Math.min(1, (now - t0) / DUR), e = ease(u);
      if (u >= 1) settled = true;
      const p = from.map((a, k) => a + (to[k] - a) * e);
      const wob = step === 0 && !quiet() && now < HOLD ? Math.sin(now / 90) * 2.2 + Math.sin(now / 37) * 1.2 : 0;
      drillG.setAttribute("transform", `translate(${p[0]} ${p[1]}) rotate(${p[2] + wob})`);
      clamp.classList.toggle("s-pr-set", step > 0 && settled);
      const on = step > 0;
      const el = on && !quiet() ? Math.min(Math.max(0, now - belt0), HOLD) : 0;
      tiles.forEach((t, i) => {
        const x = X0 + ((i * PITCH + el * RUN / T) % RUN);
        t.g.setAttribute("transform", `translate(${x} 852)`);
        t.ok.setAttribute("opacity", on && x + 22 > SX + 4 ? 1 : 0);
      });
    };
    const show = (k, instant) => {
      step = k; calm = instant;
      from = to; to = k === 0 ? FREE : SET;
      now = t0 = D.now();
      if (!(k > 0 && belt0 && to === from)) belt0 = now + (instant ? 0 : DUR);
      settled = instant || from === to;
      root.classList.toggle("s-pr-on", k > 0);
      root.classList.toggle("s-pr-mapon", k > 1);
      root.classList.toggle("s-pr-instant", instant);
      belt.classList.toggle("s-pr-run", k > 0 && !instant);
      draw();
    };

    const SAY = [
      "A Copilot power drill hangs loose at the left, tilted and wobbling with sparks at its bit: one agent, held by hand. To its right a conveyor of grey pull request tiles runs under a gantry with an empty, dashed drill outline. The second heading line asks how agents join a production line.",
      "The drill swings into the gantry and is bolted in by two blue clamps, bit down inside a blast shield. The belt starts: pull requests pass under the bit and leave the station green, through an exit gate. The heading's second line becomes: Workflows bolt them to the line.",
      "Six numbered blue pins map the band onto the station: 1 the belt, rails of the CI/CD you run; 2 the clamp, swap in any engine; 3 the blast shield, contain it; 4 the exit gate, declared outputs only; 5 the work order clipped to the post, a prompt; 6 the v1 tag, a spark to tune.",
    ];
    const st = stepper(2, {
      el: root,
      onStep: (k, n, o) => show(k, o.instant || D.reducedMotion() || (k === 0 && o.direction > 0) || (k === n && o.direction < 0)),
      describe: k => SAY[k],
    });
    return {
      group: "process",
      notes: "What: Agents are power tools; agentic workflows bolt them into a station on the production line you already run. The drill starts loose, gets clamped in, and the belt of pull requests starts moving. Last step pins the band's six slides onto the station: rails, clamp, shield, exit gate, work order, v1. Conceptual picture, no data.\nWhy: Answer the band's question with one image the room can sketch: stop holding the tool, mount it, guard it, and decide what may leave the station.\nWhen: Opens the Agents are Power Tools band, before CI/CD already runs the script. Press Next twice: clamp the drill, then map the band.",
      el: root,
      ...st,
      ...(window.location.protocol !== "file:" ? { graph: {
        operators: { pins: { op: "StepRise", params: { count: 2 } } },
        tracks: { version: 1, bpm: 60, rowsPerBeat: 1000, tracks: {
          reveal: [{ row: 0, value: 0, interp: "linear" }, { row: 900, value: 1 }],
        } },
        stepMs: 900,
        stillMs: 0,
      } } : {}),
      remaining() { return settled ? 0 : Math.max(0, DUR - (now - t0)); },
      tick(t) { now = t; draw(); },
    };
  },
});
