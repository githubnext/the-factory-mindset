window.CracktroDeck.slide({
  id: "week-of-daily-runs",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-wodr";
    const LAST = 4;
    // measured on gh-aw (snapshot 17 Nov 2026): daily workflows per compiled UTC hour (first cron of each lock file)
    const WD = [0, 0, 8, 13, 8, 17, 4, 7, 9, 7, 7, 11, 6, 5, 11, 6, 0, 3, 5, 3, 6, 1, 3, 4];
    const WE = [0, 0, 7, 11, 8, 15, 4, 5, 7, 6, 4, 7, 4, 2, 4, 4, 0, 3, 5, 3, 6, 1, 1, 4];
    const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
    const ROWS = DAYS.map((_, d) => (d < 5 ? WD : WE));
    const sum = a => a.reduce((x, y) => x + y, 0);
    const W = sum(WD), WKND = sum(WE), WKD = W - WKND, MAX = Math.max(...WD, ...WE);
    const PCT = Math.floor((1000 * MAX) / W) / 10; // 11.8
    const X0 = 150, CW = 58, Y0 = 430, RH = 46, GX1 = X0 + 24 * CW, GY1 = Y0 + 7 * RH;
    const TX = 1590, TW = 140;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; width: 1600px; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 300px; margin: 0; font-size: 32px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-ev { position: absolute; right: var(--u-mx); top: 296px; z-index: 5; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-day { font: 400 20px/1 var(--mono); letter-spacing: .08em; fill: var(--u-ink-2); }
      .${P} .${P}-ax { font: 400 18px/1 var(--mono); letter-spacing: .02em; fill: var(--u-ink-3); font-variant-numeric: tabular-nums; }
      .${P} .${P}-k { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-kp { fill: var(--u-purple-ink); }
      .${P} .${P}-v { font: 400 18px/1 var(--mono); font-variant-numeric: tabular-nums; }
      .${P} .${P}-vd { fill: var(--u-ink); }
      .${P} .${P}-vl { fill: #ffffff; }
      .${P} .${P}-tot { font: 400 24px/1 var(--display); font-variant-numeric: tabular-nums; fill: var(--u-ink); }
      .${P} .${P}-ann { font: 400 28px/1 var(--sans); fill: var(--u-ink-2); }
      .${P} .${P}-ae { fill: var(--u-purple-ink); }
      .${P} .${P}-peak { font: 400 46px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-pe { fill: var(--u-purple); }
      .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P}-c { fill: var(--u-purple); }
      .${P}-z { fill: none; stroke: var(--u-rule); stroke-width: 1.5; }
      .${P}-bar { fill: var(--u-purple); }
      .${P}-bar-we { fill: var(--u-purple-lt); }
      .${P}-ph { stroke: var(--u-ink); stroke-width: 3; }
      .${P}-never { fill: none; stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 8 6; }
      .${P}-hot { fill: none; stroke: var(--u-purple); stroke-width: 4; }
      .${P}-max { fill: none; stroke: var(--u-ink); stroke-width: 3; }
      .${P}-wk { fill: none; stroke: var(--u-ink-2); stroke-width: 2; stroke-dasharray: 8 6; }
      /* progressive reveal: a group shows from step data-k, after data-at ms */
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);
    const pad = n => String(n).padStart(2, "0");
    // a cell's purple strength, and the label colour (black or white) with the higher contrast on that blend
    const alpha = v => 0.14 + (0.86 * v) / MAX;
    const lum = rgb => {
      const c = rgb.map(u => (u /= 255) <= 0.03928 ? u / 12.92 : Math.pow((u + 0.055) / 1.055, 2.4));
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const darkText = v => {
      const a = alpha(v), L = lum([0x58, 0x3a, 0xf7].map((p, i) => p * a + [0xf1, 0xf5, 0xf2][i] * (1 - a)));
      return (L + 0.05) / 0.05 >= 1.05 / (L + 0.05);
    };

    const hourLbl = Array.from({ length: 24 }, (_, i) => tx(X0 + CW * (i + 0.5), GY1 + 30, `${P}-ax`, pad(i), "middle"));
    const dayLbl = DAYS.map((d, i) => tx(64, Y0 + RH * (i + 0.5) + 7, `${P}-day`, d));
    // cells: hidden until the playhead passes their hour
    const cells = ROWS.map((row, d) => row.map((v, i) => {
      const x = X0 + CW * i + 2, y = Y0 + RH * d + 2, w = CW - 4, hh = RH - 4;
      const g = v
        ? s("g", {}, s("rect", { x, y, width: w, height: hh, rx: 4, class: `${P}-c`, "fill-opacity": alpha(v).toFixed(3) }),
          tx(x + w / 2, y + hh / 2 + 6, `${P}-v ${darkText(v) ? `${P}-vd` : `${P}-vl`}`, String(v), "middle"))
        : s("rect", { x, y, width: w, height: hh, rx: 4, class: `${P}-z` });
      return { g, h: i };
    }));
    // runs a day: a bar and a number per weekday, counting up as the playhead sweeps
    const totals = ROWS.map((row, d) => {
      const y = Y0 + RH * d;
      const bar = s("rect", { x: TX, y: y + 12, width: 0, height: RH - 24, class: d < 5 ? `${P}-bar` : `${P}-bar-we` });
      const num = tx(TX + TW + 14, y + RH / 2 + 9, `${P}-tot`, "0");
      return { g: s("g", {}, bar, num), bar, num, row, cum: row.reduce((a, v) => (a.push((a.at(-1) || 0) + v), a), []) };
    });
    const ph = s("g", {}, s("line", { x1: 0, x2: 0, y1: Y0 - 10, y2: GY1 + 6, class: `${P}-ph` }));

    // step 1: the scheduler's bands, the busiest cell
    const bands = rv(1, 0,
      s("rect", { x: X0, y: Y0 - 4, width: 2 * CW, height: 7 * RH + 8, rx: 6, class: `${P}-never` }),
      tx(X0, Y0 - 16, `${P}-k`, "Never"),
      s("rect", { x: X0 + 2 * CW, y: Y0 - 4, width: 4 * CW, height: 7 * RH + 8, rx: 6, class: `${P}-hot` }),
      tx(X0 + 2 * CW + 4, Y0 - 16, `${P}-k ${P}-kp`, "Preferred ×3"));
    const busiest = rv(1, 500,
      s("rect", { x: X0 + 5 * CW + 1, y: Y0 + 1, width: CW - 2, height: 5 * RH - 2, rx: 5, class: `${P}-max` }),
      tx(X0 + 6 * CW + 10, Y0 - 16, `${P}-k`, `Busiest: ${MAX} at 05 UTC`));
    // step 2: the weekend rows
    const weekend = rv(2, 0,
      s("rect", { x: 56, y: Y0 + 5 * RH - 4, width: TX + TW + 76 - 56, height: 2 * RH + 8, rx: 8, class: `${P}-wk` }),
      s("text", { x: 64, y: 824, class: `${P}-ann` },
        "Weekends run lighter: ", s("tspan", { class: `${P}-ae` }, `${WKND} runs a day, not ${W}`),
        ` · ${WKD} workflows run on weekdays only.`));
    const peak = rv(3, 0,
      s("text", { x: 64, y: 882, class: `${P}-peak` },
        "The busiest hour holds ", s("tspan", { class: `${P}-pe` }, `under ${Math.ceil(PCT)}%`), " of the fleet. Midnight holds none."));
    const src = s("g", {},
      tx(64, 926, `${P}-src`, `Measured · gh-aw .github/workflows · ${W} workflows with a daily schedule · snapshot 17 Nov 2026`),
      tx(64, 950, `${P}-src`, "Hour = first compiled cron in each lock file, UTC · weekday-only schedules count Mon–Fri"));
    const keys = s("g", {},
      tx(64, GY1 + 30, `${P}-ax`, "UTC"),
      tx(TX, Y0 - 16, `${P}-k`, "Runs a day"));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      dayLbl, hourLbl, keys, cells.flat().map(c => c.g), totals.map(t => t.g), bands, busiest, weekend, ph, peak, src);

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
      mark: [14],
      note: "A workflow that says `schedule: daily` compiles to a scattered cron, for example `11 5 * * *` in daily-cracktro-maintainer.lock.yml; the slide counts the hour of each daily workflow's first compiled cron.",
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/schedule-syntax.md?plain=1#L12-L15",
    });
    const evSlot = h("div", { class: `${P}-ev` }, evBtn);

    const root = frame(`u-evidence ${P}`, eyebrow("Evidence · a week of daily runs"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "No midnight, no stampede:", h("br"),
        h("span", { class: "u-em" }, `${W} daily workflows, at most ${MAX} an hour.`)),
      h("p", { class: `${P}-lede` }, `gh-aw's ${W} daily workflows, by weekday and the UTC hour each one fires.`),
      svg, evSlot);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];
    const cellList = cells.flat();

    const SWEEP_AT = 200, SWEEP = 2400;
    const STEP_END = [SWEEP_AT + SWEEP + 400, 1000, 500, 500];
    const clamp = u => Math.max(0, Math.min(1, u));
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
      // hours swept so far (0–24) on step 0; everything painted after it
      const u = step > 0 ? 1 : clamp((el - SWEEP_AT) / SWEEP), hrs = u * 24;
      cellList.forEach(c => c.g.setAttribute("opacity", hrs > c.h ? "1" : "0"));
      totals.forEach(t => {
        const v = hrs <= 0 ? 0 : t.cum[Math.min(24, Math.ceil(hrs)) - 1];
        t.bar.setAttribute("width", ((TW * v) / W).toFixed(1));
        t.num.textContent = String(v);
      });
      const sweeping = u > 0 && u < 1;
      ph.setAttribute("opacity", sweeping ? "1" : "0");
      ph.setAttribute("transform", `translate(${(X0 + u * 24 * CW).toFixed(1)} 0)`);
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
      `Measured on gh-aw, snapshot 17 November 2026: ${W} workflows with a daily schedule. A grid of seven weekdays by 24 UTC hours fills as a playhead sweeps the day; each cell counts the workflows that fire in that hour, deeper purple for more. Runs a day count up on the right: ${W} on weekdays, ${WKND} on weekends.`,
      `The scheduler's bands: a dashed outline marks 00 and 01 UTC, never chosen and empty. A purple outline marks 02 to 05 UTC, weighted three times, the busiest stretch. The busiest cell is outlined: ${MAX} workflows at 05 UTC on weekdays.`,
      `Saturday and Sunday are outlined: weekends run lighter, ${WKND} runs a day instead of ${W}, because ${WKD} workflows run on weekdays only.`,
      `Peak: the busiest hour holds under ${Math.ceil(PCT)} percent of the fleet, ${MAX} of ${W}; midnight holds none. Fuzzy schedules spread the fleet instead of stacking it.`,
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      id: "week-of-daily-runs",
      group: "evidence",
      notes:
        `What: Measured on gh-aw (snapshot 17 Nov 2026): ${W} workflows with a daily schedule, placed by the hour of their first compiled cron (UTC). Weekdays ${W} runs a day, weekends ${WKND} (${WKD} are weekday-only); 00–01 UTC empty; busiest cell ${MAX} at 05 UTC on weekdays (${PCT}% of the fleet). Bands from the fuzzy scheduler: 00–01 never chosen, 02–05 weighted ×3, 06–23 weight 1.\nWhy: A factory runs on a schedule at fleet scale without stampeding shared infrastructure: fuzzy schedules scatter each workflow's time, so no hour carries the fleet.\nWhen: After how PRs land answers "does it ship"; this answers "does it keep running all week". Sweep the grid, show the bands, the weekends, land the Peak, then hand to how workflows evolve.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
