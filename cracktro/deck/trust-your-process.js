window.CracktroDeck.slide({
  id: "trust-your-process",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-typ";
    const LAST = 3;
    const DEEP_MS = 3600;
    // one hour of attention as 120 thirty-second squares, across the full width (24 x 5)
    const N = 120, COLS = 24, ROWS = 5, GX = 64, GY = 384, PX = 1792 / COLS, PY = 75, GAP = 8;
    const GW = COLS * PX, GH = ROWS * PY, BASE = 878;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
      .${P}-h > span { display: block; white-space: nowrap; }
      .${P} .${P}-h .u-em { color: var(--u-green); }
      .${P}-tag { position: absolute; right: var(--u-mx); top: calc(var(--u-my) - 10px); background: var(--u-canvas); --u-c: var(--u-ink-2); color: var(--u-ink-2); }
      .${P}-tag::before { content: ""; width: 12px; height: 12px; border: 2px dashed var(--u-ink-2); border-radius: 3px; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-t { font-size: 29px; }
      .${P} .${P}-sum { font-size: 40px; }
      .${P} .${P}-look { font-size: 32px; fill: var(--u-ink-2); }
      .${P}-ick { fill: var(--u-ink); } .${P}-icp { fill: var(--u-purple-ink); } .${P}-icw { fill: var(--u-canvas); }
      .${P}-ok { fill: none; stroke: var(--u-green); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-slot { fill: none; stroke: var(--u-muted); stroke-width: 2; }
      /* step 0: the hour fills up and sets into one slab */
      .${P}-cb { fill: var(--u-blue); }
      .${P}-mk { opacity: 0; transform-box: fill-box; transform-origin: center; }
      .${P}-mk.on { opacity: 1; animation: ${P}-pop .35s cubic-bezier(.2,.9,.2,1) both; }
      .${P}-block { visibility: hidden; }
      .${P}-block.on { visibility: visible; }
      .${P}-block.on .${P}-fuse { transform-box: fill-box; transform-origin: center; animation: ${P}-grow .5s cubic-bezier(.2,.9,.2,1) both; }
      .${P} .${P}-big { font: 400 88px/1 var(--display); letter-spacing: -0.03em; fill: var(--u-canvas); }
      .${P}-back { fill: var(--u-blue); }
      /* step 1: every check that ticks cracks the slab below it */
      .${P}-crack { fill: none; stroke: var(--u-canvas); stroke-width: 7; stroke-linejoin: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset .45s ease-out; }
      .${P}-crack.on { stroke-dashoffset: 0; }
      /* step 2: the slab breaks into tiles that settle, in place, as separate pull requests */
      .${P}-tile { visibility: hidden; transform-box: fill-box; transform-origin: center; }
      .${P}-tile rect { fill: var(--u-green); }
      .${P}-broken .${P}-tile { visibility: visible; animation: ${P}-shatter .95s cubic-bezier(.3,.1,.2,1) var(--d) both; }
      .${P}-broken .${P}-tile rect { animation: ${P}-tint .95s linear var(--d) both; }
      .${P}-broken .${P}-tile g { animation: ${P}-show .95s linear var(--d) both; }
      @keyframes ${P}-shatter {
        from { transform: scale(${(PX / (PX - GAP)).toFixed(3)}, ${(PY / (PY - GAP)).toFixed(3)}); }
        45% { transform: translate(var(--dx), var(--dy)) rotate(var(--r)) scale(.92); }
        to { transform: none; }
      }
      @keyframes ${P}-tint { 0%, 45% { fill: var(--u-blue); } 75%, 100% { fill: var(--u-green); } }
      @keyframes ${P}-show { 0%, 60% { opacity: 0; } 100% { opacity: 1; } }
      .${P} .${P}-num { font: 400 128px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
      .${P} .${P}-nb { fill: var(--u-blue); } .${P} .${P}-ng { fill: var(--u-green); }
      .${P} .${P}-nl { font: 400 44px/1 var(--sans); letter-spacing: 0; fill: var(--u-ink); }
      .${P} .${P}-q { font: 400 52px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-q .${P}-qe { fill: var(--u-green); }
      /* progressive reveal: a group shows from step data-k (after data-at ms), and leaves at step data-off */
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst, .${P}-inst * { transition: none !important; animation: none !important; }
      @keyframes ${P}-grow { from { transform: scale(.4); } to { transform: none; } }
      @keyframes ${P}-pop { from { opacity: 0; transform: scale(.2); } to { opacity: 1; transform: none; } }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const aw = window.CracktroDeck.aw;
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const rv = (k, at, off, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at, "data-off": off }, ...kids);
    const cell = i => [GX + (i % COLS) * PX, GY + Math.floor(i / COLS) * PY];
    const cells = f => Array.from({ length: N }, (_, i) => f(...cell(i), i));
    // repeatable scatter: the same tile always flies the same way
    const noise = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };

    // ----- the checks: one thin row above the slab; each tick opens a crack under it -----
    const CHECKS = [
      ["check", `${P}-ick`, "CI build", 64, 101],
      ["tasklist", `${P}-ick`, "Tests", 375, 70],
      ["copilot", `${P}-icp`, "Agent code review", 655, 244],
      ["shieldCheck", `${P}-icp`, "Agent security review", 1109, 284],
      ["lock", `${P}-ick`, "Safe outputs", 1603, 170],
    ];
    const CHECK_AT = 200, CHECK_GAP = 420, TICK = 200, CRACK_AT = i => CHECK_AT + i * CHECK_GAP + TICK;
    const checks = CHECKS.map(([ic, cls, name, x, w], i) => rv(1, CHECK_AT + i * CHECK_GAP, 9,
      icon(ic, x + 15, 337, 30, cls),
      tx(x + 42, 347, `${P}-t`, name),
      rv(1, CRACK_AT(i), 9, s("path", { class: `${P}-ok`, d: `M${x + 58 + w} 337 l9 9 l17 -20` }))));
    const cracks = CHECKS.map(([, , , x], i) => {
      const c = GX + PX * Math.round((x + 110 - GX) / PX), ys = [0, .16, .34, .52, .7, .86, 1];
      return s("path", { class: `${P}-crack`, pathLength: 1, "data-at": CRACK_AT(i),
        d: "M" + ys.map((v, j) => `${(c + (j % 2 ? 1 : -1) * (10 + 9 * Math.abs(noise(i, j)))).toFixed(1)} ${(GY + GH * v).toFixed(1)}`).join(" L") });
    });

    // ----- one hour: 120 squares set into one slab, then break into 120 pull requests in place -----
    const fill = cells((x, y) => rect(x, y, PX + .5, PY + .5, `${P}-cb ${P}-mk`, 0));
    fill.forEach(m => m.setAttribute("data-cr-chart-mark", ""));
    const block = s("g", { class: `${P}-block` },
      rect(GX, GY, GW, GH, `${P}-cb`, 10),
      cracks,
      s("g", { class: `${P}-fuse` },
        rect(GX + GW / 2 - 335, GY + GH / 2 - 76, 670, 152, `${P}-back`, 0),
        icon("pr", GX + GW / 2 - 262, GY + GH / 2, 96, `${P}-icw`),
        tx(GX + GW / 2 - 186, GY + GH / 2 + 31, `${P}-big`, "1 pull request")));
    const tiles = cells((x, y, i) => {
      const d = 60 + (i % COLS) * 62 + Math.abs(noise(i, 1)) * 160;
      const g = s("g", { class: `${P}-tile`, "data-cr-chart-mark": "",
        style: `--dx:${(noise(i, 2) * 34).toFixed(1)}px;--dy:${(noise(i, 3) * 26).toFixed(1)}px;--r:${(noise(i, 4) * 32).toFixed(1)}deg;--d:${d.toFixed(0)}ms` },
        rect(x + GAP / 2, y + GAP / 2, PX - GAP, PY - GAP, "", 6),
        icon("pr", x + PX / 2, y + PY / 2, 36, `${P}-icw`));
      return { g, done: d + 700 };
    });
    const DONE = tiles.map(t => t.done).sort((a, b) => a - b), BREAK_MS = DONE[N - 1] + 300;
    const chart = s("g", { "data-cr-chart": "" },
      cells((x, y) => rect(x + GAP / 2, y + GAP / 2, PX - GAP, PY - GAP, `${P}-slot`, 6)),
      fill, block, tiles.map(t => t.g));

    // ----- the readout under the slab: what the hour bought -----
    const num = s("tspan", { class: `${P}-nb` }, "0"), unit = s("tspan", { dx: 22, class: `${P}-nl` }, "PR");
    const clock = tx(GX + GW, BASE - 48, `${P}-sum`, "", "end");
    const look = tx(GX + GW, BASE, `${P}-look`, "", "end");
    const close = rv(3, 0, 9, s("text", { x: 210, y: 972, class: `${P}-q` }, "Improve your process. ", s("tspan", { class: `${P}-qe` }, "Accelerate your factory.")));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      checks, chart, s("text", { x: 210, y: BASE, class: `${P}-num` }, num, unit), clock, look, close);

    const root = frame(`u-process ${P}`, eyebrow("Review and trust"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "If trusted checks cut review to 30 seconds,"), " ", h("span", { class: "u-em" }, "one hour covers 120 small PRs.")),
      h("span", { class: `u-pill ${P}-tag` }, "Illustrative arithmetic · not measured"),
      svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const STEP_END = [DEEP_MS + 900, CRACK_AT(CHECKS.length - 1) + 500, BREAK_MS, 400];
    const clamp = u => Math.max(0, Math.min(1, u));
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      const since = k => (step > k ? Infinity : step < k ? -1 : el);
      rvEls.forEach(g => g.classList.toggle("on", since(+g.dataset.k) >= +g.dataset.at && step < +g.dataset.off));
      const lu = clamp(since(0) / DEEP_MS), ln = Math.floor(lu * N + 1e-9);
      const set = since(0) >= DEEP_MS + 300, broken = step >= 2;
      fill.forEach((m, i) => { m.classList.toggle("on", i < ln); m.style.visibility = broken ? "hidden" : ""; });
      block.classList.toggle("on", set && !broken);
      cracks.forEach(c => c.classList.toggle("on", since(1) >= +c.dataset.at));
      slideEl.classList.toggle(`${P}-broken`, broken);
      const n = broken ? Math.max(1, DONE.filter(d => since(2) >= d).length) : set ? 1 : 0;
      num.textContent = String(n);
      num.setAttribute("class", broken ? `${P}-ng` : `${P}-nb`);
      unit.textContent = broken ? "small PRs" : "PR";
      clock.textContent = broken ? "60 min ÷ 30 s = 120" : `${Math.round(60 * lu)} min on one PR`;
      look.textContent = broken ? "You still look, and go deep when evidence is thin" : "You read every line";
    };
    // snap: paint without transitions so a fresh entry keeps no state from a previous visit
    const show = (k, still, snap) => {
      step = k;
      t0 = now = window.CracktroDeck.now();
      settled = !!still;
      slideEl.classList.toggle(`${P}-inst`, settled || !!snap);
      draw();
      if (snap && !settled) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      "Illustrative arithmetic. One thin row of checks ticks green above the blue slab: CI build, tests, an agent code review and an agent security review in purple, and safe outputs. Each tick opens a crack in the slab below it.",
      "The slab shatters in place: the same hour becomes 120 green tiles across the full width, one small pull request each, and the count runs from 1 to 120. 60 minutes divided by 30 seconds is 120. You still look at each one, and go deep when evidence is thin.",
      "The close, on its own line under the tiles: Improve your process. Accelerate your factory.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k - 1],
    });
    return {
      id: "trust-your-process",
      group: "review",
      notes:
        "What: Illustrative arithmetic, labelled on stage, not a measurement. One hour of your attention is 120 thirty-second squares. Deep review: you read every line of one pull request and the whole hour sets into one slab. If trusted checks (CI, tests, an agent code reviewer, an agent security reviewer) have already done the deep work, safe outputs have limited what the agent could write, and a thirty-second look at intent, summary and evidence is then enough, the same hour covers 120 small PRs (60 min / 30 s). That thirty seconds is enough is the assumption, not a finding; it ignores context switches.\nWhy: If every PR needs deep human review, you don't trust your process, and more reviewers don't scale. The skim is earned by the checks, not by carelessness: the human still looks, and goes deep when the evidence is thin.\nWhen: After Aspire QA's replay; let the blue hour set into one slab, press for the checks and watch it crack, press again to shatter it, then close: improve your process, accelerate your factory. Ask which check would let you skim your next PR, then hand off to the factory mindset.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
