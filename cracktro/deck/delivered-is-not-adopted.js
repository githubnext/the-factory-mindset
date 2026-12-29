window.CracktroDeck.slide({
  id: "delivered-is-not-adopted",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-dna";
    const LAST = 3;
    // measured: github/gh-aw metrics/lifecycle.json totals, 5,250 retained deliveries, snapshot 7 Dec 2026
    const DELIVERED = 5250, PR = [103, 142];
    // [key, count, kind, step it appears, label]; top to bottom
    const ROWS = [
      ["human", 164, "yes", 3, "adopted by a person"],
      ["bot", 11, "sys", 1, "bot merge or legacy rule"],
      ["delivery", 2972, "sys", 1, "accepted at delivery"],
      ["na", 842, "sys", 1, "not applicable"],
      ["pending", 65, "wait", 2, "pending"],
      ["unknown", 717, "wait", 2, "unknown"],
      ["rejected", 479, "no", 2, "rejected"],
    ];
    const fmt = value => window.CracktroMeasurements.format({ value, digits: 0 });
    const pct = n => ((n * 100) / DELIVERED).toFixed(1) + "%";
    const sum = (pred) => ROWS.filter(pred).reduce((a, r) => a + r[1], 0);
    const SYS = sum(r => r[2] === "sys"), WAIT = sum(r => r[2] === "wait"), NO = sum(r => r[2] === "no"), YES = ROWS[0][1];
    const OPEN = DELIVERED - SYS; // outputs not settled by rule, bot or bookkeeping
    const GLYPH = { yes: "\u2713", no: "\u2715", wait: "?", sys: "\u00b7" };
    // geometry (stage px): delivered bar x 320..360, ribbons to the nodes at x 1000..1024, labels from x 1052
    const TOP = 404, H = 468, GAP = 18, SX0 = 320, SX = 360, TX = 1000, NW = 24, LX = 1052;
    const k = (H - GAP * (ROWS.length - 1)) / DELIVERED;
    let sy = TOP, ty = TOP;
    const geo = ROWS.map(r => {
      const sh = (r[1] * H) / DELIVERED, th = Math.max(4, r[1] * k);
      const g = { s0: sy, s1: sy + sh, t0: ty, t1: ty + th };
      sy += sh;
      ty += th + GAP;
      return g;
    });
    // labels start at each node's centre, then push apart (62 px) and pull back above the floor
    const SPACE = 64;
    const ly = geo.map(g => (g.t0 + g.t1) / 2 + 8);
    for (let i = 1; i < ly.length; i++) ly[i] = Math.max(ly[i], ly[i - 1] + SPACE);
    ly[ly.length - 1] = Math.min(ly[ly.length - 1], TOP + H - 14);
    for (let i = ly.length - 2; i >= 0; i--) ly[i] = Math.min(ly[i], ly[i + 1] - SPACE);
    const MX = (SX + TX) / 2;
    const ribbon = g => `M${SX} ${g.s0} C${MX} ${g.s0} ${MX} ${g.t0} ${TX} ${g.t0} L${TX} ${g.t1} C${MX} ${g.t1} ${MX} ${g.s1} ${SX} ${g.s1}Z`;

    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1640px; }
      .${P} .${P}-h .u-em { color: var(--u-ink-3); transition: color .6s; }
      .${P}[data-step="3"] .${P}-h .u-em { color: var(--u-green); }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 30px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-lede b { font-weight: 400; color: var(--u-ink); }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
      .${P}-src-n { position: absolute; left: var(--u-mx); width: 232px; top: 556px; margin: 0; }
      .${P}-src-n b { display: block; font: 400 88px/1 var(--display); letter-spacing: -0.04em; color: var(--u-ink);
        font-variant-numeric: tabular-nums; }
      .${P}-src-n span { display: block; margin-top: 14px; font: 400 18px/1.4 var(--mono); letter-spacing: .1em;
        text-transform: uppercase; color: var(--u-purple-ink); }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-bar { fill: var(--u-purple); }
      .${P}-bar.k-yes { opacity: 0; transition: opacity .5s; }
      .${P}[data-step="3"] .${P}-bar.k-yes { fill: var(--u-green); opacity: 1; }
      .${P}-r { fill: var(--u-purple); fill-opacity: .16; transform-box: fill-box; transform-origin: left center;
        transition: opacity .5s; }
      .${P}-f { clip-path: inset(0 100% 0 0); transition: clip-path .9s cubic-bezier(.4,0,.2,1), opacity .5s; }
      .${P}-f.on { clip-path: inset(0 0 0 0); }
      .${P}-go .${P}-r { animation: ${P}-grow 1.1s cubic-bezier(.2,.9,.2,1) both; animation-delay: var(--d, 0s); }
      @keyframes ${P}-grow { from { transform: scaleX(0); } to { transform: none; } }
      .${P}-f.k-sys { fill: var(--u-muted); fill-opacity: .7; }
      .${P}-f.k-wait { fill: url(#${P}-hatch); fill-opacity: 1; }
      .${P}-f.k-no { fill: var(--u-ink-3); fill-opacity: .5; }
      .${P}-f.k-yes { fill: var(--u-green); fill-opacity: 1; }
      .${P}-hb { fill: var(--u-canvas); } .${P}-hs { fill: var(--u-ink-3); }
      .${P}-node, .${P}-lab { opacity: 0; transition: opacity .45s .15s; }
      .${P}-node.on, .${P}-lab.on { opacity: 1; }
      .${P}-node.k-sys { fill: var(--u-ink-3); } .${P}-node.k-wait { fill: var(--u-muted); stroke: var(--u-ink-3); stroke-width: 1.5; }
      .${P}-node.k-no { fill: var(--u-ink-2); } .${P}-node.k-yes { fill: var(--u-green); }
      .${P}-lab path { fill: none; stroke: var(--u-ink-3); stroke-width: 1.5; }
      .${P}-lab text { font-family: var(--sans); fill: var(--u-ink); }
      .${P}-lab .g { font: 400 20px/1 var(--mono); fill: var(--u-ink-2); }
      .${P}-lab .n { font: 400 36px/1 var(--display); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
      .${P}-lab .w { font: 400 26px/1 var(--sans); }
      .${P}[data-step="3"] .${P}-r, .${P}[data-step="3"] .${P}-f:not(.k-yes), .${P}[data-step="3"] .${P}-node:not(.k-yes) { opacity: .4; }
      .${P}[data-step="3"] .${P}-lab { opacity: 0; visibility: hidden; }
      .${P}-rest { position: absolute; left: 1052px; top: 740px; margin: 0; font-size: 32px; line-height: 1.3; color: var(--u-ink-2);
        opacity: 0; transition: opacity .5s .3s; }
      .${P}[data-step="3"] .${P}-rest { opacity: 1; }
      .${P}-call { position: absolute; left: 1488px; top: 404px; width: 368px; box-sizing: border-box; padding: 24px 28px;
        border: var(--u-stroke) solid var(--u-purple); border-radius: var(--u-r); transition: border-color .4s; }
      .${P}-call.yes { left: 1052px; top: 364px; width: 760px; padding: 0; border-color: transparent; color: var(--u-green-ink);
        display: grid; grid-template-columns: auto auto; justify-content: start; align-items: baseline; column-gap: 48px; }
      .${P}-call.yes .big { margin: 0; font-size: 220px; line-height: 1.1; }
      .${P}-call.yes .pc { font: 400 92px/1 var(--display); letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
      .${P}-call.yes .by { grid-column: 1 / -1; margin-top: 44px; font-size: 38px; line-height: 1.2; }
      .${P}-call .k { margin: 0; font: 400 26px/1.3 var(--sans); color: var(--u-ink-2); }
      .${P}-call .big { display: block; margin-top: 10px; font: 400 76px/1.12 var(--display); letter-spacing: -0.04em;
        font-variant-numeric: tabular-nums; color: var(--u-ink); }
      .${P}-call .sh { display: block; margin-top: 6px; font: 400 26px/1.25 var(--sans); color: var(--u-ink-2); }
      .${P}-call .two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      .${P}-call .two .big { font-size: 60px; }
      .${P}-call p.l { margin: 14px 0 0; font-size: 24px; line-height: 1.3; color: var(--u-ink); }
      .${P}-call.yes .big { color: var(--u-green-ink); }
      .${P}-rest b { font-weight: 400; color: var(--u-ink); }
      .${P}-src { position: absolute; left: 200px; top: 912px; margin: 0; font: 400 16px/1.5 var(--mono);
        letter-spacing: .08em; text-transform: uppercase; color: var(--u-ink-3); white-space: nowrap; }
      .${P}-src b { font-weight: 400; color: var(--u-ink); }
      .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const ribbons = ROWS.map((r, i) => s("path", { d: ribbon(geo[i]), class: `${P}-r k-${r[2]}`, "data-s": r[3], "--d": `${(i % 3) * 0.08}s` }));
    // Each state's colour wipes along its ribbon from the delivered bar to its node.
    const fills = ROWS.map((r, i) => s("path", { d: ribbon(geo[i]), class: `${P}-f k-${r[2]}`, "data-s": r[3], "data-cr-chart-mark": "" }));
    const nodes = ROWS.map((r, i) => s("rect", { x: TX, y: geo[i].t0, width: NW, height: geo[i].t1 - geo[i].t0, rx: 2, class: `${P}-node k-${r[2]}`, "data-s": r[3] }));
    const labs = ROWS.map((r, i) => {
      const c = (geo[i].t0 + geo[i].t1) / 2, y = ly[i];
      return s("g", { class: `${P}-lab k-${r[2]}`, "data-s": r[3] },
        s("path", { d: `M${TX + NW + 4} ${c} C${TX + 38} ${c} ${TX + 34} ${y - 9} ${LX - 6} ${y - 9}` }),
        s("text", { x: LX, y },
          s("tspan", { class: "g" }, GLYPH[r[2]]),
          s("tspan", { class: "n", dx: 10 }, fmt(r[1])),
          s("tspan", { class: "w", dx: 12 }, r[4])));
    });
    const bars = [s("rect", { x: SX0, y: TOP, width: SX - SX0, height: H, class: `${P}-bar` }),
      s("rect", { x: SX0, y: geo[0].s0, width: SX - SX0, height: geo[0].s1 - geo[0].s0, class: `${P}-bar k-yes` })];
    const svg = s("svg", { class: `${P}-svg`, "data-cr-chart": "adoption", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, s("pattern", { id: `${P}-hatch`, width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" },
        s("rect", { width: 10, height: 10, class: `${P}-hb` }), s("rect", { width: 3, height: 10, class: `${P}-hs` }))),
      ribbons, fills, bars, nodes, labs);

    const call = h("div", { class: `${P}-call`, "aria-live": "polite" });
    const fact = (big, share) => h("div", {}, h("b", { class: "big" }, big), h("span", { class: "sh" }, share));
    const CALL = [
      () => ["", [h("p", { class: "k" }, "Where did they go?"), fact(String(ROWS.length), "adoption states"),
        h("p", { class: "l" }, "Each output ends in exactly one.")]],
      () => ["", [h("p", { class: "k" }, "Accepted, no person asked"), fact(fmt(SYS), `${pct(SYS)} of delivered`)]],
      () => ["", [h("div", { class: "two" }, fact(fmt(WAIT), `${pct(WAIT)} no\u00a0answer`), fact(fmt(NO), `${pct(NO)} rejected`)),
        h("p", { class: "l" }, "Unknown is not zero.")]],
      () => ["yes", [h("b", { class: "big" }, fmt(YES)), h("span", { class: "pc" }, pct(YES)), h("span", { class: "by" }, "adopted by a person")]],
    ];

    const evBtn = window.CracktroDeck.evidence({
      kind: "markdown",
      title: "Only a person's adoption counts toward value",
      file: "docs/src/content/docs/reference/delivery-adoption.md",
      first: 85,
      lines: [
        "Other registered publications, mutations, and delegations can explicitly adopt",
        "at delivery when their rule permits it. Such records carry",
        "`acceptance_kind: \"fallback_delivery\"` and `human_verified: false`; they are not",
        "human approvals. Supported effect adapters can subsequently observe retention or",
        "reversal. Other proposal types retain pending/unobserved coverage until their",
        "provider adapter is implemented.",
        "",
        "Summaries separate `accepted_human`, `accepted_automation`, and",
        "`accepted_delivery_fallback`. Value attribution counts only `explicit_human`",
        "adoption.",
      ],
      mark: [92, 93],
      note: `Delivery and adoption are separate facts; of every accepted kind, only a person's explicit decision feeds attributed value. In the 7 Dec 2026 snapshot that is ${fmt(YES)} of ${fmt(DELIVERED)} outputs, or ${((YES * 100) / OPEN).toFixed(1)}% of the ${fmt(OPEN)} not settled by rule. Pull requests fared best: ${PR[0]} of ${PR[1]} merged by a person. Measure your own fleet with gh aw logs --adoption --json.`,
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/delivery-adoption.md?plain=1#L85-L94",
    });

    const root = frame(`u-evidence ${P}`, eyebrow("Evidence \u00b7 delivered is not adopted"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, `Of ${fmt(DELIVERED)} delivered outputs,`, h("br"),
        h("span", { class: "u-em" }, "only 3 in 100 were adopted by a person.")),
      h("p", { class: `${P}-lede` }, h("b", {}, "Delivered"), " means an agent's output was applied. ",
        h("b", {}, "Adopted"), " means a person said yes."),
      h("div", { class: `${P}-ev` }, evBtn),
      h("p", { class: `${P}-src-n` }, h("b", {}, fmt(DELIVERED)), h("span", {}, "outputs delivered by gh-aw's own workflows")),
      svg, call, h("p", { class: `${P}-rest` }, h("b", {}, fmt(DELIVERED - YES)), " others: no person's yes on record"),
      h("p", { class: `${P}-src` },
        h("b", {}, "Measured"), " \u00b7 github/gh-aw Metrics Collector lifecycle ledger (metrics/lifecycle.json) \u00b7 snapshot 7 Dec 2026",
        h("br"), `${fmt(DELIVERED)} retained deliveries, 17 Nov \u2013 3 Dec 2026 \u00b7 partial coverage: 841 runs unavailable, counted as unknown`));
    const slideEl = root.firstChild;
    const marked = [...fills, ...nodes, ...labs];

    let step = 0;
    const apply = () => {
      slideEl.dataset.step = String(step);
      for (const n of marked) n.classList.toggle("on", +n.getAttribute("data-s") <= step);
      const [kind, kids] = CALL[step]();
      call.className = `${P}-call${kind ? " " + kind : ""}`;
      call.replaceChildren(...kids);
    };
    const show = (n, inst, grow) => {
      step = n;
      slideEl.classList.toggle(`${P}-inst`, !!inst);
      if (grow) {
        slideEl.classList.remove(`${P}-go`);
        void slideEl.getBoundingClientRect();
        if (!inst) slideEl.classList.add(`${P}-go`);
      }
      apply();
      if (inst) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      `Measured on github/gh-aw, snapshot 7 December 2026: one purple bar of ${fmt(DELIVERED)} outputs delivered by gh-aw's own workflows over two weeks splits into seven pale purple ribbons, one per adoption state. Delivered means an agent's output was applied; adopted means a person said yes.`,
      `${fmt(SYS)} outputs, ${pct(SYS)}, turn grey: accepted with no person asked. 2,972 accepted at delivery (comments, reviews, labels), 842 not applicable bookkeeping, 11 bot merges or legacy records.`,
      `${fmt(WAIT)} outputs, ${pct(WAIT)}, are hatched: 65 pending and 717 unknown, with no evidence yet; unknown is not zero. ${fmt(NO)}, ${pct(NO)}, were rejected: closed, unmerged or reversed.`,
      `Peak: everything else dims to one grey mass; one thin green ribbon remains, leading to ${fmt(YES)} and ${pct(YES)}. About 3 in 100 outputs were adopted by a person, the only adoption that counts as value. The other ${fmt(DELIVERED - YES)} have no person's yes on record.`,
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), o.instant || how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      group: "evidence",
      notes:
        `What: Every output gh-aw's own workflows delivered and still retain, ${fmt(DELIVERED)} between 17 Nov and 3 Dec 2026, followed to its adoption state in the Metrics Collector's lifecycle ledger (measured, snapshot 7 Dec 2026). Delivered means a safe output was actually applied; adoption is a separate decision.\nWhy: 2,972 were accepted at delivery (comments, reviews, labels), 842 are bookkeeping (ledger, memory, coverage uploads), 11 are 3 bot merges and 8 legacy records, 65 are pending and 717 have no evidence yet, 479 were rejected (closed, unmerged or reversed) and ${YES} (${pct(YES)}) adopted by a person: ${((YES * 100) / OPEN).toFixed(1)}% of the ${fmt(OPEN)} not settled by rule. Pull requests did best, ${PR[0]} of ${PR[1]} merged by a person. Only that human yes counts toward value. Requests, staged previews and failed handlers are never counted as delivered. Measure your own fleet with gh aw logs --adoption --json.\nWhen: Closes the evidence band before the closing factory metaphor. Build delivered, then automatic acceptance, unknown and rejected, and land the Peak on the green ribbon. Coverage is partial (841 runs unavailable): unknown is not zero.`,
      el: root,
      ...st,
    };
  },
});
