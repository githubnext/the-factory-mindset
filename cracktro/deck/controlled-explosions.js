window.CracktroDeck.slide({
  id: "controlled-explosions",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame, px, rows }) => {
    const P = "s-ce";
    const aw = window.CracktroDeck.aw;
    // scene units (the SVG is 930 x 880 at slide x 930, y 150); one cylinder centred on CX
    const CX = 280, HEAD = 250, WALL_TOP = 272, WALL_BOT = 602, R = 62, ROD = 250, PIN = 44, PH = 74;
    const CY = 290 + PIN + ROD + R; // crank centre: the piston top sits at y 290 at top dead centre
    const CYCLE = 1600; // one four-stroke cycle: two crank turns, one firing
    const GX = CX - 52; // the valve the agent's work leaves through at step 4
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 150px; width: 840px; }
      .${P}-h > span { display: block; white-space: nowrap; }
      .u-slide .${P}-lede { position: absolute; left: var(--u-mx); top: 448px; width: 860px; margin: 0; font-size: 32px; line-height: 1.35; }
      .${P}-rows { position: absolute; left: var(--u-mx); top: 588px; width: 820px; margin: 0; padding: 0; list-style: none; }
      .${P}-row { height: 112px; border-top: var(--u-stroke) solid var(--u-rule); padding-top: 18px; box-sizing: border-box;
        opacity: 0; transform: translateY(14px); transition: opacity .45s, transform .45s cubic-bezier(.2,.9,.2,1); }
      .${P}-row.is-on { opacity: 1; transform: none; }
      .${P}-k { display: block; margin-bottom: 12px; font: 400 20px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; color: var(--u-blue-ink); }
      .${P}-map { display: flex; align-items: baseline; gap: 18px; font: 400 36px/1.1 var(--sans); white-space: nowrap; }
      .${P}-src { color: var(--u-ink-2); }
      .${P}-to { color: var(--u-blue); }
      .${P}-dst { color: var(--u-ink); }
      .${P}-rows.is-agent .${P}-src { color: var(--u-ink-3); }
      .${P}-dst { opacity: 0; transition: opacity .45s; }
      .${P}-to { opacity: .35; transition: opacity .45s; }
      .${P}-rows.is-agent .${P}-dst, .${P}-rows.is-agent .${P}-to { opacity: 1; }
      .${P}-rows.is-agent .${P}-row:nth-child(2) .${P}-dst { transition-delay: .15s; }
      .${P}-rows.is-agent .${P}-row:nth-child(3) .${P}-dst { transition-delay: .3s; }
      .${P}-rows.is-agent .${P}-dst { color: var(--u-blue-ink); }
      .${P}-scene { position: absolute; left: 930px; top: 150px; width: 930px; height: 880px; overflow: visible; }
      .${P}-car { fill: none; stroke: var(--u-muted); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
      .${P}-person { fill: none; stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-ring { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 3; }
      .${P}-metal { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; transition: stroke .4s, fill .4s; }
      .${P}-thin { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-dash { fill: none; stroke: var(--u-muted); stroke-width: 2; stroke-dasharray: 4 6; }
      .${P}-flash { fill: var(--u-orange); }
      .${P}-spark { fill: none; stroke: var(--u-blue); stroke-width: 3; stroke-linecap: round; opacity: 0; }
      .${P}-wire { fill: none; stroke: var(--u-blue); stroke-width: 2; stroke-dasharray: 6 6; opacity: 0; transition: opacity .4s; }
      .${P}-needle { stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; }
      .${P}-cl { font: 400 20px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-blue-ink); opacity: 0; transition: opacity .4s; }
      .${P}-lead { stroke: var(--u-blue); stroke-width: 2; opacity: 0; transition: opacity .4s; }
      .${P}-alt { opacity: 0; transition: opacity .45s; }
      .${P}-scene .${P}-eng { transition: opacity .5s; }
      .${P}-pr { fill: var(--u-canvas); stroke: var(--u-green); stroke-width: 2; }
      .${P}-prt { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-green-ink); text-anchor: middle; }
      .${P}-out { fill: none; stroke: var(--u-green); stroke-width: 2.5; }
      .${P}-head { fill: var(--u-green); }
      .${P}-ag { fill: var(--u-blue-ink); }
      .${P}-agt { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-canvas); text-anchor: middle; }
      .${P}-gap { fill: var(--u-canvas); }
      /* lit layers: 1 containment, 2 control, 3 feedback; 4 the agent swaps in */
      .${P}-s1 .${P}-l1 .${P}-metal, .${P}-s2 .${P}-l2 .${P}-metal, .${P}-s3 .${P}-l3 .${P}-metal { stroke: var(--u-blue); stroke-width: 3; fill: #e6efff; }
      .${P}-s1 .${P}-c1, .${P}-s2 .${P}-c2, .${P}-s3 .${P}-c3 { opacity: 1; }
      .${P}-s2 .${P}-spark { opacity: var(--${P}-spark, 0); }
      .${P}-s3 .${P}-wire { opacity: 1; }
      .${P}-s4 .${P}-eng { opacity: 0; }
      .${P}-s4 .${P}-alt { opacity: 1; }
      .${P}-s4 .${P}-cl.${P}-old { opacity: 0; }
      .${P}-s4 .${P}-car { stroke: var(--u-rule); }
      .${P}-agent, .${P}-rise { transform-box: fill-box; transform-origin: center; }
      .${P}-rise { transform: translateY(-96px) scale(.4); transition: transform .7s cubic-bezier(.2,.9,.2,1); }
      .${P}-s4 .${P}-rise { transform: none; }
      .${P}-s4 .${P}-agent { animation: ${P}-work 1.6s ease-in-out .6s var(--${P}-loops, 8) both; }
      @keyframes ${P}-work { 0%, 100% { transform: none; } 50% { transform: scale(1.06); } }
      .${P}-still, .${P}-still * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) {
        .${P}, .${P} * { transition: none !important; animation: none !important; }
      }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const ln = (x1, y1, x2, y2, cls) => s("line", { x1, y1, x2, y2, class: cls });
    const rect = (x, y, width, height, cls, rx = 0) => s("rect", { x, y, width, height, rx, class: cls });
    // a direct label: one or more text lines; `alt` lines replace them at step 4 in the same place
    const callout = (n, x, y, anchor, lines, alt, lead) => s("g", {},
      lead ? s("path", { d: lead, class: `${P}-lead ${P}-c${n}` }) : null,
      s("text", { x, y, "text-anchor": anchor, class: `${P}-cl ${P}-c${n} ${P}-old` },
        lines.map((t, i) => s("tspan", { x, dy: i ? 26 : 0 }, t))),
      s("text", { x, y, "text-anchor": anchor, class: `${P}-cl ${P}-alt` },
        alt.map((t, i) => s("tspan", { x, dy: i ? 26 : 0 }, t))));

    // car cutaway: hood, bumper, firewall, windshield, roof, floor and wheels; muted so the engine leads
    const car = s("g", { class: `${P}-car` },
      s("path", { d: "M500 150 L70 150 Q24 150 24 196 L24 690 Q24 724 58 724" }),
      s("path", { d: "M500 150 L500 760 L930 760 M500 150 L660 40 L930 40" }),
      s("circle", { cx: 112, cy: 800, r: 56 }), s("circle", { cx: 112, cy: 800, r: 20 }),
      s("circle", { cx: 860, cy: 800, r: 56 }), s("circle", { cx: 860, cy: 800, r: 20 }),
      s("path", { d: "M500 300 L626 326 L626 352" }));
    // the driver: a mascot head, seated, hands on the wheel, feet on the pedals just past the firewall
    const clipId = `${P}-clip`;
    const driver = s("g", {},
      s("path", { d: "M890 400 L872 650 L730 660", class: `${P}-car` }),
      s("path", { d: "M800 430 L790 622 L652 630 L568 732 L538 716", class: `${P}-person` }),
      s("path", { d: "M796 476 L716 548 L664 500", class: `${P}-person` }),
      s("ellipse", { cx: 650, cy: 494, rx: 12, ry: 58, transform: "rotate(-18 650 494)", class: `${P}-thin` }),
      ln(650, 494, 590, 352, `${P}-thin`),
      s("defs", {}, s("clipPath", { id: clipId, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" }))),
      s("circle", { cx: 802, cy: 380, r: 48, class: `${P}-ring` }),
      s("image", { href: aw.avatars.mona, x: 758, y: 336, width: 88, height: 88, "clip-path": `url(#${clipId})`, "aria-hidden": "true" }));

    // engine parts that move (updated in draw)
    const flash = rect(202, WALL_TOP, 156, 18, `${P}-flash`);
    const burst = s("path", { class: `${P}-flash`, d: "" });
    const piston = s("g", {}, rect(206, 0, 148, PH, `${P}-metal`, 6), ln(206, 16, 354, 16, `${P}-thin`), ln(206, 28, 354, 28, `${P}-thin`));
    const rod = ln(CX, 0, CX, 0, `${P}-metal`);
    rod.setAttribute("style", "stroke-width:14;stroke-linecap:round");
    const rodCore = ln(CX, 0, CX, 0, "");
    rodCore.setAttribute("style", "stroke:var(--u-canvas);stroke-width:8;stroke-linecap:round");
    const crankArm = ln(CX, CY, CX, CY - R, `${P}-thin`);
    const needle = ln(560, 316, 560, 296, `${P}-needle`);

    const engine = s("g", { class: `${P}-eng` },
      s("path", { d: `M180 ${WALL_BOT} L180 680 Q180 750 250 750 L310 750 Q380 750 380 680 L380 ${WALL_BOT}`, class: `${P}-thin` }),
      s("circle", { cx: CX, cy: CY, r: R, class: `${P}-dash` }),
      flash, burst, rod, rodCore, crankArm, piston,
      s("circle", { cx: CX, cy: CY, r: 8, class: `${P}-thin` }));
    // layer 1: cylinder head and walls (stay at step 4 as the sandbox)
    const walls = s("g", { class: `${P}-l1` },
      rect(180, HEAD, 200, WALL_TOP - HEAD, `${P}-metal`, 4),
      rect(180, WALL_TOP, 22, WALL_BOT - WALL_TOP, `${P}-metal`),
      rect(358, WALL_TOP, 22, WALL_BOT - WALL_TOP, `${P}-metal`));
    // layer 2: spark plug through the head
    const spark = s("path", { class: `${P}-spark ${P}-eng`, d: `M${CX} 290 l-14 -2 M${CX} 290 l14 -2 M${CX} 290 l-8 10 M${CX} 290 l8 10` });
    const plug = s("g", { class: `${P}-l2` },
      rect(CX - 10, 228, 20, 44, `${P}-metal`),
      rect(CX - 20, 208, 40, 22, `${P}-metal`, 3),
      rect(CX - 12, 168, 24, 42, `${P}-metal`, 8),
      ln(CX, WALL_TOP, CX, 284, `${P}-thin`));
    // layer 2 also: a valve in the head (it opens at step 4 to let the agent's work out)
    const valve = s("g", { class: `${P}-l2 ${P}-eng` },
      rect(GX - 3, 196, 6, WALL_TOP - 202, `${P}-metal`),
      rect(GX - 16, WALL_TOP - 6, 32, 8, `${P}-metal`, 2));
    // layer 3: a sensor on the block, wired to the dashboard gauge in front of the driver (at step 4 the gauge reads the pull request)
    const sensor = s("g", { class: `${P}-l3` },
      s("path", { d: "M380 500 C 450 500, 430 330, 538 316", class: `${P}-wire ${P}-eng` }),
      rect(380, 486, 22, 30, `${P}-metal ${P}-eng`, 4),
      s("circle", { cx: 560, cy: 316, r: 24, class: `${P}-metal` }),
      needle);
    // step 4: the agent inside the same walls; a floor closes the sandbox, the plug stays (permissions), a valve beside it
    // lets work out only as a pull request (safe outputs), and the driver's gauge now reads the pull request (review, checks)
    const agent = s("g", { class: `${P}-alt` },
      s("defs", {}, s("marker", { id: `${P}-arr`, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
        s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` }))),
      rect(180, WALL_BOT, 200, 22, `${P}-ring`, 4),
      rect(GX - 14, HEAD - 2, 28, WALL_TOP - HEAD + 4, `${P}-gap`),
      s("path", { d: `M${GX} 398 L${GX} 118`, class: `${P}-out`, "marker-end": `url(#${P}-arr)` }),
      s("path", { d: `M${GX + 90} 94 C 440 94, 470 300, 536 316`, class: `${P}-wire` }),
      rect(GX - 90, 74, 180, 40, `${P}-pr`, 20),
      s("text", { x: GX, y: 101, class: `${P}-prt` }, "Pull request"),
      s("g", { class: `${P}-rise` }, s("g", { class: `${P}-agent` },
        rect(CX - 66, 400, 132, 48, `${P}-ag`, 24),
        s("text", { x: CX, y: 431, class: `${P}-agt` }, "agent"))));

    const callouts = s("g", {},
      callout(1, 160, 420, "end", ["Cylinder", "wall"], ["Sandbox"], "M166 444 L180 444"),
      callout(2, 312, 196, "start", ["Spark", "timing"], ["Permissions"], ""),
      callout(2, GX - 22, 196, "end", ["Valves"], ["Safe outputs"], ""),
      callout(3, 590, 236, "start", ["Sensors"], ["Review,", "checks"], ""));

    const scene = s("svg", { class: `${P}-scene`, viewBox: "0 0 930 880", "aria-hidden": "true", focusable: "false" },
      car, driver, engine, walls, plug, valve, spark, sensor, agent, callouts);

    const ROWS = [
      ["01 · Containment", "Cylinder wall", "Sandbox"],
      ["02 · Control", "Spark, valves", "Permissions, safe outputs"],
      ["03 · Feedback", "Sensors", "Review, checks"],
    ];
    const rows = h("ol", { class: `${P}-rows` }, ROWS.map(([k, a, b]) => h("li", { class: `${P}-row` },
      h("span", { class: `${P}-k` }, k),
      h("span", { class: `${P}-map` }, h("span", { class: `${P}-src` }, a), h("span", { class: `${P}-to`, "aria-label": "becomes" }, "→"), h("span", { class: `${P}-dst` }, b)))));

    const root = frame(`u-process ${P}`, eyebrow("Controlled explosions"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Engineering makes"), h("span", {}, "the dangerous"), h("span", { class: "u-em" }, "ordinary.")),
      h("p", { class: `u-lede ${P}-lede` }, "Thousands of explosions a minute by your feet, and nobody flinches."),
      rows, scene);
    const slideEl = root.firstChild;
    slideEl.style.setProperty(`--${P}-loops`, (n => (n === Infinity ? "infinite" : String(n)))(window.CracktroDeck.animationLoops()));
    const rowEls = [...rows.children];

    // one frame of the four-stroke cycle at phase u in [0, 1): two crank turns, firing at the start
    const draw = u => {
      const th = u * 4 * Math.PI;
      const px = CX + R * Math.sin(th), py = CY - R * Math.cos(th);
      const pinY = py - Math.sqrt(ROD * ROD - (px - CX) * (px - CX));
      const top = pinY - PIN;
      piston.setAttribute("transform", `translate(0 ${top.toFixed(1)})`);
      [rod, rodCore].forEach(l => { l.setAttribute("x1", px.toFixed(1)); l.setAttribute("y1", py.toFixed(1)); l.setAttribute("y2", pinY.toFixed(1)); });
      crankArm.setAttribute("x2", px.toFixed(1)); crankArm.setAttribute("y2", py.toFixed(1));
      const f = th < 0.85 * Math.PI ? 1 - th / (0.85 * Math.PI) : 0; // the burn fades through the power stroke
      flash.setAttribute("height", Math.max(0, top - WALL_TOP).toFixed(1));
      flash.style.opacity = (f * 0.9).toFixed(3);
      const r = 24 + 44 * (1 - f);
      burst.setAttribute("d", f > 0 ? Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * 2 * Math.PI, rr = i % 2 ? r * 0.45 : r;
        return `${i ? "L" : "M"}${(CX + rr * Math.cos(a)).toFixed(1)} ${(WALL_TOP + 22 + rr * 0.6 * Math.sin(a)).toFixed(1)}`;
      }).join("") + "Z" : "");
      burst.style.opacity = f.toFixed(3);
      slideEl.style.setProperty(`--${P}-spark`, th < 0.25 * Math.PI ? "1" : "0");
      const ang = -50 + 40 * f + 10 * Math.sin(th / 2); // the gauge twitches with each firing
      needle.setAttribute("x2", (560 + 20 * Math.sin(ang * Math.PI / 180)).toFixed(1));
      needle.setAttribute("y2", (316 - 20 * Math.cos(ang * Math.PI / 180)).toFixed(1));
    };
    const HELD = 0.06; // a still shows the moment just after ignition
    let step = 0, start = 0, held = false;
    const paint = () => {
      for (let i = 1; i <= 4; i++) slideEl.classList.toggle(`${P}-s${i}`, i === 4 ? step >= 4 : step >= i);
      rowEls.forEach((r, i) => r.classList.toggle("is-on", step > i));
      rows.classList.toggle("is-agent", step >= 4);
    };
    const go = (n, jump) => {
      step = n;
      slideEl.classList.toggle(`${P}-still`, !!jump || window.CracktroDeck.reducedMotion());
      paint();
      if (jump && !window.CracktroDeck.reducedMotion()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
    };
    const SAY = [
      "A flat cutaway of a car: one engine cylinder fires again and again, an orange explosion pushing the piston down, just past the feet of a calm driver holding the wheel. Illustrative.",
      "Containment: the cylinder wall and head light up. Row 01: cylinder wall.",
      "Control: the spark plug fires only at the right moment and a valve decides what leaves. Row 02: spark and valves.",
      "Feedback: a sensor on the engine is wired to a gauge in front of the driver, twitching with every firing. Row 03: sensors.",
      "The blast rises into an agent inside the same walls, now the sandbox, under the plug, now permissions; its work leaves only through the valve, as a pull request: safe outputs. The driver's gauge now reads the pull request: review and checks. The rows fill in: sandbox; permissions, safe outputs; review, checks. Engineering makes the dangerous ordinary.",
    ];
    const st = stepper(4, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        if (via === "still") { step = k; held = true; slideEl.classList.add(`${P}-still`); paint(); draw(HELD); return; }
        if (via === "enter") { start = window.CracktroDeck.now(); held = false; draw(HELD); }
        go(k, via === "enter");
      },
      describe: k => SAY[k],
    });
    return {
      group: "process",
      notes:
        "What: You drive to work sitting just behind thousands of small explosions a minute, and nobody flinches: the cylinder contains each blast, the spark fires only on time, sensors report to the driver.\nWhy: Safety is engineering, not courage; agents become routine with the same three layers: a sandbox, declared permissions and safe outputs, and review and checks. An illustrative analogy, not a guarantee: agents are less predictable than physics.\nWhen: Second in the Design the line band; press through the three layers, land on the agent in the engine, then show how gh-aw builds the sandbox.",
      el: root,
      ...st,
      tick(t) {
        if (held || window.CracktroDeck.reducedMotion()) { draw(HELD); return; }
        const e = Math.min(t - start, window.CracktroDeck.animationLoops() * CYCLE - 1);
        draw((e % CYCLE) / CYCLE);
      },
    };
  },
});
