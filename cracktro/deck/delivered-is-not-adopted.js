window.CracktroDeck.slide({
  id: "delivered-is-not-adopted",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-dna";
    const LAST = 3;
    // measured: github/gh-aw metrics/lifecycle.json totals, 5,250 retained deliveries, snapshot 7 Dec 2026
    const DELIVERED = 5250, PR = [103, 142];
    // ledger buckets, as counted
    const N = { human: 164, bot: 11, delivery: 2972, na: 842, pending: 65, unknown: 717, rejected: 479 };
    // [count, kind, step it appears, label, detail lines]; top to bottom
    const ROWS = [
      [N.human, "yes", 3, "adopted by a person", []],
      [N.delivery + N.na + N.bot, "sys", 1, "no person asked",
        ["2,972 accepted at delivery, by rule", "842 not applicable: bookkeeping", "11 bot merges or legacy records"]],
      [N.pending + N.unknown, "wait", 2, "no answer yet", ["717 unknown, 65 pending. Unknown is not zero."]],
      [N.rejected, "no", 2, "marked rejected", []],
    ];
    const fmt = value => window.CracktroMeasurements.format({ value, digits: 0 });
    const pct = n => ((n * 100) / DELIVERED).toFixed(1) + "%";
    const [YES, SYS, WAIT, NO] = ROWS.map(r => r[0]);
    const OPEN = DELIVERED - SYS; // outputs left after delivery-rule, bookkeeping, bot-merge and legacy records
    // geometry (stage px): one scale for both ends, so a ribbon keeps its width from the delivered bar to its node
    const TOP = 384, H = 400, GAP = 36, SX0 = 320, SX = 360, TX = 1000, NW = 24, LX = 1060;
    const k = H / DELIVERED, STOP = TOP + GAP * (ROWS.length - 1) / 2;
    let sy = STOP, ty = TOP;
    const geo = ROWS.map(r => {
      const w = r[0] * k, g = { s0: sy, s1: sy + w, t0: ty, t1: ty + w };
      sy += w;
      ty += w + GAP;
      return g;
    });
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
      .${P}-src-n { position: absolute; left: var(--u-mx); width: 232px; top: 540px; margin: 0; }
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
      .${P}-lab text { font-family: var(--sans); fill: var(--u-ink); }
      .${P}-lab .n { font: 400 60px/1 var(--display); letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
      .${P}-lab .w { font: 400 34px/1 var(--sans); }
      .${P}-lab .d { font: 400 26px/1 var(--sans); fill: var(--u-ink-2); }
      .${P}-det { transition: opacity .4s; }
      .${P}[data-step="2"] .k-sys .${P}-det { opacity: 0; }
      .${P}[data-step="3"] .${P}-r, .${P}[data-step="3"] .${P}-f:not(.k-yes), .${P}[data-step="3"] .${P}-node:not(.k-yes) { opacity: .4; }
      .${P}[data-step="3"] .${P}-lab { opacity: 0; visibility: hidden; }
      .${P}-rest { position: absolute; left: ${LX}px; top: 760px; margin: 0; font-size: 32px; line-height: 1.3; color: var(--u-ink-2);
        opacity: 0; transition: opacity .5s .3s; }
      .${P}[data-step="3"] .${P}-rest { opacity: 1; }
      .${P}-ask { position: absolute; left: ${LX}px; top: 548px; margin: 0; font: 400 56px/1.1 var(--display); letter-spacing: -0.02em;
        color: var(--u-ink); opacity: 0; visibility: hidden; transition: opacity .4s; }
      .${P}[data-step="0"] .${P}-ask { opacity: 1; visibility: visible; }
      .${P}-call { position: absolute; left: ${LX}px; top: 380px; width: 760px; color: var(--u-green-ink); opacity: 0; visibility: hidden; transition: opacity .5s;
        display: grid; grid-template-columns: auto auto; justify-content: start; align-items: baseline; column-gap: 48px; }
      .${P}[data-step="3"] .${P}-call { opacity: 1; visibility: visible; }
      .${P}-call b { font: 400 220px/1.1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
      .${P}-call .pc { font: 400 92px/1 var(--display); letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
      .${P}-call .by { grid-column: 1 / -1; margin-top: 44px; font-size: 38px; line-height: 1.2; }
      .${P}-rest b { font-weight: 400; color: var(--u-ink); }
      .${P}-src { position: absolute; left: 200px; top: 924px; margin: 0; font: 400 16px/1.5 var(--mono);
        letter-spacing: .08em; text-transform: uppercase; color: var(--u-ink-3); white-space: nowrap; }
      .${P}-src b { font-weight: 400; color: var(--u-ink); }
      .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const ribbons = ROWS.map((r, i) => s("path", { d: ribbon(geo[i]), class: `${P}-r k-${r[1]}`, "data-s": r[2], "--d": `${i * 0.08}s` }));
    // Each state's colour wipes along its ribbon from the delivered bar to its node.
    const fills = ROWS.map((r, i) => s("path", { d: ribbon(geo[i]), class: `${P}-f k-${r[1]}`, "data-s": r[2], "data-cr-chart-mark": "" }));
    const nodes = ROWS.map((r, i) => s("rect", { x: TX, y: geo[i].t0, width: NW, height: geo[i].t1 - geo[i].t0, rx: 2, class: `${P}-node k-${r[1]}`, "data-s": r[2] }));
    const labs = ROWS.slice(1).map((r, i) => {
      const g = geo[i + 1], y = (g.t0 + g.t1) / 2 + [8, -24, -14, -14][r[4].length] + (r[1] === "no" ? 10 : 0);
      return s("g", { class: `${P}-lab k-${r[1]}`, "data-s": r[2] },
        s("text", { x: LX, y }, s("tspan", { class: "n" }, fmt(r[0])), s("tspan", { class: "w", dx: 16 }, `${r[3]} \u00b7 ${pct(r[0])}`)),
        s("g", { class: `${P}-det` }, r[4].map((d, j) => s("text", { x: LX, y: y + 50 + j * 38, class: "d" }, d))));
    });
    const bars = [s("rect", { x: SX0, y: STOP, width: SX - SX0, height: H, class: `${P}-bar` }),
      s("rect", { x: SX0, y: geo[0].s0, width: SX - SX0, height: geo[0].s1 - geo[0].s0, class: `${P}-bar k-yes` })];
    const svg = s("svg", { class: `${P}-svg`, "data-cr-chart": "adoption", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, s("pattern", { id: `${P}-hatch`, width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" },
        s("rect", { width: 10, height: 10, class: `${P}-hb` }), s("rect", { width: 3, height: 10, class: `${P}-hs` }))),
      ribbons, fills, bars, nodes, labs);

    const call = h("div", { class: `${P}-call` }, h("b", {}, fmt(YES)), h("span", { class: "pc" }, pct(YES)), h("span", { class: "by" }, "adopted by a person"));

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
      note: `Delivery and adoption are separate facts; of every accepted kind, only a person's explicit decision feeds attributed value. In the 7 Dec 2026 snapshot that is ${fmt(YES)} of ${fmt(DELIVERED)} outputs, or ${((YES * 100) / OPEN).toFixed(1)}% of the ${fmt(OPEN)} left after delivery-rule, bookkeeping, bot-merge and legacy records. Pull requests fared best: ${PR[0]} of ${PR[1]} merged by a person. Marked rejected does not mean a person said no: the snapshot does not separate people from automation. In a later live read of the public ledger (29 Dec 2026, 636 marked rejected, not this snapshot), adoption.actor was github-actions[bot] for 403, a person for 57 and blank for 176. Measure your own fleet with gh aw logs --adoption --json.`,
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/delivery-adoption.md?plain=1#L85-L94",
    });

    const root = frame(`u-evidence ${P}`, eyebrow("Evidence \u00b7 delivered is not adopted"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, `Of ${fmt(DELIVERED)} delivered outputs,`, h("br"),
        h("span", { class: "u-em" }, "only 3 in 100 were adopted by a person.")),
      h("p", { class: `${P}-lede` }, h("b", {}, "Delivered"), " means an agent's output was applied. ",
        h("b", {}, "Adopted"), " means a person said yes."),
      h("div", { class: `${P}-ev` }, evBtn),
      h("p", { class: `${P}-src-n` }, h("b", {}, fmt(DELIVERED)), h("span", {}, "outputs delivered by gh-aw's own workflows")),
      svg, h("p", { class: `${P}-ask` }, "Where did they go?"), call, h("p", { class: `${P}-rest` }, h("b", {}, fmt(DELIVERED - YES)), " others: no person's yes on record"),
      h("p", { class: `${P}-src` },
        h("b", {}, "Measured"), " \u00b7 github/gh-aw Metrics Collector lifecycle ledger (metrics/lifecycle.json) \u00b7 snapshot 7 Dec 2026",
        h("br"), `${fmt(DELIVERED)} retained deliveries, 17 Nov \u2013 3 Dec 2026 \u00b7 coverage is partial: 841 workflow runs (runs, not outputs) were unavailable`));
    const slideEl = root.firstChild;
    const marked = [...fills, ...nodes, ...labs];

    let step = 0;
    const apply = () => {
      slideEl.dataset.step = String(step);
      for (const n of marked) n.classList.toggle("on", +n.getAttribute("data-s") <= step);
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
      `Measured on github/gh-aw, snapshot 7 December 2026: one purple bar of ${fmt(DELIVERED)} outputs delivered by gh-aw's own workflows over two weeks splits into four pale purple ribbons, each as wide at its end as at the bar. Where did they go? Delivered means an agent's output was applied; adopted means a person said yes.`,
      `${fmt(SYS)} outputs, ${pct(SYS)}, turn grey: no person asked. 2,972 accepted by rule at delivery (comments, reviews, labels), 842 not applicable (bookkeeping), 11 bot merges or legacy records.`,
      `${fmt(WAIT)} outputs, ${pct(WAIT)}, are hatched: 65 pending and 717 unknown, with no evidence yet; unknown is not zero. The grey ribbon keeps only its total. ${fmt(NO)}, ${pct(NO)}, are marked rejected: closed, unmerged or reversed. The snapshot does not separate people from automation.`,
      `Peak: everything else dims to one grey mass; one thin green ribbon remains, leading to ${fmt(YES)} and ${pct(YES)}. About 3 in 100 outputs were adopted by a person, the only adoption that counts as value. The other ${fmt(DELIVERED - YES)} have no person's yes on record.`,
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), o.instant || how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      group: "evidence",
      notes:
        `What: Every output gh-aw's own workflows delivered and still retain, ${fmt(DELIVERED)} between 17 Nov and 3 Dec 2026, followed to its adoption state in the Metrics Collector's lifecycle ledger (measured, snapshot 7 Dec 2026). Delivered means a safe output was actually applied; adoption is a separate decision.\nWhy: 2,972 were accepted at delivery (comments, reviews, labels), 842 are bookkeeping (ledger, memory, coverage uploads), 11 are 3 bot merges and 8 legacy records, 65 are pending and 717 have no evidence yet, 479 are marked rejected (closed, unmerged or reversed, by people or automation; the snapshot does not separate them) and ${YES} (${pct(YES)}) adopted by a person: ${((YES * 100) / OPEN).toFixed(1)}% of the ${fmt(OPEN)} left after delivery-rule, bookkeeping, bot-merge and legacy records. Pull requests did best, ${PR[0]} of ${PR[1]} merged by a person. Only that human yes counts toward value. Requests, staged previews and failed handlers are never counted as delivered. Measure your own fleet with gh aw logs --adoption --json.\nWhen: Closes the evidence band before the closing factory metaphor. Build delivered, then automatic acceptance, unknown and rejected, and land the Peak on the green ribbon. Coverage is partial: 841 workflow runs were unavailable. That counts runs, a different unit from the 717 outputs whose adoption is unknown; how many outputs those runs hold is not known. Unknown is not zero. If someone asks who rejected them: in a later live read of the public ledger (29 Dec 2026, 636 marked rejected, not this snapshot), adoption.actor was github-actions[bot] for 403, a person for 57 and blank for 176.`,
      el: root,
      ...st,
    };
  },
});
