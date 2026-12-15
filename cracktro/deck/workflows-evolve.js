window.CracktroDeck.slide({
  id: "workflows-evolve",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame, px, rows }) => {
    const P = "s-wfe";
    const LAST = 6;
    // measured on github/gh-aw: commit days (UTC) of the 42 commits touching .github/workflows/go-fan.md, snapshot 2 Dec 2026
    const DATES = ["2025-11-29", "2025-12-02", "2025-12-10", "2025-12-19", "2025-12-27", "2026-01-29", "2026-02-01",
      "2026-02-07", "2026-02-17", "2026-02-20", "2026-02-22", "2026-02-23", "2026-02-24", "2026-04-02", "2026-04-02",
      "2026-04-02", "2026-04-16", "2026-04-16", "2026-04-18", "2026-04-28", "2026-04-28", "2026-04-30", "2026-05-01",
      "2026-05-01", "2026-05-08", "2026-05-08", "2026-05-14", "2026-05-17", "2026-05-20", "2026-06-18", "2026-06-25",
      "2026-06-28", "2026-07-07", "2026-08-17", "2026-08-22", "2026-08-27", "2026-09-05", "2026-09-21", "2026-10-15",
      "2026-10-21", "2026-11-03", "2026-11-18"];
    // the eight named mutations: [commit day, step, gene, first value, value now, biology tag]; genes abridged from
    // the first (6c88dce) and current go-fan.md
    const MUT = [
      ["2025-12-10", 1, "deps", "any", "recent first", "Selection"],
      ["2025-12-19", 1, "strict", "false", "true", "Immunity"],
      ["2026-04-02", 2, "imports", "reporting", "go-source-analysis", "Gene transfer"],
      ["2026-05-01", 2, "cache", "implicit", "state.json", "Repair"],
      ["2026-05-08", 2, "output", "discussion", "issue", "Mutation"],
      ["2026-08-27", 3, "network", "required", "fallback", "Adaptation"],
      ["2026-10-15", 4, "experiment", "\u2014", "A/B + graders", "Variants"],
      ["2026-11-03", 5, "model", "default", "router/economy", "Metabolism"],
    ];
    const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const day = d => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5;
    const D0 = day("2025-11-24"), SPAN = 378, SNAP = day("2026-12-02");
    const X0 = 150, X1 = 1780, AY = 492;
    const xd = d => X0 + ((X1 - X0) * (d - D0)) / SPAN;
    const month = d => `${MON[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
    const N = DATES.length;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1600px; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 32px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P} .${P}-ax { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-k { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P}-axl { stroke: var(--u-ink); stroke-width: 2; }
      .${P}-tk { stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-snap { stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 6; }
      .${P}-dot { fill: var(--u-muted); transition: opacity .25s; }
      .${P}-bd circle { fill: var(--u-purple); }
      .${P}-bd text { font: 400 16px/1 var(--mono); fill: #ffffff; }
      .${P}-bd { opacity: 0; transform: scale(.3); transform-box: fill-box; transform-origin: center;
        transition: opacity .35s, transform .45s cubic-bezier(.2,.9,.2,1.2); }
      .${P}-bd.on { opacity: 1; transform: none; }
      .${P}-ring { fill: none; stroke: var(--u-purple); stroke-width: 3; opacity: 0; transition: opacity .4s .3s; }
      .${P}-ring.on { opacity: 1; }
      .${P}-tbl { position: absolute; left: var(--u-mx); top: 552px; width: 1060px; }
      .${P}-th, .${P}-row { display: grid; grid-template-columns: 52px 176px 1fr; align-items: center; }
      .${P}-th { height: 30px; font: 400 16px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-3); }
      .${P}-row { height: 40px; border-top: 1.5px solid var(--u-rule); font-size: 26px; line-height: 1; color: var(--u-ink-2);
        transition: background-color .3s; }
      .${P}-row:last-child { border-bottom: 1.5px solid var(--u-rule); }
      .${P}-row.now { background: rgba(88, 58, 247, .07); box-shadow: inset 4px 0 0 var(--u-purple); }
      .${P}-n { display: inline-grid; place-items: center; width: 30px; height: 30px; margin-left: 8px; border-radius: 50%;
        border: 2px solid var(--u-muted); font: 400 16px/1 var(--mono); color: var(--u-ink-3); transition: all .3s; }
      .${P}-row.on .${P}-n { background: var(--u-purple); border-color: var(--u-purple); color: #ffffff; }
      .${P}-g { font: 400 22px/1 var(--mono); color: var(--u-ink); }
      .${P}-v { white-space: nowrap; }
      .${P}-a { color: var(--u-purple-ink); opacity: 0; transition: opacity .35s .15s; }
      .${P}-row.on .${P}-b { color: var(--u-ink-3); text-decoration: line-through; text-decoration-thickness: 2px; }
      .${P}-row.on .${P}-a { opacity: 1; }
      .${P}-panes { position: absolute; left: 1184px; top: 552px; width: 672px; height: 350px; }
      .${P}-pane { position: absolute; inset: 0; padding: 24px 28px; border: var(--u-stroke) solid var(--u-ink);
        border-radius: var(--u-r); opacity: 0; visibility: hidden; transition: opacity .35s, visibility 0s .35s; }
      .${P}-pane.on { opacity: 1; visibility: visible; transition: opacity .35s .1s; }
      .${P}-pane.pk { border-color: var(--u-purple); }
      .${P}-pk { margin: 0; font: 400 18px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-2); }
      .${P}-pt { margin: 12px 0 0; font: 400 22px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-purple-ink); }
      .${P}-pb { margin: 16px 0 0; font-size: 30px; line-height: 1.3; color: var(--u-ink-2); }
      .${P}-pb b { font: 400 22px/1 var(--mono); color: var(--u-purple-ink); margin-right: 10px; }
      .${P}-q { margin: 16px 0 0; font-size: 30px; line-height: 1.3; color: var(--u-ink); }
      .${P}-big { margin: 12px 0 0; font: 400 44px/1.1 var(--display); letter-spacing: -0.025em; color: var(--u-ink); }
      .${P}-big em { font-style: normal; color: var(--u-purple); }
      .${P}-fit { margin: 12px 0 0; padding: 0; list-style: none; font: 400 20px/1.45 var(--mono); color: var(--u-ink-2); }
      .${P}-fit b { font-weight: 400; color: var(--u-purple-ink); }
      .${P}-src { position: absolute; left: var(--u-mx); top: 918px; margin: 0; font: 400 16px/1.5 var(--mono);
        letter-spacing: .08em; text-transform: uppercase; color: var(--u-ink-3); white-space: nowrap; }
      .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);

    // commits: weekly stacks on the time axis, the named mutation (if any) on top of its stack
    const named = new Map();
    MUT.forEach((m, j) => named.set(DATES.findIndex((d, i) => d === m[0] && ![...named.keys()].includes(i)), j));
    const bins = new Map();
    DATES.forEach((d, i) => {
      const b = Math.floor((day(d) - D0) / 7);
      bins.set(b, [...(bins.get(b) || []), i]);
    });
    const commits = [];
    bins.forEach((ids, b) => {
      const cx = xd(D0 + b * 7 + 3.5);
      [...ids].sort((a, c) => named.has(a) - named.has(c)).forEach((i, slot) => {
        const cy = AY - 13 - slot * 16;
        const dot = s("circle", { cx, cy, r: 6, class: `${P}-dot` });
        const j = named.get(i);
        const bd = j === undefined ? null
          : s("g", { class: `${P}-bd` }, s("circle", { cx, cy: cy - 6, r: 13 }), tx(cx, cy, "", String(j + 1), "middle"));
        commits.push({ i, x: cx, dot, bd, j, cy: cy - 6 });
      });
    });
    commits.sort((a, c) => a.i - c.i);
    const peakC = commits.find(c => c.j === 6);
    const ring = s("circle", { cx: peakC.x, cy: peakC.cy, r: 21, class: `${P}-ring` });
    // month ticks Dec 2025 .. Dec 2026
    const months = [];
    for (let k = 0; k < 13; k++) {
      const y = 2025 + Math.floor((11 + k) / 12), mo = (11 + k) % 12;
      const x = xd(Date.UTC(y, mo, 1) / 864e5);
      months.push(s("line", { x1: x, x2: x, y1: AY, y2: AY + 8, class: `${P}-tk` }),
        tx(x, AY + 32, `${P}-ax`, mo === 0 || k === 0 ? `${MON[mo]} ${y}` : MON[mo], "middle"));
    }
    const snapX = xd(SNAP);
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("circle", { cx: X0 + 6, cy: 372, r: 6, class: `${P}-dot` }),
      tx(X0 + 22, 378, `${P}-k`, `One commit to go-fan.md \u00b7 ${N} in a year`),
      s("g", { class: `${P}-bd on` }, s("circle", { cx: 812, cy: 372, r: 13 }), tx(812, 378, "", "#", "middle")),
      tx(836, 378, `${P}-k`, "Named mutation"),
      s("line", { x1: X0 - 20, x2: X1 + 20, y1: AY, y2: AY, class: `${P}-axl` }),
      months,
      s("line", { x1: snapX, x2: snapX, y1: AY - 96, y2: AY, class: `${P}-snap` }),
      tx(snapX - 10, AY - 84, `${P}-ax`, "Snapshot", "end"),
      commits.map(c => c.dot), commits.filter(c => c.bd).map(c => c.bd), ring);

    // the genome: one row per named mutation, flipping from its first value to its value now
    const rows = MUT.map(([, , g, a, b], j) => h("div", { class: `${P}-row` },
      h("span", { class: `${P}-n` }, String(j + 1)),
      h("span", { class: `${P}-g` }, g),
      h("span", { class: `${P}-v` }, h("span", { class: `${P}-b` }, a), h("span", { class: `${P}-a` }, ` \u2192 ${b}`))));
    const tbl = h("div", { class: `${P}-tbl` },
      h("div", { class: `${P}-th` }, h("span", {}, "#"), h("span", {}, "Gene"), h("span", {}, "Go-fan.md, first \u2192 now")),
      rows);

    const pane = (k, t, ...kids) => h("div", { class: `${P}-pane` }, h("p", { class: `${P}-pk` }, k), h("p", { class: `${P}-pt` }, t), ...kids);
    const line = (n, text) => h("p", { class: `${P}-pb` }, h("b", {}, String(n)), text);
    const panes = [
      pane("29 Nov 2025 \u00b7 Generation 1", "A prompt becomes a workflow",
        h("p", { class: `${P}-q` }, "\u201cEvery weekday, review one Go dependency and suggest improvements.\u201d"),
        h("p", { class: `${P}-pb` }, "Then every run is a test: run \u2192 audit \u2192 edit.")),
      pane("Dec 2025 \u00b7 Mutations 1\u20132", "Selection \u00b7 Immunity",
        line(1, "Review recently updated dependencies first."),
        line(2, "Run in strict mode, behind the firewall.")),
      pane("Apr\u2013May 2026 \u00b7 Mutations 3\u20135", "Gene transfer \u00b7 Repair \u00b7 Mutation",
        line(3, "Import the shared Go analysis tools."),
        line(4, "Name the cache file: no more false alerts."),
        line(5, "Report as an issue, not a discussion.")),
      pane("Aug 2026 \u00b7 Mutation 6", "Adaptation",
        line(6, "When network tools are blocked, fall back instead of failing.")),
      pane("15 Oct 2026 \u00b7 Mutation 7", "Variants",
        h("p", { class: `${P}-big` }, "Now its runs ", h("em", {}, "grade the next mutation.")),
        h("ul", { class: `${P}-fit` },
          h("li", {}, h("b", {}, "A/B "), "control vs candidate prompt"),
          h("li", {}, h("b", {}, "Graders "), "steps, tool failures"),
          h("li", {}, h("b", {}, "Eval "), "is the review complete?"),
          h("li", {}, h("b", {}, "Call "), "after 20 runs per variant"))),
      pane("3 Nov 2026 \u00b7 Mutation 8", "Metabolism",
        line(8, "Route its runs to an economy model."),
        h("p", { class: `${P}-big` }, `8 named of ${N} commits. `, h("em", {}, "Still evolving."))),
    ];
    panes[4].classList.add("pk");
    const evBtn = window.CracktroDeck.evidence({
      kind: "yaml",
      title: "Go Fan grades its own runs",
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
      ],
      mark: [39, 43, 47],
      note: "Mutation 7 in today's go-fan.md: graders count each run's steps and tool failures, an eval checks the review, and an experiment splits runs between control and candidate prompts.",
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/.github/workflows/go-fan.md?plain=1#L39-L48",
    });

    const root = frame(`u-evidence ${P}`, eyebrow("Evidence \u00b7 workflows evolve"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Forty-two mutations shaped Go Fan.", h("br"),
        h("span", { class: "u-em" }, "Now its own runs grade the next one.")),
      h("p", { class: `${P}-lede` }, "Go Fan reviews one Go dependency every weekday, and keeps changing."),
      h("div", { class: `${P}-ev` }, evBtn),
      svg, tbl, h("div", { class: `${P}-panes` }, panes),
      h("p", { class: `${P}-src` },
        `Measured \u00b7 github/gh-aw git history of .github/workflows/go-fan.md \u00b7 ${N} commits, 29 Nov 2025\u201317 Nov 2026 \u00b7 snapshot 2 Dec 2026`,
        h("br"), "Genes abridged from first and current go-fan.md"));
    const slideEl = root.firstChild;

    const SWEEP_AT = 200, SWEEP = 1800;
    const STEP_END = [SWEEP_AT + SWEEP + 500, 900, 900, 900, 1200, 900];
    const clamp = u => Math.max(0, Math.min(1, u));
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      const u = step > 0 ? 1 : clamp((el - SWEEP_AT) / SWEEP), px = X0 - 20 + u * (X1 - X0 + 40);
      commits.forEach(c => {
        const on = c.bd && MUT[c.j][1] <= step;
        c.dot.setAttribute("opacity", c.x <= px && !on ? "1" : "0");
        if (c.bd) c.bd.classList.toggle("on", on);
      });
      ring.classList.toggle("on", step >= 4);
      rows.forEach((r, j) => {
        r.classList.toggle("on", MUT[j][1] <= step);
        r.classList.toggle("now", MUT[j][1] === step);
      });
      panes.forEach((p, k) => p.classList.toggle("on", k === step));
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
      `Measured on github/gh-aw, snapshot 2 December 2026: ${N} grey dots sweep onto a time axis from November 2025 to November 2026, one per commit to Go Fan's Markdown file, stacked by week. Go Fan reviews one Go dependency every weekday. Generation 1 on 29 November 2025; an illustrative prompt and a run, audit, edit loop. A genome table lists eight genes at their first values.`,
      "December 2025: mutations 1 and 2 turn purple on the axis. Selection: deps flips from any to recent first. Immunity: strict flips from false to true, with the firewall.",
      "April to May 2026: mutations 3 to 5. Gene transfer: imports flips from reporting to go-source-analysis. Repair: cache flips from implicit to state.json, ending false alerts. Mutation: output flips from discussion to issue.",
      "August 2026: mutation 6, adaptation. network flips from required to fallback: when network tools are blocked, Go Fan falls back instead of failing.",
      "Peak, 15 October 2026: mutation 7, variants, ringed on the axis. experiment flips to A/B plus graders. Now its runs grade the next mutation: control against candidate prompts, graders count steps and tool failures, an eval checks the review, a call after 20 runs per variant.",
      `3 November 2026: mutation 8, metabolism. model flips from default to router/economy. 8 named of ${N} commits; still evolving.`,
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      group: "evidence",
      notes:
        `What: Go Fan, a daily workflow that reviews one Go dependency, began as a prompt, became a small Markdown workflow in Nov 2025, and changed through ${N} commits by 17 Nov 2026 (measured, github/gh-aw git history of go-fan.md, snapshot 2 Dec 2026); eight are named. The prompt wording and the run, audit, edit loop are an illustrative simplification.\nWhy: The first version only has to run. Each run is a fitness test: audits, graders and evals show what failed or cost too much, and a small Markdown edit fixes it. Since Oct 2026 an A/B experiment grades prompt variants on real runs; promotion is still a reviewed change.\nWhen: After the week of daily runs; sweep the dots, flip the genome rows group by group, land the Peak on the A/B graders mutation, then ask whether people adopt what the factory delivers.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
