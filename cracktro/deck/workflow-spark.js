// "Version one is a spark": a before/after trace of a synthetic weekly deck refresh. Step 0 shows version one: three
// parallel pipes pull the same pile of pull requests into three charts, each fetch throwing sparks of waste, and a
// fetch counter reads 3. Step 1 reads the trace: every pipe carries the identical request. Step 2 ships version two:
// one pipe fetches into a shared snapshot that feeds all three charts, the old pipes fade to ghosts and the counter
// counts down 3 -> 1. The safety rail underneath never changes. Synthetic data, labelled on stage.
// Packets and the counter run on the deck clock (`tick`); ambient motion is capped by animationLoops and dropped
// under reduced motion and stills, the steps remain.
window.CracktroDeck.slide({
  id: "workflow-spark",
  scope: true,
  css: `
    .s-ws-h { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 104px; margin: 0; font-size: 76px; line-height: 1.04; }
    .s-ws-h > span { display: block; line-height: 1.12; }
    .s-ws-l2 { display: grid !important; }
    .s-ws-l2 > span { grid-area: 1 / 1; opacity: 0; transition: opacity .45s ease; }
    .s-ws-l2 > span.s-ws-show { opacity: 1; }
    .s-ws-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
    .s-ws-k { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-ws-t { font: 400 30px/1 var(--sans); fill: var(--u-ink); }
    .s-ws-m { font: 400 24px/1 var(--mono); fill: var(--u-ink); }
    .s-ws-k, .s-ws-t, .s-ws-m { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; stroke-linejoin: round; }
    .s-ws-pill rect { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; }
    .s-ws-pill text { font: 400 19px/1 var(--mono); letter-spacing: .1em; fill: var(--u-ink); }
    .s-ws-tile rect { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
    .s-ws-tile g { fill: var(--u-ink-3); }
    .s-ws-po { fill: none; stroke: var(--u-ink); stroke-width: 26; stroke-linecap: round; }
    .s-ws-pi { fill: none; stroke: var(--u-canvas); stroke-width: 18; stroke-linecap: round; }
    .s-ws-v2 .s-ws-po { stroke: var(--u-blue); }
    .s-ws-valve { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
    .s-ws-pk { fill: var(--u-blue); }
    .s-ws-gh { fill: var(--u-ink); }
    .s-ws-spark { stroke: var(--u-mustard); stroke-width: 5; stroke-linecap: round; }
    .s-ws-dup rect { fill: color-mix(in srgb, var(--u-mustard) 16%, var(--u-canvas)); stroke: var(--u-mustard); stroke-width: 2; }
    .s-ws-dup text { font: 400 24px/1 var(--mono); fill: var(--u-ink); }
    .s-ws-same { fill: var(--u-mustard-ink); }
    .s-ws-chart rect.s-ws-box { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
    .s-ws-glyph { fill: none; stroke: var(--u-ink-3); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
    .s-ws-glyph-f { fill: var(--u-ink-3); }
    .s-ws-ok { fill: var(--u-blue); }
    .s-ws-snap rect { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 4; }
    .s-ws-snap text { font: 400 24px/1 var(--mono); fill: var(--u-blue-ink); text-anchor: middle; paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; }
    .s-ws-branch { fill: none; stroke: var(--u-blue); stroke-width: 5; stroke-dasharray: 2 12; stroke-linecap: round; }
    .s-ws-num { font: 400 250px/1 var(--sans); fill: var(--u-ink); text-anchor: middle; letter-spacing: -.04em; }
    .s-ws-dup text, .s-ws-pill text { paint-order: stroke; stroke: color-mix(in srgb, var(--u-mustard) 16%, var(--u-canvas)); stroke-width: 6px; }
    .s-ws-pill text { stroke: var(--u-canvas); }
    .s-ws-tag rect { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
    .s-ws-tag line { stroke: var(--u-ink); stroke-width: 3; }
    .s-ws-tag text { font: 400 40px/1 var(--mono); fill: var(--u-ink); text-anchor: middle; paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; }
    .s-ws-fade { transition: opacity .5s ease; }
    .s-ws-x .s-ws-v1 { opacity: .16; }
    .s-ws-v2, .s-ws-trace, .s-ws-after { opacity: 0; }
    .s-ws-x .s-ws-v2, .s-ws-x .s-ws-after, .s-ws-t1 .s-ws-trace { opacity: 1; }
    .s-ws-x .s-ws-before { opacity: 0; }
    .s-ws-safety { position: absolute; top: 926px; left: var(--u-mx); right: var(--u-mx); height: 72px;
      border-top: var(--u-stroke) solid var(--u-ink); padding-top: 20px; display: flex; align-items: center; gap: 18px;
      font-size: 40px; box-sizing: border-box; height: auto; background: var(--u-canvas); }
    .s-ws-safety svg { flex: 0 0 48px; fill: var(--u-blue-ink); }
    .s-ws-safety span { margin-left: auto; color: var(--u-ink-2); font-size: 32px; }
    .active .s-ws-spark { animation: s-ws-blink .3s steps(2) var(--s-ws-n, infinite); }
    .still .s-ws-l2 > span, .still .s-ws-fade, .motion-off .s-ws-l2 > span, .motion-off .s-ws-fade { transition: none !important; }
    .still .s-ws-svg *, .motion-off .s-ws-svg * { animation: none !important; }
    @media (prefers-reduced-motion: reduce) {
      .s-ws-l2 > span, .s-ws-fade { transition: none !important; }
      .active .s-ws-spark { animation: none; }
    }
    @keyframes s-ws-blink { 50% { opacity: 0; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const D = window.CracktroDeck, aw = D.aw;
    const LANES = [490, 640, 790], X0 = 430, X1 = 1250, SNAP = 900;
    const CHARTS = ["PR volume", "PR size", "Merge time"];

    // A loose pile of pull request tiles, left.
    const pile = s("g", {},
      s("text", { x: 96, y: 404, class: "s-ws-k" }, "Last week's PRs"),
      ...[[118, 452, -3], [104, 512, 2], [126, 572, -1], [100, 632, 3], [122, 692, -2], [108, 752, 1], [130, 812, -3]]
        .map(([x, y, r]) => s("g", { class: "s-ws-tile", transform: `rotate(${r} ${x + 140} ${y})` },
          s("rect", { x, y: y - 26, width: 280, height: 52, rx: 10 }),
          s("g", {}, aw.icon("pr", x + 30, y, 28, null),
            s("rect", { x: x + 58, y: y - 6, width: 150 - (y % 3) * 30, height: 12, rx: 6 })))));

    // Version one: three parallel pipes, one fetch valve each, sparks of waste.
    const pipe = d => s("g", {}, s("path", { d, class: "s-ws-po" }), s("path", { d, class: "s-ws-pi" }));
    const sparks = (x, y) => s("g", {},
      ...[[-14, -18, -34, -40], [14, -18, 34, -40], [-20, -6, -44, -8], [20, -6, 44, -8]]
        .map(([a, b, c, d2]) => s("line", { x1: x + a, y1: y + b, x2: x + c, y2: y + d2, class: "s-ws-spark" })));
    const v1Packets = [];
    const v1 = s("g", { class: "s-ws-v1 s-ws-fade", "data-cr-chart-mark": "" },
      ...LANES.map(y => pipe(`M${X0} ${y}H${X1}`)),
      ...LANES.flatMap(y => [0, 1, 2].map(i => {
        const p = s("rect", { width: 12, height: 12, x: -6, y: -6, rx: 2, class: "s-ws-pk", "data-cr-chart-mark": "" });
        v1Packets.push({ p, y, i });
        return p;
      })),
      ...LANES.map(y => s("circle", { cx: 540, cy: y, r: 24, class: "s-ws-valve" })));
    const sparkG = s("g", { class: "s-ws-before s-ws-fade" }, ...LANES.map(y => sparks(540, y - 6)),
      ...LANES.map(y => s("g", { class: "s-ws-gh" }, aw.icon("github", 540, y, 26, null))));

    // The trace: every pipe carries the identical request.
    const trace = s("g", { class: "s-ws-trace s-ws-fade" },
      ...LANES.map(y => s("g", { class: "s-ws-dup" },
        s("rect", { x: 600, y: y - 68, width: 380, height: 40, rx: 6 }),
        s("text", { x: 616, y: y - 40 }, "fetch PRs · last 7 days"))),
      s("text", { x: 1000, y: LANES[0] - 40, class: "s-ws-m s-ws-same" }, "= same"),
      s("text", { x: 1000, y: LANES[1] - 40, class: "s-ws-m s-ws-same" }, "= same"),
      s("text", { x: 1000, y: LANES[2] - 40, class: "s-ws-m s-ws-same" }, "= same"));

    // Version two: one pipe into a shared snapshot that feeds all three charts.
    const v2Packets = [0, 1, 2].map(() => s("rect", { width: 12, height: 12, x: -6, y: -6, rx: 2, class: "s-ws-pk", "data-cr-chart-mark": "" }));
    const v2 = s("g", { class: "s-ws-v2 s-ws-fade" },
      pipe(`M${X0} ${LANES[1]}H${SNAP - 60}`),
      ...v2Packets,
      s("circle", { cx: 540, cy: LANES[1], r: 24, class: "s-ws-valve", style: "stroke: var(--u-blue)" }),
      s("g", { class: "s-ws-gh" }, aw.icon("github", 540, LANES[1], 26, null)),
      ...LANES.map(y => s("path", { d: `M${SNAP + 70} ${LANES[1]}C${SNAP + 190} ${LANES[1]} ${SNAP + 190} ${y} ${X1} ${y}`, class: "s-ws-branch" })),
      s("g", { class: "s-ws-snap" },
        s("rect", { x: SNAP - 70, y: LANES[1] - 46, width: 140, height: 92, rx: 12 }),
        s("text", { x: SNAP, y: LANES[1] - 6 }, "one"),
        s("text", { x: SNAP, y: LANES[1] + 24 }, "snapshot")),
      s("text", { x: SNAP, y: LANES[1] + 92, class: "s-ws-m", "text-anchor": "middle", style: "fill: var(--u-blue-ink)" }, "fetch once, reuse ×3"));
    const legend = s("g", {}, s("circle", { cx: 484, cy: 396, r: 18, class: "s-ws-valve", style: "stroke-width: 3" }),
      s("g", { class: "s-ws-gh" }, aw.icon("github", 484, 396, 20, null)),
      s("text", { x: 514, y: 404, class: "s-ws-k" }, "= one fetch from the GitHub API"));

    // Three charts, right; a check that the numbers still match after the change.
    const glyphs = [
      x => s("g", { class: "s-ws-glyph-f" }, ...[30, 46, 22, 52, 38].map((v, i) => s("rect", { x: x + i * 16, y: -v / 2 + 4, width: 10, height: v, rx: 2 }))),
      x => s("g", { class: "s-ws-glyph-f" }, ...[[0, 18], [14, 4], [28, 12], [40, -14], [54, 8], [68, -4]].map(([dx, dy]) => s("circle", { cx: x + dx, cy: dy, r: 5 }))),
      x => s("path", { class: "s-ws-glyph", d: `M${x} 18L${x + 18} 0L${x + 36} 8L${x + 54} -16L${x + 74} -8` }),
    ];
    const charts = s("g", { class: "s-ws-chart" },
      ...LANES.map((y, i) => s("g", { transform: `translate(0 ${y})` },
        s("rect", { x: X1, y: -50, width: 310, height: 100, rx: 12, class: "s-ws-box" }),
        s("text", { x: X1 + 22, y: 10, class: "s-ws-t" }, CHARTS[i]),
        glyphs[i](X1 + 206))),
      s("g", { class: "s-ws-after s-ws-fade" },
        ...LANES.map(y => s("g", { class: "s-ws-ok" }, s("circle", { cx: X1 + 310, cy: y - 50, r: 20 }),
          aw.icon("check", X1 + 310, y - 50, 26, "var(--u-canvas)"))),
        s("text", { x: X1, y: LANES[2] + 92, class: "s-ws-k", style: "fill: var(--u-blue-ink)" }, "Charts still match")));

    // Fetch counter that counts down 3 -> 1, and the version tag.
    const CX = 1748, NUM_Y = 720;
    const num = s("text", { x: CX, y: NUM_Y, class: "s-ws-num" }, "3");
    const tagText = s("text", { x: CX, y: 878 }, "v1");
    const counter = s("g", {},
      s("text", { x: CX, y: 404, class: "s-ws-k", "text-anchor": "middle" }, "Fetches per run"),
      s("g", { "data-cr-chart-mark": "" }, num),
      s("g", { class: "s-ws-tag" },
        s("line", { x1: CX, y1: 806, x2: CX, y2: 820 }),
        s("rect", { x: CX - 70, y: 820, width: 140, height: 80, rx: 14 }),
        s("circle", { cx: CX, cy: 836, r: 6, fill: "var(--u-ink)" }),
        tagText),
      s("g", { class: "s-ws-before s-ws-fade" }, sparks(CX + 74, 856)));

    const pillW = 156;
    const synth = s("g", { class: "s-ws-pill" },
      s("rect", { x: 1060, y: 380, width: pillW, height: 34, rx: 17 }),
      s("text", { x: 1060 + pillW / 2, y: 404, "text-anchor": "middle" }, "SYNTHETIC"));
    const svg = s("svg", { class: "s-ws-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true", "data-cr-chart": "" },
      pile, legend, synth, v1, sparkG, v2, trace, charts, counter);

    const L2 = [
      "version one is a spark: it runs, with waste.",
      "each chart fetches the same pull requests.",
      "version two fetches once, not three times.",
    ];
    const l2Spans = L2.map((t, i) => h("span", { class: i === 2 ? "u-em" : "" }, t));
    const safety = h("div", { class: "s-ws-safety" },
      s("svg", { width: 48, height: 48, viewBox: "0 0 52 52", "aria-hidden": "true" }, aw.icon("shieldCheck", 26, 26, 48, null)),
      "Safety is never an experiment.",
      h("span", {}, "v1 and v2: read-only agent, you review the pull request."));
    const root = frame("u-process s-ws", eyebrow("Version one is a spark"),
      h("h2", { class: "u-h s-ws-h" }, h("span", {}, "Read the traces:"), h("span", { class: "s-ws-l2" }, ...l2Spans)),
      svg, safety);

    const loops = D.animationLoops();
    const cap = c => (loops === Infinity ? "infinite" : String(Math.max(1, Math.round(loops * 8 / c))));
    root.style.setProperty("--s-ws-n", cap(.3));
    const T = 4000, HOLD = loops === Infinity ? Infinity : loops * T * 2, DUR = 1100;
    const ease = u => (u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    let step = 0, now = 0, t0 = 0, from = 0, to = 0, calm = true;
    const quiet = () => calm || D.reducedMotion();
    const draw = () => {
      const u = quiet() ? 1 : Math.min(1, Math.max(0, (now - t0) / DUR));
      // count down digit by digit (3, 2, 1), each digit dropping in from above
      const r = from + (to - from) * ease(u), d = Math.round(r), f = r - d;
      num.textContent = String(3 - d);
      num.setAttribute("transform", `translate(0 ${f * 60})`);
      const el = quiet() ? 0 : Math.min(now, HOLD);
      const run = (X1 - X0 - 30);
      v1Packets.forEach(({ p, y, i }) => {
        const x = X0 + 15 + ((i / 3 + el / T) % 1) * run;
        p.setAttribute("transform", `translate(${x} ${y})`);
      });
      const run2 = SNAP - 60 - X0 - 30;
      v2Packets.forEach((p, i) => {
        const x = X0 + 15 + ((i / 3 + el / T * 1.8) % 1) * run2;
        p.setAttribute("transform", `translate(${x} ${LANES[1]})`);
      });
    };
    const show = (k, instant) => {
      step = k; calm = instant;
      from = to; to = k === 2 ? 2 : 0;
      if (instant) from = to;
      t0 = D.now();
      root.classList.toggle("s-ws-t1", k === 1);
      root.classList.toggle("s-ws-x", k === 2);
      l2Spans.forEach((sp, i) => sp.classList.toggle("s-ws-show", i === k));
      tagText.textContent = k === 2 ? "v2" : "v1";
      draw();
    };

    const SAY = [
      "Version one of a synthetic weekly deck refresh. A loose pile of last week's pull requests sits at the left. Three separate grey pipes, each with its own fetch valve throwing yellow sparks, carry blue packets to three charts: PR volume, PR size and merge time. A big counter at the right reads 3 fetches per run under a hanging v1 tag.",
      "The trace is read: a yellow highlight on each pipe shows the identical request, fetch PRs, last 7 days, marked equals same on all three.",
      "Version two: the three grey pipes fade to ghosts. One blue pipe fetches into a single snapshot box, which feeds all three charts over dotted reuse lines. The counter rolls from 3 to 1, the tag reads v2, sparks stop and each chart gets a check: charts still match. The safety rail below is unchanged.",
    ];
    const st = stepper(2, {
      el: root,
      onStep: (k, n, o) => show(k, o.instant || D.reducedMotion() || (k === 0 && o.direction > 0) || (k === n && o.direction < 0)),
      describe: k => SAY[k],
    });
    return {
      group: "process",
      notes:
        "What: Version one of an agentic workflow is a spark: it runs, but it may break or waste work. In this synthetic weekly deck refresh, the trace shows three charts each fetching the same pull requests. Version two fetches once into a shared snapshot; the counter drops from three to one.\nWhy: A trace is the record of what the agent did. Read it, change one thing, check that the charts still match, then count again. Safety is never part of the experiment: the agent stays read-only and a person reviews the pull request in every version.\nWhen: Close Agents are Power Tools; this is the v1 tag on the opener's station. Press Next twice: read the trace, then ship version two. Move from that partnership to the factory definition.",
      el: root,
      ...st,
      remaining() { return quiet() ? 0 : Math.max(0, DUR - (now - t0)); },
      tick(t) { now = t; draw(); },
    };
  },
});
