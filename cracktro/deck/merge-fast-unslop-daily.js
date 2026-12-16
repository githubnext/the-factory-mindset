window.CracktroDeck.slide({
  id: "merge-fast-unslop-daily",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-mfu";
    const LAST = 4;
    // measured on gh-aw (snapshot 14 Nov 2026): merged PRs per improver, all time (26 Sep 2025 – 12 Nov 2026), by title prefix
    // (notes, reading and Show evidence only; the stage shows the total)
    const IMPROVERS = [
      ["jsweep", 144],
      ["dead-code-remover", 117],
      ["code-simplifier", 89],
      ["tidy", 66],
      ["daily-file-diet", 7],
      ["duplicate-code-detector", 4],
    ];
    // measured: improver PRs merged per UTC day, 15 Oct – 13 Nov 2026
    const DAY_UN = [1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 0, 1, 0, 3, 0, 1, 2, 1, 1, 1, 1, 0, 2, 2, 1, 1, 1, 1, 0];
    const ADDED = 34691, REMOVED = 44700;
    // measured: median lines changed (additions + deletions) per merged PR, 15 Oct – 13 Nov 2026
    const MED_UN = 85, N_UN = 32, MED_OTHER = 169, N_OTHER = 1249;
    // measured: non-generated text lines in gh-aw at c37e0fd, the last main commit before the snapshot
    const REPO_LINES = 2571364;
    const TOTAL = IMPROVERS.reduce((a, [, n]) => a + n, 0);
    const NET = REMOVED - ADDED;
    const NET_PCT = (100 * NET / REPO_LINES).toFixed(1);
    const REPO_M = (REPO_LINES / 1e6).toFixed(2);
    const DAYS_ON = DAY_UN.filter(Boolean).length;
    const fmt = n => n.toLocaleString("en-US");
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; }
      .${P} .${P}-h .u-em { color: var(--u-green); }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 212px; margin: 0; font-size: 40px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 292px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-st { font: 400 28px/1 var(--mono); letter-spacing: .14em; }
      .${P} .${P}-t { font-size: 30px; }
      .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-m2 { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-mp { fill: var(--u-purple-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); } .${P} .${P}-mk { fill: var(--u-ink); }
      .${P} .${P}-n { font: 400 20px/1 var(--mono); font-variant-numeric: tabular-nums; fill: var(--u-ink); }
      .${P} .${P}-big { font: 400 60px/1 var(--display); letter-spacing: -0.035em; font-variant-numeric: tabular-nums; }
      .${P} .${P}-claim { font-size: 30px; fill: var(--u-ink); }
      .${P} .${P}-b2 { font: 400 40px/1 var(--display); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
      .${P} .${P}-peak { font: 400 52px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-pe { fill: var(--u-green); }
      .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-c); stroke-width: 2; transition: stroke-width .3s, fill .3s; }
      .${P}-node { transition: opacity .3s; }
      .${P}-node.on .${P}-card { stroke-width: 5; }
      .${P}-node.dim { opacity: .35; }
      .${P}-ring { fill: none; stroke: var(--u-green); stroke-width: 3; }
      .${P}-icp { fill: var(--u-purple-ink); } .${P}-icg { fill: var(--u-green-ink); } .${P}-ick { fill: var(--u-ink); }
      .${P}-wire { stroke: var(--u-ink-3); stroke-width: 3; fill: none; }
      .${P}-head { fill: var(--u-ink-3); }
      .${P}-ub { fill: var(--u-green); } .${P}-ob { fill: var(--u-ink-3); }
      .${P} .${P}-found { font-size: 26px; fill: var(--u-ink-2); }
      .${P} .${P}-scale { font-size: 24px; fill: var(--u-ink-2); }
      .${P}-day { fill: var(--u-ink); opacity: 0; transform-box: fill-box; transform-origin: center; }
      .${P}-day.on { opacity: 1; animation: ${P}-pop .25s cubic-bezier(.2,.9,.2,1) both; }
      .${P}-off { fill: none; stroke: var(--u-muted); stroke-width: 2; }
      .${P}-add { fill: var(--u-ink-3); } .${P}-del { fill: var(--u-green); }
      .${P}-net { fill: none; stroke: var(--u-green-ink); stroke-width: 2; }
      /* progressive reveal: a group shows from step data-k, after data-at ms */
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-rv.on.${P}-quiet { opacity: .32; }
      .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
      @keyframes ${P}-pop { from { opacity: 0; transform: scale(.3); } to { opacity: 1; transform: none; } }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const aw = window.CracktroDeck.aw;
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);
    const clipId = `${P}-clip`;

    // ----- left: the speaker's cycle (illustrative); clockwise FIND → FIX → MERGE → REPEAT → FIND -----
    const CW = 320, CH = 140;
    const NODES = [
      { id: "find", x: 64, y: 296, hue: "u-purple", ink: `${P}-mp`, stage: "FIND", what: "Duplicate code", who: "Agent", ic: "copilot", icCls: `${P}-icp` },
      { id: "fix", x: 544, y: 296, hue: "u-purple", ink: `${P}-mp`, stage: "FIX", what: "Refactor and test", who: "Agent", ic: "copilot", icCls: `${P}-icp` },
      { id: "merge", x: 544, y: 520, hue: "u-green", ink: `${P}-mg`, stage: "MERGE", what: "Small delightful PR", who: "Human", ic: "merge", icCls: `${P}-icg` },
      { id: "repeat", x: 64, y: 520, hue: "u-black", ink: `${P}-mk`, stage: "REPEAT", what: "Daily", who: "Scheduled", ic: "calendar", icCls: `${P}-ick` },
    ];
    const NODE_AT = 450;
    const nodeEls = NODES.map((n, i) => {
      const badge = n.who === "Human"
        ? s("g", {},
          s("circle", { cx: n.x + CW - 48, cy: n.y + 42, r: 25, class: `${P}-ring` }),
          s("image", { href: aw.avatars.mona, x: n.x + CW - 70, y: n.y + 20, width: 44, height: 44, "clip-path": `url(#${clipId})`, "aria-hidden": "true" }))
        : icon(n.ic, n.x + CW - 48, n.y + 42, 40, n.icCls);
      return rv(0, i * NODE_AT,
        s("g", { class: `${P}-node ${n.hue}`, "data-n": n.id },
          rect(n.x, n.y, CW, CH, `${P}-card`),
          tx(n.x + 28, n.y + 54, `${P}-st ${n.ink}`, n.stage),
          tx(n.x + 28, n.y + 94, `${P}-t`, n.what),
          icon(n.ic === "merge" ? "person" : n.ic, n.x + 40, n.y + 117, 20, n.icCls),
          tx(n.x + 60, n.y + 124, `${P}-m ${n.ink}`, n.who),
          badge));
    });
    const nodeGroups = nodeEls.map(g => g.firstChild);
    const WIRES = [
      [394, 366, 534, 366],
      [704, 446, 704, 510],
      [534, 590, 394, 590],
      [224, 510, 224, 446],
    ];
    const wireEls = WIRES.map(([x1, y1, x2, y2], i) =>
      rv(0, i * NODE_AT + 300, s("line", { x1, y1, x2, y2, class: `${P}-wire`, "marker-end": `url(#${P}-ah)` })));
    const cycle = s("g", {}, nodeEls, wireEls);

    // ----- right: the receipts on gh-aw, in cycle order, one visual per step -----
    const X0 = 960;
    // FIND + FIX: the total, and what the Daily Improvers actually found (duplicate code is the talk's example, not the bulk)
    const step1 = rv(1, 0,
      s("text", { x: X0, y: 300, class: `${P}-m` }, s("tspan", { class: `${P}-mp` }, "FIND + FIX"), " · six workflows"),
      s("text", { x: X0, y: 380, class: `${P}-claim` }, s("tspan", { class: `${P}-big` }, String(TOTAL)), " cleanup PRs merged"),
      rv(1, 500,
        tx(X0, 430, `${P}-found`, "Mostly bloated JavaScript and dead Go code."),
        tx(X0, 466, `${P}-found`, `Duplicate code: ${IMPROVERS.find(([n]) => n === "duplicate-code-detector")[1]} of the ${TOTAL}.`)));

    // MERGE: median lines changed per merged PR, Daily Improver vs every other gh-aw PR, same 30 days, one scale
    const MB_NAME = 1176, MB_X = 1196, MB_MAX = 360, MB_SC = MB_MAX / MED_OTHER, MB_AT = 300, MB_GAP = 250, MB_DUR = 600;
    const mbars = [
      ["Daily Improver", MED_UN, N_UN, `${P}-ub`],
      ["other PRs", MED_OTHER, N_OTHER, `${P}-ob`],
    ].map(([name, v, n, cls], i) => {
      const y = 612 + i * 34;
      const bar = rect(MB_X, y, 0, 24, cls, 0);
      const num = tx(MB_X + 10, y + 19, `${P}-n`, `${v} lines · ${fmt(n)} PRs`);
      return { bar, num, w: v * MB_SC, at: MB_AT + i * MB_GAP, el: s("g", {}, tx(MB_NAME, y + 19, `${P}-m2`, name, "end"), bar, num) };
    });
    const step2 = rv(2, 0,
      s("text", { x: X0, y: 532, class: `${P}-m` }, s("tspan", { class: `${P}-mg` }, "MERGE"), " · median lines per PR · 15 Oct – 13 Nov 2026"),
      s("text", { x: X0, y: 588, class: `${P}-claim` }, s("tspan", { class: `${P}-b2` }, "Half the size"), " of a typical gh-aw PR"),
      mbars.map(b => b.el));

    const DAY_AT = 150, DAY_GAP = 45, DX = 28;
    const days = DAY_UN.map((v, i) => {
      const x = X0 + i * DX;
      return v
        ? s("rect", { x, y: 740, width: 22, height: 22, rx: 3, class: `${P}-day` })
        : rect(x + 1, 741, 20, 20, `${P}-off`, 3);
    });
    const dayOn = days.map((d, i) => (DAY_UN[i] ? [d, DAY_AT + i * DAY_GAP] : null)).filter(Boolean);
    const step3 = rv(3, 0,
      s("text", { x: X0, y: 724, class: `${P}-m` }, s("tspan", { class: `${P}-mk` }, "REPEAT"), " · same 30 days"),
      days,
      rv(3, DAY_AT + DAY_UN.length * DAY_GAP,
        s("text", { x: X0, y: 806, class: `${P}-claim` }, "Daily Improver PR merged on ", s("tspan", { class: `${P}-b2` }, `${DAYS_ON} of ${DAY_UN.length}`), " days")));

    // ----- the Peak, under the cycle: lines added vs removed on one scale -----
    const LX = 64, LNAME = 200, LBAR = 216, L_MAX = 480, L_SC = L_MAX / REMOVED, L_DUR = 900, NET_AT = 1100;
    const addBar = rect(LBAR, 724, 0, 24, `${P}-add`, 0);
    const delBar = rect(LBAR, 754, 0, 24, `${P}-del`, 0);
    const addEnd = LBAR + ADDED * L_SC, delEnd = LBAR + L_MAX;
    const step4 = rv(4, 0,
      s("text", { x: LX, y: 706, class: `${P}-m` }, s("tspan", { class: `${P}-mk` }, "ALL FOUR"), ` · lines, ${TOTAL} PRs`),
      tx(LNAME, 742, `${P}-m2`, "added", "end"),
      tx(LNAME, 772, `${P}-m2`, "removed", "end"),
      addBar, delBar,
      rv(4, L_DUR, tx(addEnd + 10, 743, `${P}-n`, `+${fmt(ADDED)}`), tx(delEnd + 10, 773, `${P}-n`, `−${fmt(REMOVED)}`)),
      rv(4, NET_AT,
        s("path", { d: `M${addEnd} 784V792H${delEnd}V784`, class: `${P}-net` }),
        tx((addEnd + delEnd) / 2, 816, `${P}-m ${P}-mg`, `net −${fmt(NET)}`, "middle")));
    const SCALE_AT = NET_AT + 500, PEAK_AT = SCALE_AT + 700, REL_AT = PEAK_AT + 900;
    // scale context: the net against the whole repository at the snapshot
    const scale = rv(4, SCALE_AT,
      tx(LX, 852, `${P}-scale`, `${NET_PCT}% of gh-aw's ${REPO_M}M non-generated lines: a trim, not a rewrite.`));
    const peak = rv(4, PEAK_AT,
      s("text", { x: 64, y: 922, class: `${P}-peak` }, "Daily Improvers deleted ", s("tspan", { class: `${P}-pe` }, "10,000 more lines"), " than they wrote, one small PR a day."));
    const release = rv(4, REL_AT,
      tx(1856, 852, `${P}-m2`, "Lines, not a quality score", "end"));
    const src = rv(1, 0,
      tx(64, 966, `${P}-src`, `Measured · gh-aw PRs by title prefix · since 26 Sep 2025 · repo at c37e0fd · snapshot 14 Nov 2026`));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {},
        s("clipPath", { id: clipId, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" })),
        s("marker", { id: `${P}-ah`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
          s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` }))),
      cycle, step1, step2, step3, step4, scale, peak, release, src);

    const evBtn = window.CracktroDeck.evidence({
      kind: "yaml",
      title: "Each improver titles its pull requests",
      file: ".github/workflows/jsweep.md",
      lines: [
        "safe-outputs:",
        "  steer: false",
        "  create-pull-request:",
        '    title-prefix: "[jsweep] "',
        '    branch-prefix: "signed/"',
        "    labels: [unbloat, automation]",
        "    draft: true",
      ],
      first: 52,
      mark: [55],
      note: "jsweep prefixes every pull request it opens with [jsweep]; the slide counts merged Daily Improver PRs by these title prefixes. All time to 12 Nov 2026: jsweep (bloated JavaScript) 144, dead-code-remover (unreachable Go) 117, code-simplifier 89, tidy (formatting) 66, daily-file-diet (oversized files) 7, duplicate-code-detector 4.",
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/.github/workflows/jsweep.md?plain=1#L52-L58",
    });
    const evSlot = h("div", { class: `${P}-ev ${P}-rv`, "data-k": 1, "data-at": 300 }, evBtn);

    const root = frame(`u-process ${P}`, eyebrow("Daily Improvers"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Slop happens. ", h("span", { class: "u-em" }, "Embrace Daily Improvers.")),
      h("p", { class: `${P}-lede` }, "Agents find and fix the slop fast merging leaves; a human merges each fix."),
      svg, evSlot);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const FOCUS = [[], ["find", "fix"], ["merge"], ["repeat"], ["find", "fix", "merge", "repeat"]];
    const STEP_END = [4 * NODE_AT + 400, 900, MB_AT + MB_GAP + MB_DUR + 200, DAY_AT + DAY_UN.length * DAY_GAP + 400, REL_AT + 400];
    const clamp = u => Math.max(0, Math.min(1, u));
    const ease = u => 1 - Math.pow(1 - u, 3);
    // growth of a bar that starts at `at` ms into step k: 0 before step k, 1 after it
    const grow = (k, at, dur, el) => (step > k ? 1 : step < k ? 0 : ease(clamp((el - at) / dur)));
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
      nodeGroups.forEach(g => {
        const f = FOCUS[step].includes(g.dataset.n);
        g.classList.toggle("on", f);
        g.classList.toggle("dim", step > 0 && !f);
      });
      mbars.forEach(b => {
        const w = b.w * grow(2, b.at, MB_DUR, el);
        b.bar.setAttribute("width", w.toFixed(1));
        b.num.setAttribute("x", (MB_X + w + 10).toFixed(1));
      });
      [step1, step2, step3].forEach(g => g.classList.toggle(`${P}-quiet`, step === LAST));
      dayOn.forEach(([d, at]) => d.classList.toggle("on", step > 3 || (step === 3 && el >= at)));
      const lu = grow(4, 0, L_DUR, el);
      addBar.setAttribute("width", (ADDED * L_SC * lu).toFixed(1));
      delBar.setAttribute("width", (L_MAX * lu).toFixed(1));
    };
    // snap: paint without transitions so a fresh entry keeps no state from a previous visit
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
      "Illustrative cycle from the talk. Four cards appear clockwise with arrows between them: FIND, duplicate code, an agent (purple); FIX, refactor and test, an agent (purple); MERGE, a small delightful pull request, a human (green); REPEAT, daily (black), back to FIND.",
      `Measured on gh-aw: the FIND and FIX cards light up. Six Daily Improver workflows got ${TOTAL} cleanup pull requests merged, all time from 26 September 2025 to 12 November 2026, counted by title prefix. Then what they found: mostly bloated JavaScript and dead Go code; duplicate code, the card's example, in 4 of the ${TOTAL}.`,
      `The MERGE card lights up. Half the size of a typical gh-aw pull request: from 15 October to 13 November 2026 the median Daily Improver pull request changed ${MED_UN} lines (green bar, ${N_UN} pull requests) against ${MED_OTHER} lines for every other merged pull request (grey bar, ${fmt(N_OTHER)}), on one scale.`,
      `The REPEAT card lights up. A strip of the same 30 days fills one square per day with a Daily Improver pull request merged: ${DAYS_ON} of ${DAY_UN.length} days.`,
      `All four cards light up. Under the cycle, on one scale, the ${TOTAL} pull requests added ${fmt(ADDED)} lines (grey bar) and removed ${fmt(REMOVED)} lines (green bar); a bracket marks the difference, net minus ${fmt(NET)}. The right column fades back. Then the scale: ${NET_PCT}% of gh-aw's ${REPO_M} million non-generated lines, a trim, not a rewrite. Peak: Daily Improvers deleted 10,000 more lines than they wrote, one small PR a day. Then: Lines, not a quality score. Snapshot 14 November 2026.`,
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      id: "merge-fast-unslop-daily",
      group: "steady",
      notes:
        `What: The speaker's cycle, illustrative: agents FIND duplicate code and FIX it with a refactor and tests, a human MERGEs a small delightful pull request, REPEAT daily. Then its receipts, measured on gh-aw (snapshot 14 Nov 2026, merged PRs counted by Daily Improver title prefix): ${TOTAL} cleanup PRs merged all time (26 Sep 2025 – 12 Nov 2026; jsweep 144, dead-code-remover 117, code-simplifier 89, tidy 66, daily-file-diet 7, duplicate-code-detector 4), so mostly bloated JS and dead Go code, little duplication. Over 15 Oct – 13 Nov 2026 the median Daily Improver PR changed ${MED_UN} lines vs ${MED_OTHER} for other PRs (all-time Daily Improver mean 186, median 66), and one merged on ${DAYS_ON} of ${DAY_UN.length} days. All time they added ${fmt(ADDED)} lines and removed ${fmt(REMOVED)}: net −${fmt(NET)}, ${NET_PCT}% of gh-aw's ${fmt(REPO_LINES)} non-generated lines at c37e0fd.\nWhy: This is a subscription to goodness, measured: a slow, steady, manageable loop that pays down the slop fast merging lets through, in PRs half the usual size a human merges most days, instead of slowing every merge. It is a steady trim, not a rewrite; fewer lines is what we measured, not a quality score or a causal effect on defects.\nWhen: Right after #subscriptions-to-goodness, as the measured worked example that closes The Steady Factory; run the cycle once, light each card with its receipt in cycle order, land the −10,000 with its 0.4% scale, then hand off to Scale the Factory: if one steady workflow can maintain the factory, can a workflow build the next factory?`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
