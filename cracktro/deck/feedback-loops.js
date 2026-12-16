window.CracktroDeck.slide({
  id: "feedback-loops",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-fbl";
    const LAST = 4;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
      .${P}-h > span { display: block; white-space: nowrap; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-t { font-size: 30px; }
      .${P} .${P}-t2 { font-size: 32px; }
      .${P} .${P}-m { font: 400 15px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-m2 { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mp { fill: var(--u-purple-ink); }
      .${P} .${P}-mg { fill: var(--u-green-ink); } .${P} .${P}-mo { fill: var(--u-orange-ink); }
      .${P} .${P}-mk { fill: var(--u-ink); }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-c, var(--u-ink)); stroke-width: 2; }
      .${P}-icb { fill: var(--u-blue-ink); } .${P}-icp { fill: var(--u-purple-ink); }
      .${P}-wire { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-head { fill: var(--u-ink-3); }
      .${P}-fb { stroke: var(--u-green); }
      .${P}-fbh { fill: var(--u-green); }
      .${P}-err { stroke: var(--u-orange); }
      .${P}-errh { fill: var(--u-orange); }
      .${P}-sum { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; }
      .${P} .${P}-sign { font: 400 26px/1 var(--mono); fill: var(--u-ink); }
      .${P}-pkt { stroke: var(--u-canvas); stroke-width: 3; opacity: 0; }
      .${P}-pkt.on { opacity: 1; }
      .${P}-pkt.o { fill: var(--u-orange); } .${P}-pkt.k { fill: var(--u-ink); } .${P}-pkt.g { fill: var(--u-green); }
      /* chart */
      .${P}-axis { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-set { fill: none; stroke: var(--u-blue); stroke-width: 3; stroke-dasharray: 2 10; stroke-linecap: round; }
      .${P}-open { fill: none; stroke: var(--u-orange); stroke-width: 4; stroke-dasharray: 14 10; stroke-linecap: round; }
      .${P}-closed { fill: none; stroke: var(--u-green); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-brk { fill: none; stroke: var(--u-orange); stroke-width: 3; }
      .${P}-dimmable { transition: opacity .5s; }
      .${P}-dim .${P}-dimmable { opacity: .3; }
      /* PID weights: black bars, P dominant */
      .${P}-bar { fill: var(--u-ink); }
      .${P} .${P}-letter { font: 400 44px/1 var(--display); fill: var(--u-ink); }
      .${P} .${P}-letter-s { font: 400 15px/1 var(--mono); fill: var(--u-ink); }
      .${P} .${P}-eq { font: 400 24px/1 var(--mono); fill: var(--u-ink); }
      /* the peak */
      .${P} .${P}-q { font: 400 64px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-q .${P}-qe { fill: var(--u-blue); }
      .${P} .${P}-qm { font: 400 160px/1 var(--display); fill: var(--u-blue); }
      /* progressive reveal: a group shows from step data-k (after data-at ms) and, with data-until, hides after it */
      .${P}-rv { opacity: 0; transition: opacity .45s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const aw = window.CracktroDeck.aw;
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const arrow = (d, kind = "") => s("path", { d, class: `${P}-wire ${kind ? `${P}-${kind}` : ""}`.trim(), "marker-end": `url(#${P}-ah${kind ? `-${kind}` : ""})` });
    const rv = (k, at, until, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at, "data-until": until ?? "" }, ...kids);

    // ----- block diagram: forward path on y = 450, feedback path on y = 640 -----
    const Y = 450, YF = 640, SUM = { cx: 330, r: 26 };
    const intent = s("g", { class: "u-blue" },
      rect(64, 390, 200, 120, `${P}-card`, 16),
      icon("issue", 164, 422, 28, `${P}-icb`),
      tx(164, 470, `${P}-t`, "Intent", "middle"),
      tx(164, 496, `${P}-m ${P}-mb`, "Setpoint", "middle"));
    const agent = s("g", { class: "u-purple" },
      rect(750, 390, 200, 120, `${P}-card`, 16),
      icon("copilot", 850, 422, 28, `${P}-icp`),
      tx(850, 470, `${P}-t`, "Agent", "middle"),
      tx(850, 496, `${P}-m ${P}-mp`, "The plant", "middle"));
    const output = s("g", {},
      arrow(`M950 ${Y} L1080 ${Y}`),
      tx(1040, Y - 14, `${P}-m`, "Output", "middle"));
    // open loop (step 0 only): intent goes straight to the agent, nothing measures what comes out
    const openWire = rv(0, 0, 0,
      arrow(`M264 ${Y} L742 ${Y}`),
      tx(503, Y - 14, `${P}-m`, "Fire and forget", "middle"));
    // the controller and its PID weights (mostly P); bars echo the strip below at 0.3 scale
    const PID = [["P", 600], ["I", 90], ["D", 60]];
    const miniBars = PID.map(([, w], i) => rect(474, 458 + i * 22, 0, 12, `${P}-bar`, 2));
    const miniW = PID.map(([, w]) => w * 0.3);
    const controller = s("g", { class: "u-black" },
      rect(430, 375, 260, 150, `${P}-card`, 16),
      tx(560, 414, `${P}-t`, "Controller", "middle"),
      tx(560, 440, `${P}-m`, "Error → next fix", "middle"),
      rv(2, 0, null, PID.map(([l], i) => tx(452, 469 + i * 22, `${P}-letter-s`, l)), miniBars));
    const sensor = s("g", { class: "u-green" },
      rect(540, 590, 340, 100, `${P}-card`, 16),
      tx(710, 630, `${P}-t`, "Sensor", "middle"),
      tx(710, 664, `${P}-m ${P}-mg`, "CI · tests · reviewers · evals", "middle"));
    const closedLoop = rv(1, 0, null,
      arrow(`M264 ${Y} L${SUM.cx - SUM.r - 6} ${Y}`),
      s("circle", { cx: SUM.cx, cy: Y, r: SUM.r, class: `${P}-sum` }),
      tx(SUM.cx - 48, Y - 14, `${P}-sign`, "+", "middle"),
      tx(SUM.cx - 20, Y + 62, `${P}-sign`, "−", "middle"),
      arrow(`M${SUM.cx + SUM.r} ${Y} L422 ${Y}`, "err"),
      tx(392, Y - 14, `${P}-m ${P}-mo`, "Error", "middle"),
      controller,
      arrow(`M690 ${Y} L742 ${Y}`),
      sensor,
      arrow(`M1010 ${Y} L1010 ${YF} L888 ${YF}`, "fb"),
      arrow(`M540 ${YF} L${SUM.cx} ${YF} L${SUM.cx} ${Y + SUM.r + 6}`, "fb"),
      tx(1022, 560, `${P}-m ${P}-mg`, "Measure"),
      tx(434, YF - 14, `${P}-m ${P}-mg`, "Feedback", "middle"));
    // a signal circulates the loop at step 1: orange as error, black as the fix, green as a measurement
    const pkt = s("circle", { r: 10, class: `${P}-pkt`, cx: SUM.cx, cy: Y });
    const LOOP = [[SUM.cx, Y], [1010, Y], [1010, YF], [SUM.cx, YF], [SUM.cx, Y]];
    const LOOP_LEN = LOOP.slice(1).reduce((a, p, i) => a + Math.abs(p[0] - LOOP[i][0]) + Math.abs(p[1] - LOOP[i][1]), 0);
    const pointAt = u => {
      let d = (u % 1) * LOOP_LEN;
      for (let i = 1; i < LOOP.length; i++) {
        const [x0, y0] = LOOP[i - 1], [x1, y1] = LOOP[i];
        const len = Math.abs(x1 - x0) + Math.abs(y1 - y0);
        if (d <= len) { const f = d / len; return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f]; }
        d -= len;
      }
      return LOOP[0];
    };

    // ----- illustrative trace: output over agent rounds; setpoint 1 at y 500, output 0 at y 690 -----
    const C = { x0: 1140, x1: 1840, yb: 690, ys: 500 };
    const yOf = o => C.yb - (C.yb - C.ys) * o;
    const xOf = t => C.x0 + (C.x1 - C.x0) * t;
    const curve = f => Array.from({ length: 141 }, (_, i) => { const t = i / 140; return `${i ? "L" : "M"}${xOf(t).toFixed(1)} ${yOf(f(t)).toFixed(1)}`; }).join(" ");
    // open loop: rises toward the intent, then keeps going and drifts away
    const openF = t => (1 - Math.exp(-8 * t)) * (1 + 0.55 * t) + 0.06 * Math.sin(14 * t) * t;
    // closed loop: a gently underdamped step response, one small overshoot, then settled on the setpoint
    const closedF = t => 1 - Math.exp(-6 * t) * (Math.cos(9 * t) + (6 / 9) * Math.sin(9 * t));
    const clipOpen = s("rect", { x: C.x0 - 10, y: 330, width: 0, height: 400 });
    const clipClosed = s("rect", { x: C.x0 - 10, y: 330, width: 0, height: 400 });
    const TE = 0.62, YE = yOf(openF(TE)), XE = xOf(TE);
    const chart = s("g", {},
      s("path", { d: `M${C.x0} 370 L${C.x0} ${C.yb} L${C.x1} ${C.yb}`, class: `${P}-axis` }),
      tx(C.x0 + 12, 376, `${P}-m`, "Output"),
      tx(C.x1, C.yb + 30, `${P}-m`, "Agent rounds →", "end"),
      s("path", { d: `M${C.x0} ${C.ys} L${C.x1} ${C.ys}`, class: `${P}-set` }),
      tx(C.x1, C.ys - 12, `${P}-m ${P}-mb`, "Setpoint · intent", "end"),
      s("g", { class: `${P}-dimmable` },
        s("path", { d: curve(openF), class: `${P}-open`, "clip-path": `url(#${P}-co)` }),
        rv(0, 900, null, tx(C.x1, 362, `${P}-m ${P}-mo`, "Open loop · drifts", "end")),
        rv(1, 300, null,
          s("path", { d: `M${XE - 8} ${YE.toFixed(1)} L${XE} ${YE.toFixed(1)} L${XE} ${C.ys} L${XE - 8} ${C.ys}`, class: `${P}-brk` }),
          tx(XE + 12, (YE + C.ys) / 2 + 6, `${P}-m ${P}-mo`, "Error"))),
      rv(2, 0, null,
        s("path", { d: curve(closedF), class: `${P}-closed`, "clip-path": `url(#${P}-cc)` })),
      rv(2, 1300, null, tx(C.x1, C.ys + 36, `${P}-m ${P}-mg`, "Closed loop · converges", "end")));

    // ----- step 2 strip: inside the controller, PID weighted mostly P -----
    const SAYS = ["Proportional: fix in proportion to the error", "Integral: clear drift that lingers", "Derivative: damp the overshoot"];
    const bigBars = PID.map((_, i) => rect(132, 812 + i * 58, 0, 32, `${P}-bar`, 4));
    const strip = rv(2, 0, 2,
      tx(64, 784, `${P}-m2 ${P}-mb`, "Inside the controller: PID, mostly P"),
      tx(1856, 784, `${P}-eq`, "u = Kp·e + Ki·∫e dt + Kd·de/dt", "end"),
      PID.map(([l], i) => tx(64, 844 + i * 58, `${P}-letter`, l)),
      bigBars,
      SAYS.map((t, i) => tx(780, 840 + i * 58, `${P}-t2`, t)),
      tx(1856, 956, `${P}-m ${P}-mo`, "Too much gain thrashes · too little never arrives", "end"));

    // ----- step 3: the peak, an original line from this talk -----
    const quote = rv(3, 0, null,
      tx(52, 912, `${P}-qm`, "“"),
      s("text", { x: 140, y: 862, class: `${P}-q` }, "Reliability isn’t a property of the agent."),
      s("text", { x: 140, y: 942, class: `${P}-q` }, s("tspan", { class: `${P}-qe` }, "It’s a property of the loop you build.”")));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {},
        s("marker", { id: `${P}-ah`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
          s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` })),
        s("marker", { id: `${P}-ah-err`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
          s("path", { d: "M0 0L10 5L0 10z", class: `${P}-errh` })),
        s("marker", { id: `${P}-ah-fb`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
          s("path", { d: "M0 0L10 5L0 10z", class: `${P}-fbh` })),
        s("clipPath", { id: `${P}-co` }, clipOpen),
        s("clipPath", { id: `${P}-cc` }, clipClosed)),
      openWire, closedLoop, intent, agent, output, pkt, chart, strip, quote);

    const root = frame(`u-process ${P}`, eyebrow("Feedback loops"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Open loop, agents drift."), h("span", { class: "u-em" }, "Close the loop and they converge.")),
      svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const OPEN_MS = 1400, CLOSED_MS = 1600, BAR_MS = 900, PKT_MS = 3200;
    const STEP_END = [OPEN_MS + 450, 750, Math.max(CLOSED_MS, 1300 + 450), 450];
    const ease = u => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 3);
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => {
        const k = +g.dataset.k, until = g.dataset.until === "" ? Infinity : +g.dataset.until;
        g.classList.toggle("on", step <= until && (k < step || (k === step && el >= +g.dataset.at)));
      });
      const since = k => (step > k ? Infinity : step < k ? -1 : el);
      const span = C.x1 - C.x0 + 20;
      clipOpen.setAttribute("width", (span * ease(since(0) / OPEN_MS)).toFixed(1));
      clipClosed.setAttribute("width", (span * Math.max(0, Math.min(1, since(2) / CLOSED_MS))).toFixed(1));
      const grow = ease(since(2) / BAR_MS);
      PID.forEach(([, w], i) => {
        bigBars[i].setAttribute("width", (w * grow).toFixed(1));
        miniBars[i].setAttribute("width", (miniW[i] * grow).toFixed(1));
      });
      slideEl.classList.toggle(`${P}-dim`, step >= 2);
      // the circulating signal: step 1 only, capped at the deck's loop count, hidden while inside a block
      const run = step === 1 && !settled && el < window.CracktroDeck.animationLoops() * PKT_MS;
      if (run) {
        const [x, y] = pointAt(el / PKT_MS);
        const inside = (y === Y && ((x > 430 && x < 690) || (x > 750 && x < 950))) || (y === YF && x > 540 && x < 880);
        pkt.setAttribute("cx", x.toFixed(1));
        pkt.setAttribute("cy", y.toFixed(1));
        pkt.setAttribute("class", `${P}-pkt ${inside ? "" : "on"} ${y === Y && x < 430 ? "o" : y === Y && x < 750 ? "k" : "g"}`);
      } else pkt.setAttribute("class", `${P}-pkt`);
    };
    const show = (k, still) => {
      step = k;
      t0 = now = window.CracktroDeck.now();
      settled = !!still;
      slideEl.classList.toggle(`${P}-inst`, settled);
      draw();
      if (settled) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      "Illustrative. Open loop: intent goes straight to an agent, fire and forget, and nothing measures what comes out. On the chart of output over agent rounds, a dashed orange trace rises toward the blue dotted setpoint, overshoots it and keeps drifting away.",
      "Close the loop. A green sensor, CI, tests, reviewers and evals, measures the output and feeds it back. It is compared with the intent; the orange difference is the error, and a black controller turns that error into the next fix for the agent. A signal circulates the loop. On the chart an orange bracket marks the error between the drifting trace and the setpoint.",
      "Inside the controller: PID, mostly P. Three black bars: a long P bar, proportional, fix in proportion to the error; short I, integral, clear drift that lingers; shorter D, derivative, damp the overshoot. The formula reads u equals Kp e plus Ki integral of e plus Kd de by dt. Too much gain thrashes, too little never arrives. On the chart a solid green closed-loop trace overshoots once and settles on the setpoint; the open-loop trace fades.",
      "The peak, an original line from this talk: Reliability isn't a property of the agent. It's a property of the loop you build.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        show(k, via !== "next" || window.CracktroDeck.reducedMotion());
        if (via === "enter" && o.direction > 0 && !window.CracktroDeck.reducedMotion()) settled = false;
      },
      describe: k => SAY[k],
    });
    return {
      group: "review",
      notes:
        "What: Control-systems basics on one loop: intent is the setpoint, the agent is the plant, CI, tests, agent reviewers and evals are the sensor, and a controller turns the error (intent minus measured output) into the next fix. PID, mostly P: correct in proportion to the error; a little I clears lingering drift, a little D damps overshoot. Too much gain thrashes, too little never converges. Traces are illustrative, not measured.\nWhy: Agents left open loop drift; stability is something you engineer by closing the loop, not by writing a longer prompt.\nWhen: After ready for review's review loop; press once per stage, say the quote on the last step, then ask whether the agent can close a loop before it even opens a PR.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
