window.CracktroDeck.slide({
  id: "workflows-evolve",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-wfe";
    const LAST = 2;
    // measured on github/gh-aw: commit days (UTC) of the 42 commits touching .github/workflows/go-fan.md, snapshot 2 Dec 2026
    const DATES = ["2025-11-29", "2025-12-02", "2025-12-10", "2025-12-19", "2025-12-27", "2026-01-29", "2026-02-01",
      "2026-02-07", "2026-02-17", "2026-02-20", "2026-02-22", "2026-02-23", "2026-02-24", "2026-04-02", "2026-04-02",
      "2026-04-02", "2026-04-16", "2026-04-16", "2026-04-18", "2026-04-28", "2026-04-28", "2026-04-30", "2026-05-01",
      "2026-05-01", "2026-05-08", "2026-05-08", "2026-05-14", "2026-05-17", "2026-05-20", "2026-06-18", "2026-06-25",
      "2026-06-28", "2026-07-07", "2026-08-17", "2026-08-22", "2026-08-27", "2026-09-05", "2026-09-21", "2026-10-15",
      "2026-10-21", "2026-11-03", "2026-11-18"];
    // the eight named behaviour changes (editorial pick): [commit day, change]
    const MUT = [
      ["2025-12-10", "recent dependencies first"],
      ["2025-12-19", "strict mode"],
      ["2026-04-02", "shared Go analysis import"],
      ["2026-05-01", "explicit cache"],
      ["2026-05-08", "issue output"],
      ["2026-08-27", "network fallback"],
      ["2026-10-15", "A/B test"],
      ["2026-11-03", "economy model routing"],
    ];
    const N = DATES.length, TEST = "2026-10-15";
    const day = d => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5;
    const D0 = day(DATES[0]), SNAP = day("2026-12-02");
    const stamp = d => `${+d.slice(8, 10)} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+d.slice(5, 7) - 1]}`;
    // the prompt sheet: 42 slips on a true date scale, and the eight named changes as evenly spaced rows in date order
    const PX = 200, PW = 1140, PY = 356, PB = 962, Y0 = 476, Y1 = 924;
    const yd = d => Y0 + ((Y1 - Y0) * (day(d) - D0)) / (SNAP - D0);
    const SR = 730, SW = 46, SH = 12, LANE = 52;
    const NX = 800, NW = 580, NH = 52, row = i => Y0 + (i * (Y1 - Y0)) / (MUT.length - 1);
    const FX = NX + NW, FY = row(MUT.findIndex(m => m[0] === TEST));
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 96px; width: 1700px; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 288px; margin: 0; font-size: 36px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; opacity: 0; transition: opacity .35s; }
      .${P}-lede b { font-weight: 400; color: var(--u-purple); }
      .${P}[data-step="0"] .${P}-l0, .${P}[data-step="1"] .${P}-l1, .${P}[data-step="2"] .${P}-l2 { opacity: 1; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 284px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-page { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
      .${P}-prose { stroke: var(--u-rule); stroke-width: 8; stroke-linecap: round; }
      .${P} .${P}-file { font: 400 34px/1 var(--mono); fill: var(--u-ink-2); }
      .${P} .${P}-num { font: 400 64px/1 var(--display); letter-spacing: -.03em; font-variant-numeric: tabular-nums; fill: var(--u-ink); }
      .${P} .${P}-mon { font: 400 22px/1 var(--mono); fill: var(--u-ink-2); }
      .${P}-land { opacity: 0; transform: translate(70px, -36px);
        transition: transform .42s cubic-bezier(.2,.8,.2,1), opacity .12s linear; }
      .${P}-land.on { opacity: 1; transform: none; }
      .${P}-slip { fill: var(--u-ink-2); stroke: var(--u-canvas); stroke-width: 1.5; transition: fill .4s; }
      .${P}:not([data-step="0"]) .${P}-slip { fill: var(--u-muted); }
      .${P}:not([data-step="0"]) .${P}-slip.is-named { fill: var(--u-purple); }
      .${P}-prose { transition: opacity .4s; }
      .${P}:not([data-step="0"]) .${P}-prose { opacity: .4; }
      .${P}-lead { fill: none; stroke: var(--u-purple); stroke-width: 3; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; }
      .${P}:not([data-step="0"]) .${P}-lead { stroke-dashoffset: 0; opacity: 1; }
      .${P}-patch { opacity: 0; transform: translateX(-70px); }
      .${P}:not([data-step="0"]) .${P}-patch { opacity: 1; transform: none; }
      .${P}[data-step="1"] .${P}-lead { transition: stroke-dashoffset .3s ease-out var(--d), opacity .05s var(--d); }
      .${P}[data-step="1"] .${P}-patch { transition: transform .45s cubic-bezier(.2,.8,.2,1) calc(var(--d) + .2s), opacity .25s calc(var(--d) + .2s); }
      .${P}-tape { fill: var(--u-purple); stroke: var(--u-purple); stroke-width: 3; }
      .${P} .${P}-name { font: 400 33px/1 var(--sans); fill: var(--u-canvas); }
      .${P} .${P}-date { font: 400 28px/1 var(--mono); fill: var(--u-canvas); }
      .${P}-tape, .${P}-name, .${P}-date, .${P}-old, .${P}-past { transition: fill .4s, opacity .5s; }
      .${P}[data-step="2"] .${P}-old { opacity: .45; }
      .${P}[data-step="2"] .${P}-past { opacity: .75; }
      .${P}[data-step="2"] .${P}-past .${P}-tape { fill: var(--u-canvas); }
      .${P}[data-step="2"] .${P}-past :is(.${P}-name, .${P}-date) { fill: var(--u-purple-ink); }
      .${P}-stage { transform: translateX(150px); transition: transform .7s cubic-bezier(.6,0,.3,1); }
      .${P}[data-step="2"] .${P}-stage { transform: none; }
      .${P}-way { fill: none; stroke: var(--u-ink); stroke-width: 6; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; }
      .${P}[data-step="2"] .${P}-way { stroke-dashoffset: 0; opacity: 1; transition: stroke-dashoffset .9s ease-in-out .3s, opacity .05s .3s; }
      .${P}-end { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 5; }
      .${P}-late { opacity: 0; }
      .${P}[data-step="2"] .${P}-late { opacity: 1; transition: opacity .4s 1.1s; }
      .${P} .${P}-opt { font: 400 36px/1 var(--sans); fill: var(--u-ink); }
      .${P} .${P}-none { font: 400 32px/1 var(--sans); fill: var(--u-ink-2); }
      .${P}-src { position: absolute; left: 210px; top: 978px; margin: 0; font: 400 16px/1.5 var(--mono);
        letter-spacing: .04em; text-transform: uppercase; color: var(--u-ink-3); white-space: nowrap; }
      .${P}-inst * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const f1 = n => n.toFixed(1);

    // one slip per commit at its true day. The first commit of a named day keeps the right-hand lane; the rest pack leftwards
    // into the nearest free lane, so all 42 stay countable.
    const lanes = [MUT.map(m => yd(m[0]))], left = new Set(MUT.map(m => m[0]));
    const slips = DATES.map(d => {
      const y = yd(d), named = left.delete(d);
      let k = 0;
      if (!named) {
        k = 1;
        while (lanes[k] && lanes[k].some(q => Math.abs(q - y) < SH + 2)) k++;
        (lanes[k] = lanes[k] || []).push(y);
      }
      return s("g", { class: `${P}-land`, "data-cr-chart-mark": "" },
        s("rect", { x: SR - SW - k * LANE, y: f1(y - SH / 2), width: SW, height: SH, class: `${P}-slip${named ? " is-named" : ""}` }));
    });
    const patches = MUT.map(([d, change], i) => s("g", { class: d === TEST ? null : `${P}-past`, style: `--d:${i * 380}ms` },
      s("path", { class: `${P}-lead`, d: `M${SR + 3} ${f1(yd(d))}C${SR + 42} ${f1(yd(d))} ${NX - 42} ${f1(row(i))} ${NX} ${f1(row(i))}`, pathLength: 1 }),
      s("g", { class: `${P}-patch`, "data-cr-chart-mark": "" },
        s("rect", { x: NX, y: f1(row(i) - NH / 2), width: NW, height: NH, class: `${P}-tape` }),
        tx(NX + 20, f1(row(i) + 10), `${P}-date`, stamp(d)), tx(NX + 144, f1(row(i) + 11), `${P}-name`, change))));
    const FOLD = 60;
    const prose = MUT.flatMap((_, i) => [-12, 12].map((dy, k) =>
      s("line", { x1: NX + 10, x2: PX + PW - 44 - ((i * 7 + k * 5) % 6) * 34, y1: f1(row(i) + dy), y2: f1(row(i) + dy), class: `${P}-prose` })));
    const months = [["2025-12-01", "Dec 25"], ["2026-03-01", "Mar 26"], ["2026-06-01", "Jun 26"], ["2026-09-01", "Sep 26"], ["2026-12-01", "Dec 26"]];
    const num = s("tspan", {}, String(N));
    const sheet = [s("g", { class: `${P}-old` },
      s("path", { class: `${P}-page`, d: `M${PX} ${PY}H${PX + PW - FOLD}L${PX + PW} ${PY + FOLD}V${PB}H${PX}ZM${PX + PW - FOLD} ${PY}V${PY + FOLD}H${PX + PW}` }),
      tx(PX + 28, PY + 60, `${P}-file`, "go-fan.md"),
      s("text", { x: PX + PW - FOLD - 28, y: PY + 66, class: `${P}-num`, "text-anchor": "end" }, num, " edits"), prose,
      months.map(([d, m]) => tx(PX + 24, f1(yd(d) + 7), `${P}-mon`, m)), slips), patches];

    // the fork: two equal lines from the strip that added the test, both ending open
    const EX = 1510, SPLIT = 44;
    const way = k => s("path", { class: `${P}-way`, d: `M${FX} ${f1(FY)}C${FX + 50} ${f1(FY)} ${EX - 70} ${f1(FY + k * SPLIT)} ${EX - 12} ${f1(FY + k * SPLIT)}`, pathLength: 1, "data-cr-chart-mark": "" });
    const fork = [way(-1), way(1), s("g", { class: `${P}-late` },
      [-1, 1].map(k => s("circle", { cx: EX, cy: f1(FY + k * SPLIT), r: 12, class: `${P}-end` })),
      tx(EX + 28, f1(FY - SPLIT + 12), `${P}-opt`, "A: current prompt"), tx(EX + 28, f1(FY + SPLIT + 12), `${P}-opt`, "B: leaner prompt"),
      tx(EX + 28, f1(FY + SPLIT + 64), `${P}-none`, "No result yet"))];
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false", "data-cr-chart": "edits" },
      s("g", { class: `${P}-stage` }, sheet, fork));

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
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Go Fan wasn't finished on day one: ", h("br"),
        h("span", { class: "u-em" }, `${N} edits in its first year.`)),
      h("p", { class: `${P}-lede ${P}-l0` }, "Go Fan reviews one Go dependency every weekday."),
      h("p", { class: `${P}-lede ${P}-l1` }, h("b", {}, `${MUT.length} changed how it behaves.`), " Many others were fleet-wide changes."),
      h("p", { class: `${P}-lede ${P}-l2` }, "Still not finished: an A/B test is set up for its next prompt."),
      h("div", { class: `${P}-ev` }, evBtn),
      svg,
      h("p", { class: `${P}-src` },
        `Measured \u00b7 github/gh-aw commits to go-fan.md, 29 Nov 2025 \u2013 17 Nov 2026 \u00b7 snapshot 2 Dec 2026 \u00b7 ${MUT.length} named: editorial pick`));
    const slideEl = root.firstChild;

    const LAND_AT = 250, LAND = 2000;
    const STEP_END = [LAND_AT + LAND + 450, MUT.length * 380 + 400, 1600];
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled || step > 0 ? Infinity : now - t0;
      const n = Math.max(0, Math.min(N, Math.floor(((el - LAND_AT) / LAND) * N)));
      slips.forEach((c, i) => c.classList.toggle("on", i < n));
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
      `One large prompt sheet, go-fan.md, takes ${N} small paper slips, one per commit, placed top to bottom by date from Dec 2025 to Dec 2026. A counter in its corner reads ${N} edits.`,
      `Eight slips turn purple, and one after another each feeds a dated patch in a single column, top to bottom by date, an editorial pick: ${MUT.map(m => `${stamp(m[0])}, ${m[1]}`).join("; ")}. Many others were fleet-wide changes.`,
      "The sheet quiets, except the 15 Oct patch near the bottom, the A/B test. Two equal lines leave it and end in open circles: A, the current prompt, and B, a leaner prompt. No result yet.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      group: "evidence",
      notes:
        `What: Go Fan, a weekday workflow that reviews one Go dependency, began on 29 Nov 2025 and changed through ${N} commits by 17 Nov 2026 (measured, github/gh-aw git history of go-fan.md, snapshot 2 Dec 2026). Each slip is one commit, placed top to bottom by date (slips close in time sit side by side), not by the line it changed. The eight patches are evenly spaced in date order; a thin line ties each to its true date. Eight are named behaviour changes, an editorial pick: deps any to recent first (10 Dec), strict false to true (19 Dec), imports to shared go-source-analysis (2 Apr), explicit state.json cache (1 May), discussion to issue output (8 May), network fallback (27 Aug), A/B experiment with graders and an eval (15 Oct), economy model routing (3 Nov). Many of the ${N} commits are fleet-wide edits, not prompt edits and not run-driven.\nWhy: The first version only has to run. Since 15 Oct an experiment is set up to run a leaner candidate prompt (Step 3 research bounded to README, latest 3 releases and up to 5 searches) against the current one; graders count steps and tool failures and an eval checks the review. The candidate wins only if step count falls (minimum effect 3, 95% confidence) while the guardrails hold: completeness at or above 0.90 and tool failures at or below 5, after at least 20 runs per variant (rule as of the snapshot pin). No run count or result is claimed.\nWhen: After the week of daily runs. Let the slips land, bring in the eight dated patches one after another, then open the fork from the 15 Oct patch and leave it open: the two lines are equal on purpose. Then ask whether people use what the factory delivers.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
