window.CracktroDeck.slide({
  id: "workflows-evolve",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-wfe";
    const LAST = 3;
    // measured on github/gh-aw: commit days (UTC) of the 42 commits touching .github/workflows/go-fan.md, snapshot 2 Dec 2026
    const DATES = ["2025-11-29", "2025-12-02", "2025-12-10", "2025-12-19", "2025-12-27", "2026-01-29", "2026-02-01",
      "2026-02-07", "2026-02-17", "2026-02-20", "2026-02-22", "2026-02-23", "2026-02-24", "2026-04-02", "2026-04-02",
      "2026-04-02", "2026-04-16", "2026-04-16", "2026-04-18", "2026-04-28", "2026-04-28", "2026-04-30", "2026-05-01",
      "2026-05-01", "2026-05-08", "2026-05-08", "2026-05-14", "2026-05-17", "2026-05-20", "2026-06-18", "2026-06-25",
      "2026-06-28", "2026-07-07", "2026-08-17", "2026-08-22", "2026-08-27", "2026-09-05", "2026-09-21", "2026-10-15",
      "2026-10-21", "2026-11-03", "2026-11-18"];
    // the eight named behaviour changes (editorial pick): [commit day, setting, first, now]; detail lives in notes
    const MUT = [
      ["2025-12-10", "deps", "any", "recent first"],
      ["2025-12-19", "strict", "false", "true"],
      ["2026-04-02", "imports", "reporting", "go-source-analysis"],
      ["2026-05-01", "cache", "implicit", "state.json"],
      ["2026-05-08", "output", "discussion", "issue"],
      ["2026-08-27", "network", "required", "fallback"],
      ["2026-10-15", "experiment", "none", "A/B + graders"],
      ["2026-11-03", "model", "default", "router/economy"],
    ];
    const EXP = 6;
    // go-fan.md experiment block: the call waits for 20 runs per variant
    const day = d => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5;
    const D0 = day("2025-11-24"), SNAP = day("2026-12-02");
    // the trunk spans the stage and ends at the snapshot; the A/B test added on 15 Oct opens into a panel below
    const X0 = 150, XS = 1760, TY = 480;
    // the panel: the experiment block as two research rows running into its decision rule
    const LY0 = 620, LY1 = 926, RA = 716, RB = 836, SX0 = 470, SX1 = 1120, GX = 1274, GX2 = 1736, GY = 664, GB = 914;
    const xd = d => X0 + ((XS - X0) * (d - D0)) / (SNAP - D0);
    const N = DATES.length;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1600px; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 32px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; stroke-linejoin: round; }
      .${P} .${P}-ax { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-k { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-vk { font: 400 24px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink); }
      .${P} .${P}-call { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-purple-ink); }
      .${P}-trunk { stroke: var(--u-ink); stroke-width: 6; stroke-linecap: round; }
      .${P}-mtk { stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-snap { stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 6; }
      .${P}-tk { stroke: var(--u-ink-2); stroke-width: 3; }
      .${P}-nd { fill: var(--u-purple); stroke: var(--u-canvas); stroke-width: 3; opacity: 0; transition: opacity .3s; }
      .${P}-nd .${P}-stem { stroke: var(--u-purple); stroke-width: 3; }
      .${P}-nd.on { opacity: 1; }
      .${P}-nk { opacity: 0; transition: opacity .3s; }
      .${P}-nk.on { opacity: 1; }
      .${P}-ring { fill: none; stroke: var(--u-purple); stroke-width: 3; opacity: 0; transition: opacity .4s; }
      .${P}-ring.on { opacity: 1; }
      .${P}-fk { opacity: 0; transition: opacity .45s .15s; }
      .${P}-fk.on { opacity: 1; }
      .${P}-fkl { fill: none; stroke: var(--u-purple); stroke-width: 5; stroke-linecap: round; }
      .${P}-fkb { stroke-dasharray: 10 9; }
      .${P}-lnk { fill: none; stroke: var(--u-purple); stroke-width: 3; stroke-linecap: round; }
      .${P}-org { fill: var(--u-purple); }
      .${P}-sk { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 3; opacity: 0;
        transition: opacity .25s; }
      .${P}-sk.on { opacity: 1; }
      .${P}-tg { fill: none; stroke: var(--u-ink-3); stroke-width: 2.5; }
      .${P}-tn { fill: var(--u-canvas); stroke: var(--u-ink-2); stroke-width: 2.5; }
      g.${P}-sk { fill: none; stroke: none; }
      .${P}-blk { fill: var(--u-purple); stroke: var(--u-purple); }
      .${P}-ctx { transition: opacity .5s; }
      .${P}-ctx.dim { opacity: .4; }
      .${P}-cap { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 3; stroke-dasharray: 6 5; }
      .${P}-zone { fill: var(--u-purple); fill-opacity: .14; stroke: var(--u-purple); stroke-width: 2; stroke-dasharray: 6 5; }
      .${P}-wait { fill: none; stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 5; }
      .${P}-scale { stroke: var(--u-ink-2); stroke-width: 3; }
      .${P}-edge { stroke: var(--u-purple); stroke-width: 4; }
      .${P} .${P}-gl { font: 500 22px/1 var(--sans); fill: var(--u-ink); }
      .${P}-zm { fill: none; stroke: var(--u-purple); stroke-width: 3; stroke-dasharray: 4 6; }
      .${P}-post { fill: var(--u-purple); }
      .${P}-bar { fill: var(--u-purple); }
      .${P}-hold { fill: var(--u-purple); }
            .${P} .${P}-rule { font: 500 25px/1 var(--sans); fill: var(--u-ink); }
      .${P}-lens { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; }
      .${P}-rl { fill: none; stroke: var(--u-purple); stroke-width: 6; stroke-linecap: round; }
      .${P} .${P}-nl { font: 400 20px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-rn { font: 400 22px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-nr2 { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink); }
      .${P}-dia { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 4; }
      .${P}-fit { position: absolute; left: var(--u-mx); width: 1180px; margin: 0; font: 400 30px/1.3 var(--sans);
        color: var(--u-ink-2); opacity: 0; transition: opacity .4s .2s; }
      .${P}-fit.on { opacity: 1; }
      .${P}-nr { font: 400 18px/1 var(--mono); display: inline-block; margin-top: 10px; letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-3); }
      .${P}-fit b { font-weight: 600; color: var(--u-ink); }
      .${P} .${P}-ab { font: 400 56px/1 var(--display); fill: var(--u-purple-ink); }
      .${P}-svg .${P}-dl { font: 500 18px/1 var(--mono); letter-spacing: .08em; fill: var(--u-purple-ink); stroke: none; }
      .${P}-src { position: absolute; left: var(--u-mx); top: 950px; margin: 0; font: 400 16px/1.5 var(--mono);
        letter-spacing: .08em; text-transform: uppercase; color: var(--u-ink-3); white-space: nowrap; }
      .${P}-inst * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);

    // one tick per commit at its true day; same-day commits sit side by side
    const seen = new Map();
    const commits = DATES.map(d => {
      const k = seen.get(d) || 0;
      seen.set(d, k + 1);
      const x = xd(day(d)) + k * 5;
      return { x, tk: s("line", { x1: x, x2: x, y1: TY - 28, y2: TY + 28, class: `${P}-tk`, "data-cr-chart-mark": "" }) };
    });
    // named changes collapse to bare dots on the trunk: no was → now text on stage
    // a dot within 26px of the previous one rises on a stem so all eight stay countable
    let prevX = -99;
    const nodes = MUT.map(([d]) => {
      const x = xd(day(d)), up = x - prevX < 26;
      if (!up) prevX = x;
      const y = up ? TY - 48 : TY;
      return s("g", { class: `${P}-nd`, "data-cr-chart-mark": "" },
        up ? s("line", { x1: x, x2: x, y1: TY, y2: y, class: `${P}-stem` }) : null,
        s("circle", { cx: x, cy: y, r: 12 }));
    });
    const ex = xd(day(MUT[EXP][0]));
    const ring = s("circle", { cx: ex, cy: TY, r: 26, class: `${P}-ring` });
    const months = [];
    [["2026-01-01", "Jan 2026"], ["2026-04-01", "Apr"], ["2026-07-01", "Jul"], ["2026-10-01", "Oct"]].forEach(([d, l]) => {
      const x = xd(day(d));
      months.push(s("line", { x1: x, x2: x, y1: TY + 30, y2: TY + 38, class: `${P}-mtk` }), tx(x, TY + 62, `${P}-ax`, l, "middle"));
    });
    const snapX = xd(SNAP);
    // three named changes get short direct labels below the trunk; the rest stay bare dots (full list in notes)
    const NAMED = [[1, "strict mode"], [3, "cache fix"], [5, "network fallback"]];
    const nodeLabels = s("g", { class: `${P}-nk` }, NAMED.map(([i, l]) => {
      const x = xd(day(MUT[i][0]));
      return s("g", {}, s("line", { x1: x, x2: x, y1: TY + 14, y2: TY + 84, class: `${P}-mtk` }), tx(x, TY + 108, `${P}-nl`, l, "middle"));
    }));
    // the focal point: the A/B test opens below the ringed dot. A, the current prompt, is the baseline: its
    // research is open-ended (an uncountable sprawl) and has no cap. B, the leaner prompt, has countable research
    // (README, 3 releases, up to 5 searches) and is held at a gate of three scales whose shaded pass zones are the decision rule
    const ig = { "data-cracktro-see-through-text": "ignore" };
    const gt = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null, ...ig }, text);
    const grow = [];
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const sprawl = [[SX0 - 10, RA]];
    const tangle = [];
    // an uncountable cloud of overlapping research paths that fades out to the right: scope, not a lookup count
    for (let i = 1; i <= 44; i++) {
      const f = i / 44, x = SX0 + 20 + f * (SX1 - SX0 - 20) + (rnd() - 0.5) * 60, y = RA + (rnd() - 0.5) * 80;
      const [px, py] = sprawl[Math.max(0, i - 1 - Math.floor(rnd() * 8))];
      sprawl.push([x, y]);
      const g = s("g", { class: `${P}-sk`, "data-cr-chart-mark": "" },
        s("path", { d: `M${px} ${py} C${px + 40} ${y + (rnd() - 0.5) * 60} ${x - 40} ${py} ${x} ${y}`, class: `${P}-tg`,
          opacity: (1 - 0.75 * f).toFixed(2) }));
      tangle.push(g);
      grow.push(g);
    }
    const BLK = [[SX0, 110, "README"], [SX0 + 130, 40], [SX0 + 180, 40], [SX0 + 230, 40],
      [SX0 + 300, 40], [SX0 + 350, 40], [SX0 + 400, 40], [SX0 + 450, 40], [SX0 + 500, 40]];
    const blocks = BLK.map(([x, w], i) => {
      const r = s("rect", { x, y: RB - 20, width: w, height: 40, rx: 6, class: `${P}-sk ${i > 3 ? `${P}-cap` : `${P}-blk`}`,
        "data-cr-chart-mark": "" });
      grow.push(r);
      return r;
    });
    const fork = s("g", { class: `${P}-fk`, "data-cr-chart-mark": "" },
      s("line", { x1: ex, x2: ex, y1: TY + 28, y2: LY0, class: `${P}-zm` }),
      s("rect", { x: X0 + 40, y: LY0, width: XS - X0 - 40, height: LY1 - LY0, rx: 16, class: `${P}-lens` }),
      tx(X0 + 76, LY0 + 38, `${P}-nr2`, "Research scope (sketch) \u00b7 A vs B"),
      tx(X0 + 76, RA + 20, `${P}-ab`, "A"),
      tx(X0 + 132, RA + 8, `${P}-rn`, "current"),
      tx(X0 + 76, RB + 20, `${P}-ab`, "B"),
      tx(X0 + 132, RB + 8, `${P}-rn`, "leaner"),
      s("path", { d: `M${SX0 - 40} ${RB} L${GX - 22} ${RB}`, class: `${P}-rl ${P}-fkb` }),
      tx(X0 + 132, RA + 40, `${P}-nl`, "open-ended"),
      tx(X0 + 132, RB + 40, `${P}-nl`, "bounded"),
      tangle, blocks, tx(SX1 + 14, RA + 8, `${P}-nl`, "\u2026 no cap"),
      tx(SX0 + 55, RB + 54, `${P}-nl`, "README", "middle"),
      tx(SX0 + 200, RB + 54, `${P}-nl`, "3 releases", "middle"),
      tx(SX0 + 420, RB + 54, `${P}-nl`, "\u22645 searches", "middle"));
    // step 3: the gate's three scales shade the decision rule's pass zones from the experiment block.
    // minimum_effect is read in the metric's unit (execution-step-count)
    // each rule is a scale with its pass zone shaded; no marker sits on any scale because no result is in the data.
    // minimum_effect 3 is read in the metric's unit (execution-step-count)
    const G0 = GX + 34, G1 = GX2 - 40;
    const GAUGES = [["steps saved", 0, 6, 3, 6, "\u22653 \u00b7 95% conf."], ["review complete", 0.8, 1, 0.9, 1, "\u22650.90"],
      ["tool failures", 0, 10, 0, 5, "\u22645"]];
    const gauge = ([label, lo, hi, z0, z1, mark], i) => {
      const y = GY + 70 + i * 66, gx = v => G0 + ((v - lo) / (hi - lo)) * (G1 - G0), edge = z0 === lo ? z1 : z0;
      return s("g", {},
        gt(G0, y - 20, `${P}-gl`, label),
        s("rect", { x: gx(z0), y: y - 11, width: gx(z1) - gx(z0), height: 22, rx: 3, class: `${P}-zone` }),
        s("line", { x1: G0, x2: G1, y1: y, y2: y, class: `${P}-scale` }),
        s("line", { x1: gx(edge), x2: gx(edge), y1: y - 15, y2: y + 15, class: `${P}-edge` }),
        edge === z1 ? gt(gx(edge) - 10, y - 20, `${P}-dl`, mark, "end") : gt(G1, y - 20, `${P}-dl`, mark, "end"));
    };
    const capKey = s("g", { class: `${P}-nk` },
      s("path", { d: `M${GX - 30} ${RB - 14} L${GX - 8} ${RB} L${GX - 30} ${RB + 14} Z`, class: `${P}-hold` }),
      s("rect", { x: GX - 8, y: GY, width: 16, height: GB - GY, rx: 4, class: `${P}-post` }),
      s("rect", { x: GX2 - 8, y: GY, width: 16, height: GB - GY, rx: 4, class: `${P}-post` }),
      gt(GX + 26, GY + 4, `${P}-call`, "B wins only in all 3 zones"),
      GAUGES.map(gauge),
      s("rect", { x: GX + 26, y: GB - 44, width: GX2 - GX - 52, height: 36, rx: 18, class: `${P}-wait` }),
      gt((GX + GX2) / 2, GB - 19, `${P}-dl`, "? awaiting \u226520 runs each", "middle"));
    const expKey = s("g", { class: `${P}-nk` },
      s("line", { x1: ex, x2: ex, y1: TY - 66, y2: TY - 28, class: `${P}-mtk` }), tx(ex, TY - 76, `${P}-k`, "15 Oct \u00b7 A/B test added", "middle"));
    const nodeKey = s("g", { class: `${P}-nk` },
      s("g", { class: `${P}-nd on` }, s("circle", { cx: 790, cy: 396, r: 11 })),
      tx(812, 402, `${P}-k`, "Behaviour change \u00b7 8"));
    // once the panel opens, the year of history steps back so the test is the single focal point
    const ctx = s("g", { class: `${P}-ctx` },
      s("line", { x1: X0, x2: X0, y1: 384, y2: 408, class: `${P}-tk` }),
      tx(X0 + 16, 402, `${P}-k`, `Commit to go-fan.md \u00b7 ${N}`),
      nodeKey,
      s("line", { x1: X0 - 10, x2: snapX, y1: TY, y2: TY, class: `${P}-trunk` }),
      s("line", { x1: snapX, x2: snapX, y1: TY - 36, y2: TY + 40, class: `${P}-snap` }),
      tx(snapX, TY - 44, `${P}-ax`, "Snapshot", "end"),
      commits.map(c => c.tk), months, nodes, nodeLabels);
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false", "data-cr-chart": "" },
      ctx, expKey, ring, fork, capKey);

    const evBtn = window.CracktroDeck.evidence({
      kind: "yaml",
      title: "Go Fan's A/B test and its decision rule",
      file: ".github/workflows/go-fan.md",
      first: 39,
      lines: [
        "graders:",
        "  execution-step-count: {}",
        "  tool-failure-count: {}",
        "",
        "evals:",
        "  - id: module_review_completeness",
        "    question: \"Did the agent produce a complete module review \u2014 covering the module's overview, current project usage, research findings, and at least one improvement opportunity \u2014 saved to scratchpad/mods/<module>.md, plus a matching issue?\"",
        "",
        "experiments:",
        "  prompt_tightening_v1:",
        "    variants: [control, candidate]",
        "    description: \"Bound Step 3 (Research the Module) to a fixed, prioritized set of research actions (README quickstart, latest 3 releases/changelog entries, up to 5 targeted usage-pattern search results) instead of open-ended repository/issue/discussion exploration, to cut the number of agent turns spent on unconstrained research.\"",
        "    hypothesis: \"H0: No meaningful difference in execution-step-count between control and candidate. H1: Bounding Step 3's research scope decreases execution-step-count without lowering the module_review_completeness eval pass rate.\"",
        "    metric: \"grader:execution-step-count\"",
        "    guardrail_metrics:",
        "      - name: \"eval:module_review_completeness\"",
        "        threshold: \">=0.90\"",
        "      - name: \"grader:tool-failure-count\"",
        "        threshold: \"<=5\"",
        "    min_samples: 20",
        "    analysis_type: mann_whitney",
        "    decision:",
        "      minimum_effect: 3",
        "      regression_tolerance: 3",
        "      confidence: 0.95",
      ],
      mark: [39, 43, 47, 50, 52, 53, 58, 60],
      note: "The A/B test was added on 15 Oct 2026; lines as of the 2 Dec 2026 snapshot pin. Graders count each run's steps and tool failures, an eval checks the review, and the candidate bounds Step 3 research. It wins only if step count falls (minimum effect 3, 95% confidence) while review completeness stays at or above 0.90 and tool failures at or below 5, after at least 20 runs per variant. No run count or result is shown on the slide.",
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/.github/workflows/go-fan.md?plain=1#L39-L63",
    });

    const root = frame(`u-evidence ${P}`, eyebrow("Evidence \u00b7 workflows evolve"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, `Go Fan was edited ${N} times;`, h("br"),
        h("span", { class: "u-em" }, "its own runs will now pick the next prompt.")),
      h("p", { class: `${P}-lede` }, "Go Fan reviews one Go dependency every weekday."),
      h("div", { class: `${P}-ev` }, evBtn),
      svg,
      h("p", { class: `${P}-src` },
        `Measured \u00b7 github/gh-aw history of go-fan.md \u00b7 ${N} commits, 29 Nov 2025\u201317 Nov 2026 \u00b7 snapshot 2 Dec 2026 \u00b7 8 named: editorial pick`));
    const slideEl = root.firstChild;

    const SWEEP_AT = 200, SWEEP = 1600, FILL = 1400;
    const STEP_END = [SWEEP_AT + SWEEP + 400, 900, FILL + 600, 700];
    const clamp = u => Math.max(0, Math.min(1, u));
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      const u = step > 0 ? 1 : clamp((el - SWEEP_AT) / SWEEP), px = X0 - 20 + u * (XS - X0 + 40);
      commits.forEach(c => c.tk.setAttribute("opacity", c.x <= px ? "1" : "0"));
      nodes.forEach(n => n.classList.toggle("on", step >= 1));
      nodeKey.classList.toggle("on", step >= 1);
      nodeLabels.classList.toggle("on", step >= 1);
      capKey.classList.toggle("on", step >= 3);
      ring.classList.toggle("on", step >= 2);
      ctx.classList.toggle("dim", step >= 2);
      expKey.classList.toggle("on", step >= 1);
      fork.classList.toggle("on", step >= 2);
      // step 2: A's research cloud draws first, then B's capped research set
      const v = step > 2 ? 1 : step < 2 ? 0 : clamp(el / FILL);
      tangle.forEach((c, i) => c.classList.toggle("on", i < Math.round(clamp(v * 2) * tangle.length)));
      const w = clamp(v * 2 - 1);
      blocks.forEach((c, i) => c.classList.toggle("on", i < Math.round(w * blocks.length)));
    };
    const show = (k, still, snap) => {
      step = k;
      t0 = now = window.CracktroDeck.now();
      settled = !!still;
      const inst = settled || !!snap;
      slideEl.classList.toggle(`${P}-inst`, inst);
      draw();
      if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      `A trunk of ${N} commit ticks to go-fan.md, Nov 2025 to Nov 2026.`,
      "Eight behaviour changes light up as purple dots; three are labelled: strict mode, cache fix, network fallback; the 15 Oct one is tagged: A/B test added.",
      "The 15 Oct dot is ringed and opens into a panel as the trunk dims: A, the current prompt, sprawls through open-ended research with no cap (a sketch of scope, not a count); B, a leaner prompt, has README and 3 releases as solid blocks and up to 5 searches as dashed outlines.",
      "A gate drops in front of B with three scales, each with its pass zone outlined: B wins only if it takes at least 3 fewer steps at 95% confidence, review completeness stays at or above 0.90 and tool failures at or below 5. The zones are dashed and empty, and a pill reads awaiting at least 20 runs each: no run has been scored yet, and when they are, Go Fan's own runs, not a reviewer's taste, pick the next prompt.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      group: "evidence",
      notes:
        `What: Go Fan, a weekday workflow that reviews one Go dependency, began on 29 Nov 2025 and changed through ${N} commits by 17 Nov 2026 (measured, github/gh-aw git history of go-fan.md, snapshot 2 Dec 2026). Eight are named behaviour changes, an editorial pick: deps any to recent first (10 Dec), strict false to true (19 Dec), imports to shared go-source-analysis (2 Apr), explicit state.json cache (1 May), discussion to issue output (8 May), network fallback (27 Aug), A/B experiment with graders and an eval (15 Oct), economy model routing (3 Nov).\nWhy: The first version only has to run. Since 15 Oct an experiment is set up to run a leaner candidate prompt (Step 3 research bounded to README, latest 3 releases and up to 5 searches) against the current one; graders count steps and tool failures and an eval checks the review. The candidate wins only if step count falls (minimum effect 3, 95% confidence) while completeness stays at or above 0.90 and tool failures at or below 5, after at least 20 runs per variant (rule as of the snapshot pin). No result is claimed here. Many of the 42 commits are fleet-wide edits, not run-driven.\nWhen: After the week of daily runs; grow the trunk, light the dots, then open the A/B panel under 15 Oct: A's open-ended research is a schematic sprawl, B's blocks are the prompt's own caps, up to nine lookups (README, 3 releases, up to 5 searches), and the gate's three scales shade the decision rule's pass zones with no result marker; minimum_effect 3 is read in the metric's unit, steps. No run count or result is shown before asking whether people use what the factory delivers.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
