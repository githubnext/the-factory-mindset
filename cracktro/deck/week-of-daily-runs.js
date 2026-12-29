window.CracktroDeck.slide({
  id: "week-of-daily-runs",
  scope: true,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const P = "s-wodr";
    const LAST = 3;
    // measured on gh-aw (snapshot 17 Nov 2026): daily workflows per compiled UTC hour (first cron of each lock file)
    const WD = [0, 0, 8, 13, 8, 17, 4, 7, 9, 7, 7, 11, 6, 5, 11, 6, 0, 3, 5, 3, 6, 1, 3, 4];
    const WE = [0, 0, 7, 11, 8, 15, 4, 5, 7, 6, 4, 7, 4, 2, 4, 4, 0, 3, 5, 3, 6, 1, 1, 4];
    const sum = a => a.reduce((x, y) => x + y, 0);
    const W = sum(WD), WKND = sum(WE), WKD = W - WKND, MAX = Math.max(...WD);
    const PEAK_H = WD.indexOf(MAX);
    const PCT = Math.floor((1000 * MAX) / W) / 10; // 11.8
    const pad = n => String(n).padStart(2, "0");
    // one block per workflow on a shared scale: the hypothetical tower and the measured skyline use the same pitch
    const X0 = 190, CW = 62, BW = 50, BASE = 890, PITCH = 3.6, BH = 2.6;
    const colX = i => X0 + CW * i + (CW - BW) / 2;
    const TOWER_TOP = BASE - W * PITCH;
    // tower order, bottom to top: early hours at the bottom, so the top of the tower flies farthest first
    const blocks = [];
    WD.forEach((v, hr) => { for (let j = 0; j < v; j++) blocks.push({ hr }); });
    blocks.forEach((b, i) => { b.ty = BASE - (i + 1) * PITCH; });
    // departure order: top of the tower leaves first; each landing column fills bottom up in departure order
    const fill = WD.map(() => 0);
    const DROP_GAP = 7, DROP = 520, FLY_GAP = 10, FLY = 760;
    for (let i = W - 1, k = 0; i >= 0; i--, k++) {
      const b = blocks[i];
      b.k = k;
      b.ly = BASE - (++fill[b.hr]) * PITCH;
    }
    const DROP_END = 150 + (W - 1) * DROP_GAP + DROP;
    const FLY_END = 150 + (W - 1) * FLY_GAP + FLY;
    const STEP_END = [DROP_END + 100, FLY_END + 900, 1100, 700];

    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1700px; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 30px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P}-svg .${P}-ax { font: 400 18px/1 var(--mono); fill: var(--u-ink-3); font-variant-numeric: tabular-nums; }
      .${P}-svg .${P}-n { font: 400 20px/1 var(--mono); fill: var(--u-purple-ink); font-variant-numeric: tabular-nums; }
      .${P}-svg .${P}-k { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P}-svg .${P}-kp, .${P}-svg .${P}-tag.${P}-kp { fill: var(--u-purple-ink); }
      .${P}-svg .${P}-tag { font: 600 18px/1 var(--mono); letter-spacing: .14em; fill: var(--u-ink-2); }
      .${P}-svg .${P}-tower { font: 400 30px/1.2 var(--sans); fill: var(--u-ink-2); }
      .${P}-svg .${P}-tower tspan.${P}-code { font-family: var(--mono); font-size: 26px; fill: var(--u-ink); }
      .${P}-svg .${P}-big { font: 400 180px/1 var(--display); letter-spacing: -0.04em; fill: var(--u-ink-3);
        font-variant-numeric: tabular-nums; transition: fill .4s; }
      .${P}-svg .${P}-big.m { fill: var(--u-purple); }
      .${P}-svg .${P}-sub { font: 400 28px/1.2 var(--sans); fill: var(--u-ink-2); }
      .${P}-svg .${P}-peak { font: 400 46px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P}-svg .${P}-pe { fill: var(--u-purple); }
      .${P}-svg .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P}-svg .${P}-n, .${P}-svg .${P}-k { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; }
      .${P}-axis { stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-b { fill: var(--u-ink-3); transform-box: view-box;
        transition: transform var(--d, .5s) cubic-bezier(.3,.7,.3,1) var(--w, 0s), opacity .3s var(--w, 0s), fill .3s var(--w, 0s); }
      .${P}-b.m { fill: var(--u-purple); }
      .${P}-ghost { fill: none; stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 8 6; }
      .${P}-never { fill: none; stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 8 6; }
      .${P}-hot { fill: none; stroke: var(--u-purple); stroke-width: 3; }
      .${P}-max { fill: none; stroke: var(--u-ink); stroke-width: 3; }
      .${P}-rv { opacity: 0; transition: opacity .45s var(--w, 0s); }
      .${P}-rv.on { opacity: 1; }
      .${P}-svg.${P}-inst *, .${P}-svg.${P}-inst { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}-svg, .${P}-svg * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rv = (show, delay, ...kids) => s("g", { class: `${P}-rv`, "data-show": show.join(","), style: `--w:${delay}ms` }, ...kids);

    const axis = s("g", {},
      s("line", { x1: X0 - 6, x2: X0 + 24 * CW + 6, y1: BASE + 1, y2: BASE + 1, class: `${P}-axis` }),
      Array.from({ length: 24 }, (_, i) => tx(X0 + CW * (i + 0.5), BASE + 30, `${P}-ax`, pad(i), "middle")),
      tx(X0 + 24 * CW + 18, BASE + 30, `${P}-ax`, "UTC"));
    const rects = blocks.map(b => {
      const r = s("rect", { x: 0, y: 0, width: BW, height: BH, rx: 1, class: `${P}-b`, "data-cr-chart-mark": "" });
      b.el = r;
      return r;
    });
    // hypothetical tower: label and, once the blocks scatter, a dashed ghost of where it would stand
    const ghost = rv([1, 2, 3], 0, s("rect", { x: colX(0) - 3, y: TOWER_TOP - 3, width: BW + 6, height: BASE - TOWER_TOP + 3, rx: 4, class: `${P}-ghost` }));
    const towerLbl = rv([0, 1, 2, 3], 0,
      tx(colX(0) + BW + 26, TOWER_TOP + 18, `${P}-tag`, "ILLUSTRATIVE · HYPOTHETICAL"),
      s("text", { x: colX(0) + BW + 26, y: TOWER_TOP + 58, class: `${P}-tower` },
        "If all ", String(W), " shared one fixed ", s("tspan", { class: `${P}-code` }, "0 0 * * *"), ":"),
      tx(colX(0) + BW + 26, TOWER_TOP + 96, `${P}-tower`, "one midnight tower."));
    // measured count over each column
    const counts = rv([1, 2, 3], FLY_END - 200, WD.map((v, i) => i < 2 ? null : tx(X0 + CW * (i + 0.5), BASE - v * PITCH - 16, `${P}-n`, String(v), "middle")));
    const measured = rv([1, 2, 3], FLY_END - 200,
      tx(X0 + 2 * CW + 12, BASE - 176, `${P}-tag ${P}-kp`, "MEASURED · MON–FRI · 1 BLOCK = 1 WORKFLOW"));
    // the scheduler's bands
    const bands = rv([2, 3], 0,
      s("path", { d: `M${X0 + 3} ${BASE - 110}v-16h${2 * CW - 6}v16`, class: `${P}-never` }),
      tx(X0 + CW + 4, BASE - 138, `${P}-k`, "Never"),
      s("path", { d: `M${X0 + 2 * CW + 3} ${BASE - 110}v-16h${4 * CW - 6}v16`, class: `${P}-hot` }),
      tx(X0 + 4 * CW, BASE - 138, `${P}-k ${P}-kp`, "Preferred ×3", "middle"));
    const busiest = rv([2, 3], 450,
      s("rect", { x: X0 + PEAK_H * CW + 3, y: BASE - MAX * PITCH - 6, width: CW - 6, height: MAX * PITCH + 12, rx: 6, class: `${P}-max` }));
    // readout: the tallest stack on the stage
    const RX = 1000;
    const big = tx(RX, 580, `${P}-big`, String(W));
    const sub = tx(RX, 672, `${P}-sub`, "");
    const readout = s("g", {}, tx(RX, 362, `${P}-k`, "Busiest hour"), big, sub);
    const peak = rv([3], 0,
      s("text", { x: RX, y: 742, class: `${P}-peak` },
        "The busiest hour holds ", s("tspan", { class: `${P}-pe` }, `under ${Math.ceil(PCT)}%`)),
      tx(RX, 796, `${P}-peak`, "of the fleet. Midnight holds none."));
    const src = s("g", {},
      tx(64, 958, `${P}-src`, `Measured · gh-aw .github/workflows · ${W} daily workflows · first compiled cron, UTC · snapshot 17 Nov 2026`),
      tx(64, 982, `${P}-src`, `1 block = 1 workflow · Mon–Fri shown; weekends run ${WKND} a day (${WKD} weekday-only) · midnight tower hypothetical`));

    const chart = s("g", { "data-cr-chart": "" }, axis, bands, ghost, rects, counts, busiest);
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      chart, towerLbl, measured, readout, peak, src);

    const evBtn = window.CracktroDeck.evidence({
      kind: "markdown",
      title: "Fuzzy schedules scatter run times",
      file: "docs/src/content/docs/reference/schedule-syntax.md",
      lines: [
        "Schedule expressions convert to cron format. There are two types:",
        "",
        "- **Fuzzy schedules** (recommended) scatter execution times across workflows to prevent load spikes. Each workflow's time is derived from the repository (`owner/repo`) and the workflow file path, and does not change across recompiles. The same file in a different repository or fork can get a different time. Use `--schedule-seed` to override the repository used for scattering.",
        "- **Fixed schedules** run at specific times. Many workflows that share a fixed time create server load.",
      ],
      first: 12,
      mark: [14, 15],
      note: "A workflow that says `schedule: daily` compiles to a scattered cron, for example `11 5 * * *` in daily-cracktro-maintainer.lock.yml; the slide counts the hour of each daily workflow's first compiled cron. The midnight tower is a hypothetical fixed schedule, not a measurement.",
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/schedule-syntax.md?plain=1#L12-L15",
    });
    const evSlot = h("div", { class: `${P}-ev` }, evBtn);

    const root = frame(`u-evidence ${P}`, eyebrow("Evidence · daily schedules"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Fuzzy schedules flatten a would-be", h("br"),
        h("span", { class: "u-em" }, `${W}-run midnight spike to at most ${MAX} an hour.`)),
      h("p", { class: `${P}-lede` }, `One block per gh-aw daily workflow, stacked on the UTC hour it is scheduled.`),
      svg, evSlot);
    const rvEls = [...svg.querySelectorAll(`.${P}-rv`)];

    const place = (b, x, y, dur, wait, op, m) => {
      const st = b.el.style;
      st.setProperty("--d", `${dur}ms`);
      st.setProperty("--w", `${wait}ms`);
      st.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      st.opacity = op;
      b.el.classList.toggle("m", m);
    };
    let step = 0, t0 = 0, now = 0, settled = true;
    const tallest = () => {
      if (step === 0) return settled ? W : blocks.filter((b, i) => now - t0 >= 150 + i * DROP_GAP + DROP / 2).length;
      if (step > 1 || settled) return MAX;
      const el = now - t0;
      const left = blocks.filter(b => el < 150 + b.k * FLY_GAP).length;
      return Math.max(left, MAX);
    };
    const draw = () => {
      const v = tallest();
      big.textContent = String(v);
      big.classList.toggle("m", step > 0 && v === MAX);
      sub.textContent = step === 0 ? "hypothetical: all at 00 UTC" : v > MAX ? "hypothetical tower emptying…" : `measured: ${pad(PEAK_H)} UTC, weekdays`;
    };
    const show = (k, instant) => {
      step = k;
      t0 = now = window.CracktroDeck.now();
      settled = instant;
      svg.classList.toggle(`${P}-inst`, instant);
      if (k === 0 && !instant) {
        // start above the stage, then drop into the tower
        svg.classList.add(`${P}-inst`);
        blocks.forEach(b => place(b, colX(0), b.ty - 36, 0, 0, 0, false));
        void svg.getBoundingClientRect();
        svg.classList.remove(`${P}-inst`);
      }
      blocks.forEach((b, i) => {
        if (k === 0) place(b, colX(0), b.ty, DROP, instant ? 0 : 150 + i * DROP_GAP, 1, false);
        else place(b, colX(b.hr), b.ly, FLY, instant || k > 1 ? 0 : 150 + b.k * FLY_GAP, 1, true);
      });
      rvEls.forEach(g => g.classList.toggle("on", g.dataset.show.split(",").includes(String(k))));
      draw();
      if (instant) { void svg.getBoundingClientRect(); svg.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      `Illustrative, hypothetical: if all ${W} of gh-aw's daily workflows shared one fixed midnight cron, 0 0 * * *, their blocks would drop into a single tower of ${W} runs at 00 UTC. One block is one workflow.`,
      `Measured on gh-aw, snapshot 17 November 2026: the blocks fly from the tower to the UTC hour in each workflow's compiled fuzzy cron, on weekdays. The tallest stack falls from ${W} to ${MAX}; a dashed outline keeps the hypothetical tower's height. Counts label each hour.`,
      `The scheduler's bands for plain daily: a dashed outline marks 00 and 01 UTC, never chosen and empty. A purple band marks 02 to 05 UTC, weighted three times. The busiest column is outlined: ${MAX} workflows at ${pad(PEAK_H)} UTC.`,
      `Peak: the busiest hour holds under ${Math.ceil(PCT)} percent of the fleet, ${MAX} of ${W}; midnight holds none. Weekends run ${WKND} a day because ${WKD} workflows are weekday-only.`,
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion()),
      describe: k => SAY[k],
    });
    return {
      id: "week-of-daily-runs",
      group: "evidence",
      notes:
        `What: Illustrative first: if all ${W} daily workflows shared a fixed 0 0 * * * cron, one midnight tower of ${W}. Then measured on gh-aw (snapshot 17 Nov 2026): the same ${W} blocks land on the UTC hour of each one's compiled fuzzy cron; tallest stack ${MAX} at ${pad(PEAK_H)} UTC on weekdays (${PCT}% of the fleet), none at 00–01. Bands, for plain daily: 00–01 never chosen, 02–05 weighted ×3. Some workflows say daily around an hour; the compiler scatters those near the hour the author chose. Weekends ${WKND} a day (${WKD} weekday-only).\nWhy: A factory runs unattended at fleet scale without stampeding shared runners and rate limits: writing "daily" lets the compiler scatter each workflow, around an hour if the author asks for one, so no hour carries the fleet.\nWhen: After how PRs land answers "does it ship"; this answers "does it keep running without a stampede". Say the tower is hypothetical, scatter it, show the bands, land the Peak, then hand to how workflows evolve.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
