window.CracktroDeck.slide({
  id: "trust-your-process",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-typ";
    const LAST = 3;
    const DEEP_MS = 4200, RACE_MS = 6000;
    // one hour of attention as 120 thirty-second squares (12 x 10)
    const N = 120, COLS = 12, CELL = 34, PITCH = 40, GW = COLS * PITCH - 6, GH = (N / COLS) * PITCH - 6;
    const LX = 64, RX = 1382, GY = 530;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; max-width: 1480px; }
      .${P} .${P}-h .u-em { color: var(--u-green); }
      .${P}-tag { position: absolute; right: var(--u-mx); top: calc(var(--u-my) - 10px); background: var(--u-canvas); --u-c: var(--u-ink-2); color: var(--u-ink-2); }
      .${P}-tag::before { content: ""; width: 12px; height: 12px; border: 2px dashed var(--u-ink-2); border-radius: 3px; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-t { font-size: 26px; }
      .${P} .${P}-m { font: 400 17px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); }
      .${P} .${P}-pt { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; }
      .${P}-pill { fill: var(--u-canvas); stroke: var(--u-c); stroke-width: 2; }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-c, var(--u-ink)); stroke-width: 2; }
      .${P}-dot { fill: var(--u-c); }
      .${P}-icg { fill: var(--u-green-ink); } .${P}-icp { fill: var(--u-purple-ink); } .${P}-ick { fill: var(--u-ink); }
      .${P}-icw { fill: var(--u-canvas); }
      .${P}-slot { fill: none; stroke: var(--u-muted); stroke-width: 2; }
      .${P}-cb { fill: var(--u-blue); } .${P}-cg { fill: var(--u-green); }
      .${P}-mk { opacity: 0; transform-box: fill-box; transform-origin: center; }
      .${P}-mk.on { opacity: 1; animation: ${P}-pop .35s cubic-bezier(.2,.9,.2,1) both; }
      .${P}-block { visibility: hidden; }
      .${P}-fused { visibility: hidden; }
      .${P}-block.on { visibility: visible; }
      .${P}-block.on .${P}-fuse { transform-box: fill-box; transform-origin: center; animation: ${P}-grow .5s cubic-bezier(.2,.9,.2,1) both; }
      .${P} .${P}-num { font: 400 104px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
      .${P} .${P}-nb { fill: var(--u-blue); } .${P} .${P}-ng { fill: var(--u-green); }
      .${P} .${P}-nl { font: 400 30px/1 var(--sans); letter-spacing: 0; fill: var(--u-ink-2); }
      .${P} .${P}-clk { font: 400 20px/1 var(--mono); letter-spacing: .06em; font-variant-numeric: tabular-nums; fill: var(--u-ink); }
      .${P} .${P}-big { font: 400 44px/1 var(--display); letter-spacing: -0.02em; fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 6px; paint-order: stroke; stroke-linejoin: round; }
      .${P} .${P}-q { font: 400 50px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-q .${P}-qe { fill: var(--u-green); }
      /* progressive reveal: a group shows from step data-k (after data-at ms) */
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
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);
    const pill = (x, hue, ink, text, w) => s("g", { class: hue },
      rect(x, 300, w, 48, `${P}-pill`, 24),
      s("circle", { cx: x + 28, cy: 324, r: 7, class: `${P}-dot` }),
      tx(x + 48, 332, `${P}-pt ${ink}`, text));
    const cellXY = (x0, i) => [x0 + (i % COLS) * PITCH, GY + Math.floor(i / COLS) * PITCH];

    // ----- left: deep review. One pull request swallows all 120 squares of the hour -----
    const leftMarks = Array.from({ length: N }, (_, i) => {
      const [x, y] = cellXY(LX, i);
      return rect(x, y, CELL, CELL, `${P}-cb ${P}-mk`, 4);
    });
    const leftChart = s("g", { "data-cr-chart": "" },
      Array.from({ length: N }, (_, i) => { const [x, y] = cellXY(LX, i); return rect(x, y, CELL, CELL, `${P}-slot`, 4); }),
      leftMarks.map(m => (m.setAttribute("data-cr-chart-mark", ""), m)));
    const block = s("g", { class: `${P}-block` },
      rect(LX, GY, GW, GH, `${P}-cb`, 10),
      s("g", { class: `${P}-fuse` },
        icon("merge", LX + GW / 2, GY + GH / 2 - 34, 76, `${P}-icw`),
        tx(LX + GW / 2, GY + GH / 2 + 60, `${P}-big`, "1 pull request", "middle")));
    const leftNum = s("tspan", { class: `${P}-nb` }, "0");
    const leftClock = tx(LX + GW, 512, `${P}-clk`, "0 min", "end");
    const left = s("g", {},
      pill(LX, "u-blue", `${P}-mb`, "1h deep review", 300),
      tx(LX, 512, `${P}-m`, "Your hour · ■ = 30 s"),
      leftClock,
      leftChart, block,
      s("text", { x: LX, y: 456, class: `${P}-num` }, leftNum, s("tspan", { dx: 18, class: `${P}-nl` }, "merged · you read every line")));

    // ----- right: 30-second skim. Each square is its own pull request -----
    const rightMarks = Array.from({ length: N }, (_, i) => {
      const [x, y] = cellXY(RX, i);
      return s("g", { class: `${P}-mk`, "data-cr-chart-mark": "" },
        rect(x, y, CELL, CELL, `${P}-cg`, 4),
        icon("merge", x + CELL / 2, y + CELL / 2, 20, `${P}-icw`));
    });
    const rightChart = s("g", { "data-cr-chart": "" },
      Array.from({ length: N }, (_, i) => { const [x, y] = cellXY(RX, i); return rect(x, y, CELL, CELL, `${P}-slot`, 4); }),
      rightMarks);
    const rightNum = s("tspan", { class: `${P}-ng` }, "0");
    const rightClock = tx(RX + GW, 512, `${P}-clk`, "0 min", "end");
    const right = s("g", {},
      pill(RX, "u-green", `${P}-mg`, "30 s skim", 218),
      tx(RX, 512, `${P}-m`, "Your hour · ■ = 1 PR"),
      rightClock,
      rightChart,
      s("text", { x: RX, y: 456, class: `${P}-num` }, rightNum, s("tspan", { dx: 18, class: `${P}-nl` }, "merged")));

    // ----- centre: the checks that earn the skim -----
    const CHECKS = [
      ["check", `${P}-ick`, "u-black", "CI build"],
      ["tasklist", `${P}-ick`, "u-black", "Tests"],
      ["copilot", `${P}-icp`, "u-purple", "Agent code review"],
      ["shieldCheck", `${P}-icp`, "u-purple", "Agent security review"],
      ["lock", `${P}-ick`, "u-black", "Safe outputs"],
    ];
    const CX = 960, CW = 420, CL = CX - CW / 2;
    const CHECK_AT = 200, CHECK_GAP = 360, TICK = 220, LOOK_AT = CHECK_AT + CHECKS.length * CHECK_GAP;
    const centre = s("g", {},
      rv(1, 0, tx(CL, 512, `${P}-m`, "Already checked")),
      CHECKS.map(([ic, icCls, hue, name], i) => {
        const y = 530 + i * 50, at = CHECK_AT + i * CHECK_GAP;
        return rv(1, at,
          s("g", { class: hue }, rect(CL, y, CW, 42, `${P}-card`, 8)),
          icon(ic, CL + 26, y + 21, 22, icCls),
          tx(CL + 52, y + 30, `${P}-t`, name),
          rv(1, at + TICK, icon("check", CL + CW - 26, y + 21, 24, `${P}-icg`)));
      }),
      rv(1, LOOK_AT,
        tx(CX, 806, `${P}-t`, "You still look at every PR", "middle"),
        tx(CX, 838, `${P}-m ${P}-mg`, "intent · summary · evidence", "middle")),
      rv(2, RACE_MS,
        tx(CX, 888, `${P}-m`, "60 min ÷ 30 s = 120 · small PRs", "middle")),
      rv(3, 0,
        tx(CX, 948, `${P}-q`, "Improve your process.", "middle"),
        s("text", { x: CX, y: 1002, class: `${P}-q`, "text-anchor": "middle" }, s("tspan", { class: `${P}-qe` }, "Accelerate your factory."))));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      left, right, centre);

    const root = frame(`u-process ${P}`, eyebrow("Review and trust"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Trusted checks turn one hour of review into ", h("span", { class: "u-em" }, "120 merged PRs.")),
      h("span", { class: `u-pill ${P}-tag` }, "Illustrative arithmetic · not measured"),
      svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const STEP_END = [DEEP_MS + 900, LOOK_AT + 400, RACE_MS + 400, 400];
    const clamp = u => Math.max(0, Math.min(1, u));
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => {
        const k = +g.dataset.k;
        g.classList.toggle("on", k < step || (k === step && el >= +g.dataset.at));
      });
      const lu = step === 0 ? clamp(el / DEEP_MS) : 1;
      const ru = step < 2 ? 0 : step === 2 ? clamp(el / RACE_MS) : 1;
      const ln = Math.floor(lu * N + 1e-9);
      leftMarks.forEach((m, i) => m.classList.toggle("on", i < ln));
      const merged = step > 0 || el >= DEEP_MS + 300;
      block.classList.toggle("on", merged);
      leftChart.classList.toggle(`${P}-fused`, merged);
      leftNum.textContent = merged ? "1" : "0";
      leftClock.textContent = `${Math.round(60 * lu)} min`;
      const rn = Math.floor(ru * N + 1e-9);
      rightMarks.forEach((m, i) => m.classList.toggle("on", i < rn));
      rightNum.textContent = String(rn);
      rightClock.textContent = `${Math.round(60 * ru)} min`;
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
      "Illustrative arithmetic. Left, the one-hour deep review has filled its 120 thirty-second squares and fused into one block: 1 merged. In the middle, the checks that earn a skim stack up and tick green: CI build, tests, an agent code review and an agent security review in purple, and safe outputs. You still look at every pull request: intent, summary and evidence.",
      "Right, thirty-second skim: the same hour, but every square is its own pull request. 120 green merge squares fill the grid and the count runs from 0 to 120: 60 minutes divided by 30 seconds, assuming small pull requests.",
      "The close, under the checks: Improve your process. Accelerate your factory.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k - 1],
    });
    return {
      id: "trust-your-process",
      group: "review",
      notes:
        "What: Illustrative arithmetic, labelled on stage, not a measurement. One hour of your attention is 120 thirty-second squares. Deep review: you read every line of one pull request and the whole hour fuses into one block, 1 merged. Trusted checks (CI, tests, an agent code reviewer, an agent security reviewer, safe outputs) already did the deep work, so a thirty-second look at intent, summary and evidence is enough: the same hour, 120 squares, 120 merged (60 min / 30 s, assuming small PRs).\nWhy: If every PR needs deep human review, you don't trust your process, and more reviewers don't scale. The skim is earned by the checks, not by carelessness: the human still looks.\nWhen: After Aspire QA's replay; let the blue hour fuse into one block, press for the checks, press again and let the green grid fill, then close: improve your process, accelerate your factory. Ask which check would let you skim your next PR, then hand off to the factory mindset.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
