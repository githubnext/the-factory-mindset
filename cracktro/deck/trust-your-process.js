window.CracktroDeck.slide({
  id: "trust-your-process",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-typ";
    const LAST = 4;
    const DEEP_MS = 4000, RACE_MS = 6000;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; }
      .${P} .${P}-h .u-em { color: var(--u-green); }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 212px; margin: 0; font-size: 40px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-t { font-size: 28px; }
      .${P} .${P}-t4 { font-size: 23px; }
      .${P} .${P}-m { font: 400 16px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-m2 { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); }
      .${P} .${P}-pt { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; }
      .${P}-pill { fill: var(--u-canvas); stroke: var(--u-c); stroke-width: 2; }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-c, var(--u-ink)); stroke-width: 2; }
      .${P}-ring { fill: none; stroke: var(--u-c); stroke-width: 3; }
      .${P}-icb { fill: var(--u-blue-ink); } .${P}-icg { fill: var(--u-green-ink); }
      .${P}-icp { fill: var(--u-purple-ink); } .${P}-ick { fill: var(--u-ink); }
      .${P}-line { fill: var(--u-muted); transition: fill .2s; }
      .${P}-line.on { fill: var(--u-blue); }
      .${P}-sk { fill: var(--u-green); }
      .${P}-frame { fill: none; stroke: var(--u-muted); stroke-width: 2; }
      .${P}-fillb { fill: var(--u-blue); }
      .${P}-sl { fill: var(--u-green); opacity: 0; }
      .${P}-sl.on { opacity: 1; }
      .${P}-slot { fill: var(--u-muted); }
      .${P}-mrg { opacity: 0; transform-box: fill-box; transform-origin: center; }
      .${P}-mrg.on { opacity: 1; animation: ${P}-pop .3s cubic-bezier(.2,.9,.2,1) both; }
      .${P}-inst .${P}-mrg.on { animation: none; }
      .${P} .${P}-num { font: 400 120px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
      .${P} .${P}-nb { fill: var(--u-blue); } .${P} .${P}-ng { fill: var(--u-green); }
      .${P} .${P}-clk { font: 400 22px/1 var(--mono); letter-spacing: .04em; font-variant-numeric: tabular-nums; fill: var(--u-ink); }
      .${P} .${P}-q { font: 400 60px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-q .${P}-qe { fill: var(--u-green); }
      /* progressive reveal: a group shows from step data-k (after data-at ms) and, with data-until, hides after it */
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @keyframes ${P}-pop { from { opacity: 0; transform: scale(.3); } to { opacity: 1; transform: none; } }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const aw = window.CracktroDeck.aw;
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const rv = (k, at, until, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at, "data-until": until ?? "" }, ...kids);
    const clipId = `${P}-clip`;
    const face = (cx, cy, hue) => s("g", { class: hue },
      s("circle", { cx, cy, r: 40, class: `${P}-ring` }),
      s("image", { href: aw.avatars.mona, x: cx - 36, y: cy - 36, width: 72, height: 72, "clip-path": `url(#${clipId})`, "aria-hidden": "true" }));
    const pill = (x, hue, ink, text, w) => s("g", { class: hue },
      rect(x, 276, w, 48, `${P}-pill`, 24),
      s("circle", { cx: x + 28, cy: 300, r: 7, class: hue === "u-blue" ? `${P}-fillb` : `${P}-sk` }),
      tx(x + 48, 308, `${P}-pt ${ink}`, text));

    const L = 64, R = 1016, W = 840, BAR_Y = 628, BAR_H = 32;
    const N = 120, COLS = 20, GX = 266, GY = 740, GS = 28, GR = 24;
    const slotXY = (x0, i) => [x0 + GX + (i % COLS) * GS, GY + Math.floor(i / COLS) * GR];
    const grid = (x0, cls, count) => {
      const slots = [], marks = [];
      for (let i = 0; i < N; i++) {
        const [cx, cy] = slotXY(x0, i);
        slots.push(s("circle", { cx, cy, r: 3, class: `${P}-slot` }));
        if (i < count) marks.push(s("g", { class: `${P}-mrg` }, icon("merge", cx, cy, 20, cls)));
      }
      return { el: s("g", {}, slots, marks), marks };
    };

    // ----- blue lane: one pull request, read line by line for an hour -----
    const WIDTHS = [0.86, 0.62, 0.74, 0.48, 0.9, 0.56, 0.7, 0.8, 0.42];
    const lines = WIDTHS.map((w, i) => rect(96, 438 + i * 15, Math.round(380 * w), 7, `${P}-line`, 2));
    const leftFill = rect(L, BAR_Y, 0, BAR_H, `${P}-fillb`, 0);
    const leftGrid = grid(L, `${P}-icb`, 1);
    const leftNum = tx(L, 844, `${P}-num ${P}-nb`, "0");
    const left = s("g", {},
      pill(L, "u-blue", `${P}-mb`, "1h review", 222),
      s("g", { class: "u-blue" }, rect(L, 378, 440, 204, `${P}-card`)),
      icon("pr", 96, 408, 26, `${P}-icb`),
      tx(122, 417, `${P}-t`, "One pull request"),
      lines,
      face(588, 426, "u-blue"),
      tx(548, 512, `${P}-t`, "You read every line"),
      tx(548, 544, `${P}-m ${P}-mb`, "Deep review"),
      tx(548, 572, `${P}-m`, "The checks aren't trusted"),
      tx(L, 616, `${P}-m`, "Your attention"),
      rect(L, BAR_Y, W, BAR_H, `${P}-frame`, 0),
      leftFill,
      tx(L, 686, `${P}-m`, "0"),
      tx(L + W, 686, `${P}-m`, "60 min", "end"),
      tx(L, 712, `${P}-m`, "Merged this hour"),
      leftNum,
      leftGrid.el,
      rv(0, DEEP_MS, null, tx(L + W / 2, 686, `${P}-m ${P}-mb`, "1 × 60 min", "middle")));

    // ----- green lane: named checks earn the skim; you still look -----
    const CHECKS = [
      ["check", `${P}-ick`, "u-black", "CI build"],
      ["tasklist", `${P}-ick`, "u-black", "Tests"],
      ["copilot", `${P}-icp`, "u-purple", "Agent code review"],
      ["shieldCheck", `${P}-icp`, "u-purple", "Agent security review"],
      ["lock", `${P}-ick`, "u-black", "Safe outputs"],
    ];
    const CHECK_AT = 250, CHECK_GAP = 380, TICK = 240, SKIM_AT = CHECK_AT + CHECKS.length * CHECK_GAP;
    const checkRows = CHECKS.map(([ic, icCls, hue, name], i) => {
      const y = 378 + i * 42, at = CHECK_AT + i * CHECK_GAP;
      return rv(1, at, null,
        s("g", { class: hue }, rect(R, y, 380, 36, `${P}-card`, 8)),
        icon(ic, R + 24, y + 18, 20, icCls),
        tx(R + 46, y + 26, `${P}-t4`, name),
        rv(1, at + TICK, null, icon("check", R + 356, y + 18, 22, `${P}-icg`)));
    });
    const slivers = Array.from({ length: N }, (_, i) => rect(R + i * (W / N) + 0.5, BAR_Y, W / N - 1, BAR_H, `${P}-sl`, 0));
    const rightGrid = grid(R, `${P}-icg`, N);
    const rightNum = tx(R, 844, `${P}-num ${P}-ng`, "0");
    const right = s("g", {},
      pill(R, "u-green", `${P}-mg`, "30sec skim", 248),
      rv(1, 0, null,
        tx(R, 364, `${P}-m`, "Already checked"),
        checkRows,
        rv(1, SKIM_AT, null,
          s("g", { class: "u-green" }, rect(1440, 378, 220, 120, `${P}-card`)),
          icon("pr", 1466, 406, 22, `${P}-icg`),
          tx(1488, 414, `${P}-t4`, "Each PR"),
          ["Intent", "Summary", "Evidence"].map((t, i) => s("g", {},
            rect(1462, 430 + i * 22, 8, 8, `${P}-sk`, 1),
            tx(1480, 439 + i * 22, `${P}-m ${P}-mg`, t))),
          face(1752, 426, "u-green"),
          tx(1440, 544, `${P}-t`, "You still look"),
          tx(1440, 572, `${P}-m ${P}-mg`, "Earned by the checks"))),
      rv(2, 0, null,
        tx(R, 616, `${P}-m`, "Your attention"),
        rect(R, BAR_Y, W, BAR_H, `${P}-frame`, 0),
        slivers,
        tx(R, 686, `${P}-m`, "0"),
        tx(R + W, 686, `${P}-m`, "60 min", "end"),
        tx(R, 712, `${P}-m`, "Merged this hour"),
        rightNum,
        rightGrid.el),
      rv(2, RACE_MS, null,
        tx(R + W / 2, 686, `${P}-m ${P}-mg`, "60 min ÷ 30 s = 120 skims", "middle"),
        tx(R + W, 712, `${P}-m`, "Assumes small PRs, no context switches", "end")));

    // shared clock between the lanes
    const clock = tx(960, 660, `${P}-clk`, "0 min", "middle");
    const mid = s("g", {},
      tx(960, 308, `${P}-pt`, "vs", "middle"),
      rv(2, 0, null, icon("stopwatch", 960, 616, 26, `${P}-ick`), clock));

    // ----- step 3: the close, from the talk -----
    const close = rv(3, 0, null,
      s("text", { x: L, y: 938, class: `${P}-q` }, "Improve your process. ", s("tspan", { class: `${P}-qe` }, "Accelerate your factory.")));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, s("clipPath", { id: clipId, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" }))),
      left, right, mid, close);

    const root = frame(`u-process ${P}`, eyebrow("Review and trust"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Add checks until ", h("span", { class: "u-em" }, "a 30-second skim is enough.")),
      h("p", { class: `${P}-lede` }, "If every PR needs deep human review, you don’t trust your process."),
      svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const STEP_END = [DEEP_MS + 400, SKIM_AT + 400, RACE_MS + 400, 400];
    const clamp = u => Math.max(0, Math.min(1, u));
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => {
        const k = +g.dataset.k, until = g.dataset.until === "" ? Infinity : +g.dataset.until;
        g.classList.toggle("on", step <= until && (k < step || (k === step && el >= +g.dataset.at)));
      });
      // the blue lane runs at step 0 and replays beside the green lane in the race at step 2
      const lu = step === 0 ? clamp(el / DEEP_MS) : step === 2 ? clamp(el / RACE_MS) : 1;
      const ru = step < 2 ? 0 : step === 2 ? clamp(el / RACE_MS) : 1;
      leftFill.setAttribute("width", (W * lu).toFixed(1));
      const read = Math.round(lu * lines.length);
      lines.forEach((ln, i) => ln.classList.toggle("on", i < read));
      const lm = lu >= 1 ? 1 : 0;
      leftGrid.marks[0].classList.toggle("on", lm === 1);
      leftNum.textContent = String(lm);
      const rn = Math.floor(ru * N + 1e-9);
      slivers.forEach((sl, i) => sl.classList.toggle("on", i < rn));
      rightGrid.marks.forEach((m, i) => m.classList.toggle("on", i < rn));
      rightNum.textContent = String(rn);
      clock.textContent = `${Math.round(60 * (step === 1 || step === 3 ? 1 : step === 0 ? lu : ru))} min`;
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
      "Illustrative. The blue lane, one-hour review: you read every line of one pull request because the checks aren't trusted. Over a 60-minute bar of your attention the lines turn blue one by one, and at the end of the hour one pull request is merged.",
      "The green lane, thirty-second skim, earns its speed first. Named checks stack up and tick green: CI build, tests, an agent code review and an agent security review in purple, and safe outputs. You still look at each pull request: its intent, summary and evidence.",
      "The race over the same hour of attention. A shared clock runs from 0 to 60 minutes. The blue lane reads one pull request and merges 1. The green bar fills in 120 thirty-second slivers and 120 merge icons fill the grid: 60 minutes divided by 30 seconds is 120 skims, assuming small pull requests and no context switches.",
      "The close: Improve your process. Accelerate your factory.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      id: "trust-your-process",
      group: "review",
      notes:
        "What: An illustrative race over the same hour of your attention. Blue: you read every line of one pull request, an hour of deep review, and one merges. Green: CI, tests, two agent reviewers and safe outputs already did the deep work, so a thirty-second look at intent, summary and evidence is enough, and the same hour lands 120 (60 min / 30 s). The numbers are arithmetic on the premise, not a measurement.\nWhy: If every PR needs deep human review, you don't trust your process, and more reviewers don't scale. The skim is earned by checks, not by carelessness: the human still looks.\nWhen: After Aspire QA's replay; open with the provocation, press once per lane, let the grid fill, then close: improve your process, accelerate your factory. Ask which check would let you skim your next PR, then return to the factory mindset: what are we building instead of translating intent into code by hand?",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
