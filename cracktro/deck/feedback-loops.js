window.CracktroDeck.slide({
  id: "feedback-loops",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-fbl";
    const LAST = 2;
    // stage geometry: the intent line is a rail at y = RY; dots are agent rounds left to right
    const RY = 820, X0 = 250, X1 = 1780, N = 26, RUN_MS = 3000;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
      .${P}-h > span { display: block; white-space: nowrap; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; stroke-linejoin: round; }
      .${P} .${P}-m { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-k { font: 400 26px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink); }
      .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); } .${P} .${P}-mo { fill: var(--u-orange-ink); }
      .${P}-rail { fill: none; stroke: var(--u-blue); stroke-width: 4; stroke-dasharray: 2 12; stroke-linecap: round; }
      .${P}-pad { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 3; }
      .${P}-goal { fill: none; stroke: var(--u-blue); stroke-width: 3; }
      .${P}-icb { fill: var(--u-blue-ink); }
      .${P}-dot { opacity: 0; transition: opacity .3s; }
      .${P}-dot.on { opacity: 1; }
      .${P}-do { fill: var(--u-orange); }
      .${P}-dg { fill: var(--u-green); stroke: var(--u-canvas); stroke-width: 2; }
      .${P}-trail { fill: none; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-to { stroke: var(--u-orange); stroke-dasharray: 10 10; }
      .${P}-tg { stroke: var(--u-green); }
      .${P}-ghost { transition: opacity .5s; }
      .${P}-faded .${P}-ghost { opacity: .28; }
      .${P}-spring { fill: none; stroke: var(--u-green); stroke-width: 5; stroke-linejoin: round; stroke-linecap: round; }
      .${P}-trolley { fill: var(--u-green); }
      .${P}-snap { stroke-width: 3; opacity: .75; }
      .${P}-mk { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
      .${P}-mki { fill: var(--u-ink); }
      .${P}-brk { fill: none; stroke: var(--u-orange); stroke-width: 3; }
      .${P}-tick { fill: none; stroke: var(--u-green); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-rv { opacity: 0; transition: opacity .45s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-ko { transition: opacity .35s; }
      .${P}-inst *, .${P}-inst * * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const aw = window.CracktroDeck.aw;
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rv = (k, at, until, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at, "data-until": until ?? "" }, ...kids);

    // illustrative shapes, not measured: the open run keeps drifting; the tethered run is caught at t1,
    // overshoots and settles with damped wiggles
    const openF = t => 380 * Math.pow(t, 0.9) + 52 * Math.sin(2 * Math.PI * 1.25 * t) * Math.pow(t, 0.6);
    const T1 = 0.18, E1 = openF(T1);
    const closedF = t => (t <= T1 ? openF(t) : E1 * Math.exp(-3.2 * (t - T1)) * Math.cos(2 * Math.PI * 2.2 * (t - T1)) * (1 - Math.pow((t - T1) / (1 - T1), 6)));
    const xOf = t => X0 + (X1 - X0) * t;
    const yOf = (f, t) => RY - f(t);
    const ts = Array.from({ length: N }, (_, i) => i / (N - 1));
    const line = f => Array.from({ length: 121 }, (_, i) => { const t = i / 120; return `${i ? "L" : "M"}${xOf(t).toFixed(1)} ${yOf(f, t).toFixed(1)}`; }).join(" ");
    const dots = (f, cls, r) => ts.map((t, i) => s("circle", {
      cx: xOf(t).toFixed(1), cy: yOf(f, t).toFixed(1), r, class: `${P}-dot ${cls}`, "data-cr-chart-mark": "",
      style: `transition-delay:${Math.round(t * RUN_MS)}ms`,
    }));
    const openDots = dots(openF, `${P}-do`, 11);
    const closedDots = dots(closedF, `${P}-dg`, 12);
    const clipO = s("rect", { x: X0 - 20, y: 250, width: 0, height: 760 });
    const clipC = s("rect", { x: X0 - 20, y: 250, width: 0, height: 760 });

    const XE = X1, YE = yOf(openF, 1);
    // a zigzag spring from the sensor trolley on the rail up (or down) to the agent
    const springD = (x, y) => {
      const len = y - RY, n = 13, w = 18;
      if (Math.abs(len) < 8) return `M${x} ${RY} L${x} ${y}`;
      let d = `M${x} ${RY}`;
      for (let i = 1; i < n; i++) d += ` L${x + (i % 2 ? w : -w)} ${RY + len * i / n}`;
      return `${d} L${x} ${y}`;
    };
    const W = 2 * Math.PI * 2.2, SNAPS = [[T1, "Pulled back"], [T1 + Math.PI / W, "Overshoot, damped"]];
    const spring = s("path", { class: `${P}-spring` });
    const trolley = s("rect", { x: -26, y: RY - 9, width: 52, height: 18, rx: 9, class: `${P}-trolley` });
    const trolleyG = s("g", { opacity: 0 }, spring, s("g", {}, trolley));
    const marker = s("g", {},
      s("circle", { cx: 0, cy: 0, r: 34, class: `${P}-mk` }),
      s("g", { class: `${P}-mki` }, aw.icon("copilot", 0, 0, 36, null)));

    const kicker = ["Open loop · no sensor · fire and forget", "Sensor wired in · it measures the gap", "Closed loop · snapped back · corrected"];
    const kickEl = tx(64, 392, `${P}-k ${P}-ko`, kicker[0]);

    const chart = s("g", { "data-cr-chart": "" },
      tx(64, 350, `${P}-m ${P}-mo`, "Illustrative · not measured"),
      kickEl,
      s("path", { d: `M${X0 - 60} ${RY} L${X1} ${RY}`, class: `${P}-rail` }),
      tx(X0 - 60, RY + 136, `${P}-m ${P}-mb`, "Intent · the spec in the issue"),
      s("circle", { cx: X0 - 100, cy: RY, r: 34, class: `${P}-pad` }),
      s("g", { class: `${P}-icb` }, aw.icon("issue", X0 - 100, RY, 30, null)),
      s("circle", { cx: X1, cy: RY, r: 56, class: `${P}-goal` }),
      s("text", { x: X0 - 100, y: RY - 60, class: `${P}-m`, transform: `rotate(-90 ${X0 - 100} ${RY - 60})` }, "± off intent →"),
      tx(1880, 994, `${P}-m`, "Each dot · one agent round →", "end"),
      s("g", { class: `${P}-ghost` },
        s("path", { d: line(openF), class: `${P}-trail ${P}-to`, "clip-path": `url(#${P}-co)` }),
        openDots),
      // outside the ghost group, so the label keeps full contrast when the drift fades
      rv(0, RUN_MS, null, tx(XE + 50, YE - 64, `${P}-k ${P}-mo`, "Drifted off intent", "end")),
      rv(1, 300, 1,
        s("path", { d: `M${XE + 62} ${YE} L${XE + 74} ${YE} L${XE + 74} ${RY - 50} L${XE + 62} ${RY - 50}`, class: `${P}-brk` }),
        tx(XE - 50, (YE + RY) / 2 - 10, `${P}-k ${P}-mo`, "Error", "end"),
        tx(XE - 50, (YE + RY) / 2 + 22, `${P}-m ${P}-mo`, "intent − output", "end")),
      rv(1, 0, null,
        tx(X1 + 60, RY + 92, `${P}-m ${P}-mg`, "Sensor · CI · tests · agent reviewers · evals", "end")),
      trolleyG,
      s("path", { d: line(closedF), class: `${P}-trail ${P}-tg`, "clip-path": `url(#${P}-cc)` }),
      // the spring left behind where the sensor pulled hardest: the snap back and the damped overshoot
      SNAPS.map(([t, label], i) => rv(2, Math.round(t * RUN_MS), null,
        s("path", { d: springD(xOf(t), yOf(closedF, t)), class: `${P}-spring ${P}-snap` }),
        tx(xOf(t), i ? yOf(closedF, t) + 50 : RY + 44, `${P}-m ${P}-mg`, label, "middle"))),
      closedDots,
      rv(2, RUN_MS, null,
        s("path", { d: `M${X1 - 16} ${RY - 76} l12 12 l22 -24`, class: `${P}-tick` }),
        tx(X1 - 40, RY - 70, `${P}-k ${P}-mg`, "Corrected toward intent", "end")),
      rv(0, 0, 0, tx(X1, RY - 76, `${P}-m ${P}-mb`, "Target", "middle")),
      marker);

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, s("clipPath", { id: `${P}-co` }, clipO), s("clipPath", { id: `${P}-cc` }, clipC)),
      chart);

    const root = frame(`u-process ${P}`, eyebrow("Feedback loops"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "An agent without a sensor can drift."), " ", h("span", { class: "u-em" }, "Wire CI and reviewers back in to correct it.")),
      svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    let step = 0, now = 0, t0 = 0, settled = true;
    const place = (x, y, sx) => {
      marker.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      spring.setAttribute("d", sx != null && sx !== x ? `M${sx} ${RY}` : springD(x, y + (y < RY ? 34 : -34)));
      trolley.setAttribute("transform", `translate(${(sx ?? x).toFixed(1)} 0)`);
    };
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => {
        const k = +g.dataset.k, until = g.dataset.until === "" ? Infinity : +g.dataset.until;
        g.classList.toggle("on", step <= until && (k < step || (k === step && el >= +g.dataset.at)));
      });
      const u = Math.max(0, Math.min(1, el / RUN_MS));
      const span = X1 - X0 + 40;
      clipO.setAttribute("width", (span * (step > 0 ? 1 : u)).toFixed(1));
      clipC.setAttribute("width", (span * (step < 2 ? 0 : u)).toFixed(1));
      slideEl.classList.toggle(`${P}-faded`, step >= 2);
      if (step === 0) {
        trolleyG.setAttribute("opacity", 0);
        place(xOf(u), yOf(openF, u));
      } else if (step === 1) {
        trolleyG.setAttribute("opacity", Math.min(1, el / 400));
        place(XE, YE);
      } else {
        trolleyG.setAttribute("opacity", 1);
        // once it has landed the sensor trolley parks beside the agent so the sensor stays in the final image
        const park = Math.max(0, Math.min(1, (u - 0.9) / 0.1));
        place(xOf(u), yOf(closedF, u), xOf(u) - 80 * park * park * (3 - 2 * park));
      }
    };
    const show = (k, still) => {
      const prev = step;
      step = k;
      t0 = now = window.CracktroDeck.now();
      settled = !!still;
      slideEl.classList.toggle(`${P}-inst`, settled);
      openDots.forEach(d => d.classList.toggle("on", k >= 0));
      closedDots.forEach(d => d.classList.toggle("on", k >= 2));
      if (prev !== k || settled) kickEl.textContent = kicker[k];
      draw();
      if (settled) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      "Illustrative, not measured. A blue dotted rail is the intent, the spec in the issue. An agent marker sets off along it with no sensor, fire and forget; each orange dot is one agent round, and the dots wander further and further above the rail until the marker ends far off, labelled drifted off intent.",
      "Sensor wired in. A green trolley appears on the rail under the drifted agent, tied to it by a stretched green spring; below the rail it is labelled sensor: CI, tests, agent reviewers, evals. An orange bracket marks the gap as the error, intent minus output.",
      "Closed loop. The orange drift fades to a ghost, still labelled drifted off intent, and the agent runs again, the trolley riding the rail beneath it on its spring. It starts to drift, the spring snaps it back, it overshoots below the rail, wiggles smaller and smaller, leaving thin green springs labelled pulled back and overshoot, damped, and a trail of green dots reaches the target ring with a check: corrected toward intent. The trolley parks beside the landed agent. A rotated label on the left reads plus or minus off intent: above or below the rail are both off target.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        show(k, via !== "next" || window.CracktroDeck.reducedMotion());
        if (via === "enter" && o.direction > 0 && !window.CracktroDeck.reducedMotion()) {
          settled = false;
          slideEl.classList.add(`${P}-inst`);
          openDots.forEach(d => d.classList.remove("on"));
          void slideEl.offsetWidth;
          slideEl.classList.remove(`${P}-inst`);
          openDots.forEach(d => d.classList.add("on"));
        }
      },
      describe: k => SAY[k],
    });
    return {
      group: "review",
      notes:
        "What: Illustrative, not measured. With no sensor an agent can drift off its intent round after round; tie it to CI, tests, agent reviewers and evals and the measured gap, the error, pulls the next round back toward it. Published tests found some goal drift in every model they evaluated, though the best agent held its goal almost perfectly; GitHub's docs say Copilot is more likely to produce good pull requests when it can build, test and validate its changes. Neither measures the curve drawn here. If someone asks for control theory: intent is the setpoint, the agent the plant, mostly proportional correction does the work, a little integral clears lingering drift, a little derivative damps overshoot; too much gain thrashes, too little never arrives.\nWhy: Reliability is a property of the loop you build, not of the agent or a longer prompt.\nWhen: After ready for review's review loop; press once to wire the sensor, once to let it snap back, then hand over to the loop inside a single agent run.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, (step === 1 ? 750 : RUN_MS + 450) - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
