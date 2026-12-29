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
    // the eight named behaviour changes (editorial pick): [commit day, change, side its strip slides out to]
    const MUT = [
      ["2025-12-10", "recent dependencies first", -1],
      ["2025-12-19", "strict mode", 1],
      ["2026-04-02", "shared Go analysis import", 1],
      ["2026-05-01", "explicit cache", -1],
      ["2026-05-08", "issue output", 1],
      ["2026-08-27", "network fallback", -1],
      ["2026-10-15", "A/B test", 1],
      ["2026-11-03", "economy model routing", -1],
    ];
    const N = DATES.length, TEST = "2026-10-15";
    const day = d => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5;
    const D0 = day(DATES[0]), SNAP = day("2026-12-02");
    const stamp = d => `${+d.slice(8, 10)} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+d.slice(5, 7) - 1]}`;
    // the prompt sheet; strips are pasted top to bottom at their true commit day
    const PX = 250, PW = 470, PY = 384, PB = 928, Y0 = 456, Y1 = 902, SH = 26;
    const yd = d => Y0 + ((Y1 - Y0) * (day(d) - D0)) / (SNAP - D0);
    const OUT = 56, NW = 190, NS = 1.35;
    const FX = PX + PW + OUT + 24, FY = yd(TEST), GX = 1452, GT = 560, GB = 912, AY = 600;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1700px; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 32px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-page { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
      .${P}-prose { stroke: var(--u-rule); stroke-width: 8; stroke-linecap: round; }
      .${P} .${P}-file { font: 400 26px/1 var(--mono); fill: var(--u-ink-2); }
      .${P}-sheet { transition: opacity .5s; }
      .${P}-land { opacity: 0; transform: translate(150px, -70px) rotate(14deg) scale(1.3);
        transition: transform .42s cubic-bezier(.2,.8,.2,1), opacity .12s linear; }
      .${P}-land.on { opacity: 1; transform: none; }
      .${P}-tape { fill: var(--u-canvas); stroke: var(--u-ink-2); stroke-width: 2; transition: fill .3s, stroke .3s; }
      .${P}-ink { stroke: var(--u-muted); stroke-width: 6; stroke-linecap: round; transition: opacity .2s; }
      .${P}-pull { transition: transform .6s cubic-bezier(.2,.8,.2,1); transition-delay: var(--d); }
      .${P}-date { font: 500 19px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-canvas);
        opacity: 0; transition: opacity .3s; transition-delay: var(--d); }
      .${P}[data-step="1"] .${P}-pull, .${P}[data-step="2"] .${P}-pull, .${P}[data-step="3"] .${P}-pull { transform: translateX(var(--x)) scale(${NS}); }
      .${P}:not([data-step="0"]) .${P}-pull .${P}-tape { fill: var(--u-purple); stroke: var(--u-canvas); transition-delay: var(--d); }
      .${P}:not([data-step="0"]) .${P}-pull .${P}-ink { opacity: 0; }
      .${P}:not([data-step="0"]) .${P}-date { opacity: 1; }
      .${P}[data-step="2"] .${P}-sheet, .${P}[data-step="3"] .${P}-sheet { opacity: .5; }
      .${P}[data-step="2"] .${P}-sheet .${P}-date, .${P}[data-step="3"] .${P}-sheet .${P}-date { opacity: 0; transition-delay: 0s; }
      .${P}-count { opacity: 0; visibility: hidden; transform: translateY(36px);
        transition: opacity .3s, visibility .3s, transform .5s cubic-bezier(.2,.8,.2,1); }
      .${P}[data-step="0"] .${P}-c0, .${P}[data-step="1"] .${P}-c1 { opacity: 1; visibility: visible; transform: none; }
      .${P} .${P}-big { font: 400 320px/1 var(--display); letter-spacing: -.05em; font-variant-numeric: tabular-nums; fill: var(--u-ink); }
      .${P} .${P}-c1 .${P}-big { fill: var(--u-purple); }
      .${P} .${P}-t1 { font: 400 52px/1 var(--sans); fill: var(--u-ink); }
      .${P} .${P}-t2 { font: 400 32px/1 var(--sans); fill: var(--u-ink-2); }
      .${P}-way { fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; }
      .${P}-wa { stroke: var(--u-ink-2); stroke-width: 6; }
      .${P}-wb { stroke: var(--u-purple); stroke-width: 12; }
      .${P}[data-step="2"] .${P}-way, .${P}[data-step="3"] .${P}-way { stroke-dashoffset: 0; opacity: 1; }
      .${P}[data-step="2"] .${P}-wa { transition: stroke-dashoffset 1.9s ease-in-out, opacity .05s; }
      .${P}[data-step="2"] .${P}-wb { transition: stroke-dashoffset .8s ease-in-out 1.9s, opacity .05s 1.9s; }
      .${P}-tag { opacity: 0; }
      .${P}[data-step="2"] .${P}-tag, .${P}[data-step="3"] .${P}-tag { opacity: 1; transition: opacity .4s var(--d); }
      .${P} .${P}-ab { font: 400 84px/1 var(--display); }
      .${P}-ka { fill: var(--u-ink); } .${P}-kb { fill: var(--u-purple); }
      .${P}-gate { opacity: 0; transform: translateY(-190px); }
      .${P}[data-step="3"] .${P}-gate { opacity: 1; transform: none; transition: transform .55s cubic-bezier(.5,0,.3,1.25), opacity .12s; }
      .${P}-post { fill: var(--u-ink); }
      .${P}-leaf { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
      .${P}-slat { fill: var(--u-ink); }
      .${P}-late { opacity: 0; }
      .${P}[data-step="3"] .${P}-late { opacity: 1; transition: opacity .45s .45s; }
      .${P}-blank { fill: none; stroke: var(--u-purple); stroke-width: 4; stroke-dasharray: 14 11; stroke-linejoin: round; }
      .${P} .${P}-q { font: 400 210px/1 var(--display); fill: var(--u-purple); }
      .${P} .${P}-rule { font: 400 60px/1 var(--display); letter-spacing: -.02em; fill: var(--u-purple); }
      .${P}-src { position: absolute; left: 250px; top: 954px; margin: 0; font: 400 16px/1.5 var(--mono);
        letter-spacing: .06em; text-transform: uppercase; color: var(--u-ink-3); white-space: nowrap; }
      .${P}-inst * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const f1 = n => n.toFixed(1);
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    // one pasted strip per commit; the first commit of a named day carries the named change
    const named = new Map(MUT.map((m, i) => [m[0], [...m, i]]));
    const strips = DATES.map(d => {
      const m = named.get(d);
      named.delete(d);
      const w = m ? NW : 150 + rnd() * 190, room = (PW - w) / 2 - 14;
      const x = PX + PW / 2 + (m ? m[2] * room : (rnd() * 2 - 1) * room), rot = m ? 0 : (rnd() - .5) * 7;
      const paper = [
        s("rect", { x: f1(-w / 2), y: -SH / 2, width: f1(w), height: SH, class: `${P}-tape` }),
        s("line", { x1: f1(14 - w / 2), x2: f1(w / 2 - 14 - rnd() * w * .3), y1: 0, y2: 0, class: `${P}-ink` }),
      ];
      const land = s("g", { class: `${P}-land`, "data-cr-chart-mark": "" }, m
        ? s("g", { class: `${P}-pull`, "data-cr-chart-mark": "", style: `--x:${m[2] * OUT}px;--d:${m[3] * 70}ms` }, paper, tx(0, 7, `${P}-date`, stamp(d), "middle"))
        : paper);
      return { land, d, m, el: s("g", { transform: `translate(${f1(x)} ${f1(yd(d))}) rotate(${f1(rot)})` }, land) };
    });
    const FOLD = 54, prose = [];
    for (let y = Y0 - 4; y < PB - 14; y += 24) prose.push(s("line", { x1: PX + 32, x2: f1(PX + PW - 40 - rnd() * 130), y1: y, y2: y, class: `${P}-prose` }));
    const sheet = s("g", { class: `${P}-sheet` },
      s("path", { class: `${P}-page`, d: `M${PX} ${PY}H${PX + PW - FOLD}L${PX + PW} ${PY + FOLD}V${PB}H${PX}ZM${PX + PW - FOLD} ${PY}V${PY + FOLD}H${PX + PW}` }),
      tx(PX + 32, PY + 42, `${P}-file`, "go-fan.md"), prose,
      strips.filter(c => !c.m).map(c => c.el), strips.filter(c => c.m && c.d !== TEST).map(c => c.el));

    const CX = 880, num = tx(CX - 14, 640, `${P}-big`, String(N));
    const counts = [
      s("g", { class: `${P}-count ${P}-c0`, "data-cr-chart-mark": "" }, num, tx(CX, 798, `${P}-t1`, "edits in its first year"),
        tx(CX, 856, `${P}-t2`, "29 Nov 2025 \u2013 17 Nov 2026")),
      s("g", { class: `${P}-count ${P}-c1`, "data-cr-chart-mark": "" }, tx(CX - 14, 640, `${P}-big`, String(MUT.length)),
        tx(CX, 798, `${P}-t1`, "changed how it behaves"), tx(CX, 856, `${P}-t2`, "Many others were fleet-wide changes.")),
    ];

    // both paths leave the 15 Oct strip. A loops (open-ended research), B runs straight: a sketch of scope, not of results
    const TX0 = 930, TX1 = 1340, pts = [];
    for (let i = 1; i < 320; i++) {
      const t = i / 320, a = t * Math.PI * 2, u = Math.min(1, t / .16, (1 - t) / .16), env = u * u * (3 - 2 * u);
      pts.push([TX0 + (TX1 - TX0) * t + env * (72 * Math.sin(a * 8.5) + 34 * Math.sin(a * 3.1 + 1)),
        AY + env * (70 * Math.cos(a * 8.5) + 34 * Math.sin(a * 5.3))]);
    }
    const line = pts.map(([x, y]) => `L${f1(x)} ${f1(y)}`).join("");
    const wayA = `M${FX} ${f1(FY)}C${FX + 70} ${f1(FY)} ${TX0 - 90} ${AY} ${TX0} ${AY}${line}C${TX1 + 50} ${AY} ${GX - 70} 660 ${GX - 16} 660`;
    const ways = [
      s("path", { class: `${P}-way ${P}-wa`, d: wayA, pathLength: 1, "data-cr-chart-mark": "" }),
      s("path", { class: `${P}-way ${P}-wb`, d: `M${FX} ${f1(FY)}H${GX - 20}`, pathLength: 1, "data-cr-chart-mark": "" }),
    ];
    const tags = [
      s("g", { class: `${P}-tag`, style: "--d:.3s" }, tx(850, 452, `${P}-ab ${P}-ka`, "A"), tx(918, 416, `${P}-t2 ${P}-ka`, "current prompt"),
        tx(918, 452, `${P}-t2`, "open-ended research")),
      s("g", { class: `${P}-tag`, style: "--d:2.1s" }, tx(1000, 800, `${P}-ab ${P}-kb`, "B"), tx(1064, 764, `${P}-t2 ${P}-ka`, "leaner prompt"),
        tx(1064, 800, `${P}-t2`, "a short, capped list")),
      s("g", { class: `${P}-tag`, style: "--d:0s" }, tx(FX - 8, f1(FY + 60), `${P}-t2`, "A/B test added"),
        tx(GX - 20, f1(FY + 60), `${P}-t2`, "sketch, not results", "end")),
    ];
    // one closed gate, and behind it an empty sheet: the experiment has no result in the data
    const gate = s("g", { class: `${P}-gate`, "data-cr-chart-mark": "" },
      s("rect", { x: GX, y: GT + 18, width: 44, height: GB - GT - 36, class: `${P}-leaf` }),
      Array.from({ length: 6 }, (_, i) => s("path", { d: `M${GX} ${GT + 76 + i * 46}l44 -32v23l-44 32Z`, class: `${P}-slat` })),
      [GT, GB - 28].map(y => s("rect", { x: GX - 14, y, width: 72, height: 28, rx: 4, class: `${P}-post` })));
    const BX = 1560, BW = 270, BT = 572, BB = 900, F2 = 40;
    const late = s("g", { class: `${P}-late` },
      tx(GX - 14, 402, `${P}-t2 ${P}-ka`, "B wins only with"), tx(GX - 16, 476, `${P}-rule`, "3+ fewer steps"), tx(GX - 14, 528, `${P}-t2 ${P}-ka`, "and guardrails held."),
      s("path", { class: `${P}-blank`, d: `M${BX} ${BT}H${BX + BW - F2}L${BX + BW} ${BT + F2}V${BB}H${BX}Z` }),
      tx(BX + BW / 2, 776, `${P}-q`, "?", "middle"), tx(BX + BW / 2, 870, `${P}-t2 ${P}-ka`, "No result yet", "middle"));
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false", "data-cr-chart": "edits" },
      sheet, ways, strips.filter(c => c.d === TEST).map(c => c.el), counts, tags, late, gate);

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
      h("h2", { class: `u-h u-h-s ${P}-h` }, `Go Fan took ${N} edits.`, h("br"),
        h("span", { class: "u-em" }, "Its next prompt has to win a test.")),
      h("p", { class: `${P}-lede` }, "Go Fan reviews one Go dependency every weekday."),
      h("div", { class: `${P}-ev` }, evBtn),
      svg,
      h("p", { class: `${P}-src` },
        `Measured \u00b7 github/gh-aw commits to go-fan.md, by date \u00b7 snapshot 2 Dec 2026 \u00b7 ${MUT.length} named: editorial pick`));
    const slideEl = root.firstChild;

    const LAND_AT = 250, LAND = 2000;
    const STEP_END = [LAND_AT + LAND + 450, 1200, 2800, 1000];
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled || step > 0 ? Infinity : now - t0;
      const n = Math.max(0, Math.min(N, Math.floor(((el - LAND_AT) / LAND) * N)));
      strips.forEach((c, i) => c.land.classList.toggle("on", i < n));
      if (num.textContent !== String(n)) num.textContent = String(n);
    };
    const show = (k, still, snap) => {
      step = k;
      t0 = now = window.CracktroDeck.now();
      settled = !!still;
      const inst = settled || !!snap;
      slideEl.classList.toggle(`${P}-inst`, inst);
      slideEl.dataset.step = String(k);
      draw();
      if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      `A large prompt sheet, go-fan.md, is pasted over with ${N} paper strips, one per commit, placed top to bottom by date from 29 Nov 2025 to 17 Nov 2026.`,
      "Eight strips slide out of the sheet, turn purple and show their dates: the commits named as behaviour changes, an editorial pick. Many others were fleet-wide changes.",
      "The sheet dims and the 15 Oct strip, where the A/B test was added, splits into two paths. A, the current prompt, loops through open-ended research. B, a leaner prompt, runs straight through a short, capped list. The paths sketch scope, not results.",
      "One closed gate drops in front of both paths. B wins only with at least 3 fewer steps while the guardrails hold: review completeness at or above 0.90 and tool failures at or below 5, after at least 20 runs each. Behind the gate is an empty dashed sheet with a question mark: no result yet.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      group: "evidence",
      notes:
        `What: Go Fan, a weekday workflow that reviews one Go dependency, began on 29 Nov 2025 and changed through ${N} commits by 17 Nov 2026 (measured, github/gh-aw git history of go-fan.md, snapshot 2 Dec 2026). Each strip is one commit, placed by date, not by the line it changed. Eight are named behaviour changes, an editorial pick: deps any to recent first (10 Dec), strict false to true (19 Dec), imports to shared go-source-analysis (2 Apr), explicit state.json cache (1 May), discussion to issue output (8 May), network fallback (27 Aug), A/B experiment with graders and an eval (15 Oct), economy model routing (3 Nov). Many of the ${N} commits are fleet-wide edits, not prompt edits and not run-driven.\nWhy: The first version only has to run. Since 15 Oct an experiment is set up to run a leaner candidate prompt (Step 3 research bounded to README, latest 3 releases and up to 5 searches) against the current one; graders count steps and tool failures and an eval checks the review. The candidate wins only if step count falls (minimum effect 3, 95% confidence) while the guardrails hold: completeness at or above 0.90 and tool failures at or below 5, after at least 20 runs per variant (rule as of the snapshot pin). No run count or result is claimed.\nWhen: After the week of daily runs. Paste the strips, slide out the eight, split the 15 Oct strip into paths A and B, then drop the gate and leave the question open. The paths are a sketch of research scope, not measured steps. Then ask whether people use what the factory delivers.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
