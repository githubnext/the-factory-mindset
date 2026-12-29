window.CracktroDeck.slide({
  id: "freight-not-race-cars",
  scope: true,
  build: ({ h, s, eyebrow, frame }) => {
    const P = "s-frc";
    // one self-running clock (ms): the chart plays from 0 to T_END, then holds
    const T_END = 11000, END = T_END + 600;
    const US = 0.35; // share of time spent laying the rails (conceptual)
    const CAR = 0.45; // car's share of the chart height at the end (conceptual)
    const car = u => CAR * u;
    const train = u => (u <= US ? 0 : (u - US) / (1 - US));
    const U_X = US / (1 - CAR * (1 - US)); // crossover: car(u) = train(u)
    const T_DEP = US * T_END, T_X = U_X * T_END;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; margin: 0; white-space: nowrap; line-height: 1.12; }
      .${P}-h span { display: block; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; }
      .${P} .${P}-m { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 500 30px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
      .${P} .${P}-sub { font-size: 28px; fill: var(--u-ink-2); }
      .${P} .${P}-it { font-size: 32px; fill: var(--u-ink); }
      .${P} .${P}-pk { fill: var(--u-pink-ink); } .${P} .${P}-bl { fill: var(--u-blue-ink); }
      .${P}-axis { stroke: var(--u-ink-3); stroke-width: 2; fill: none; }
      .${P}-carl { stroke: var(--u-pink); stroke-width: 7; fill: none; stroke-linejoin: round; }
      .${P}-rail { stroke: var(--u-blue); stroke-width: 8; fill: none; stroke-linejoin: round; }
      .${P}-carl, .${P}-rail { stroke-dasharray: 1; }
      .${P}-tie { stroke: var(--u-blue); stroke-width: 5; }
      .${P}-veh { fill: var(--u-canvas); stroke-width: 3; stroke-linejoin: round; }
      .${P}-veh.pk { stroke: var(--u-pink); } .${P}-veh.bl { stroke: var(--u-blue); }
      .${P}-whl { fill: var(--u-ink-2); }
      .${P}-spd { stroke: var(--u-pink); stroke-width: 3; stroke-linecap: round; opacity: .6; }
      .${P}-icb { fill: var(--u-blue-ink); }
      .${P}-xo { fill: none; stroke: var(--u-ink); stroke-width: 3; }
      .${P}-lead { stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-br { stroke: var(--u-blue); stroke-width: 3; fill: none; }
      .${P}-x { opacity: 0; transition: opacity .3s; }
      .${P}-x.on { opacity: 1; }
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-list { transition: opacity .5s; }
      .${P}-list.gone { opacity: 0; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const aw = window.CracktroDeck.aw;
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const rv = (at, ...kids) => s("g", { class: `${P}-rv`, "data-at": at }, ...kids);
    const clamp = u => Math.max(0, Math.min(1, u));

    // conceptual chart: time across, cumulative work delivered up; no values on either axis
    const X0 = 240, X1 = 1560, YB = 944, YT = 430, H = YB - YT;
    const px = u => X0 + u * (X1 - X0);
    const pyCar = u => YB - car(u) * H, pyTrain = u => YB - train(u) * H;
    const XS = px(US);
    const carDeg = Math.atan2(CAR * H, X1 - X0) * 180 / Math.PI;

    // each line is its whole data path; a dash offset (`lines`, below) draws it from the origin up to the vehicle
    const line = (cls, d) => s("path", { class: `${P}-${cls}`, d, pathLength: 1, "data-cr-chart-mark": "" });
    const carLine = line("carl", `M${X0} ${YB}L${X1} ${pyCar(1)}`);
    const railLine = line("rail", `M${X0} ${YB}H${XS}L${X1} ${pyTrain(1)}`);
    const FLAT = (XS - X0) / (XS - X0 + Math.hypot(X1 - XS, H)); // the flat stretch's share of the rail's length
    const TIES = Array.from({ length: Math.floor((XS - X0) / 34) + 1 }, (_, i) => X0 + 10 + i * 34);
    const ties = TIES.map(x => s("line", { x1: x, y1: YB - 14, x2: x, y2: YB + 14, class: `${P}-tie ${P}-x` }));

    // plain shapes, not mascots: a low race car and a locomotive with three wagons (cargo: PRs and fixes)
    const BIG_CAR = 1.9, BIG = 2;
    const wheels = xs => xs.map(x => s("circle", { cx: x, cy: -6, r: 7, class: `${P}-whl` }));
    const carEl = s("g", {},
      s("line", { x1: -86, y1: -14, x2: -110, y2: -14, class: `${P}-spd ${P}-x` }),
      s("line", { x1: -82, y1: -26, x2: -100, y2: -26, class: `${P}-spd ${P}-x` }),
      s("path", { d: "M-72 -8 L-72 -26 L-62 -26 L-58 -20 L-40 -22 L-26 -36 L-12 -34 L0 -20 L0 -8 Z", class: `${P}-veh pk` }),
      wheels([-56, -14]));
    const speed = [...carEl.querySelectorAll(`.${P}-spd`)];
    const WAG = 64, GAP = 8, CARGO = ["pr", "check", "merge"];
    const loco = s("g", {},
      s("rect", { x: -76, y: -40, width: 76, height: 32, rx: 4, class: `${P}-veh bl` }),
      s("rect", { x: -76, y: -60, width: 28, height: 20, rx: 3, class: `${P}-veh bl` }),
      s("rect", { x: -22, y: -54, width: 12, height: 14, class: `${P}-veh bl` }),
      wheels([-62, -38, -14]));
    const wagons = CARGO.map(n => s("g", {},
      s("rect", { x: -WAG, y: -40, width: WAG, height: 32, rx: 4, class: `${P}-veh bl` }),
      icon(n, -WAG / 2, -24, 22, `${P}-icb`),
      wheels([-WAG + 14, -14])));
    const trainEl = s("g", { class: `${P}-x` }, wagons, loco);
    // the wagons roll out from behind the axis instead of standing across it
    const depot = s("g", { "clip-path": `url(#${P}-depot)` }, trainEl);
    // places a vehicle body at distance d behind the train's tip along the rails (flat, then the climb)
    const along = (tipU, d) => {
      const tipX = px(tipU), tipY = pyTrain(tipU);
      const climb = Math.hypot(tipX - XS, tipY - YB);
      if (d <= climb) {
        const r = climb ? d / climb : 0;
        return [tipX - (tipX - XS) * r, tipY + (YB - tipY) * r];
      }
      return [XS - (d - climb), YB];
    };

    // direct labels ride with each vehicle
    const carName = tx(0, 0, `${P}-lab ${P}-pk`, "Race car");
    const carSub = tx(0, 38, `${P}-sub`, "");
    const carLab = s("g", {}, carName, carSub);
    const trName = tx(0, 0, `${P}-lab ${P}-bl`, "Freight train");
    const trSub = tx(0, 38, `${P}-sub`, "");
    const trLab = s("g", { class: `${P}-x` }, trName, trSub);

    // laying the rails: each item lands as its rail section is laid, then the timetable lets the train depart
    const RAILS = [["file", "Workflows", 300], ["check", "Checks", 1100], ["key", "Permissions", 1900],
      ["shieldCheck", "Safe outputs", 2700], ["calendar", "Timetable", 3500]];
    const list = s("g", { class: `${P}-list` },
      rv(100, tx(290, 412, `${P}-lab ${P}-bl`, "Freight train: laying the rails")),
      RAILS.map(([ic, name, at], i) => rv(at, icon(ic, 306, 462 + i * 48, 32, `${P}-icb`), tx(340, 473 + i * 48, `${P}-it`, name))));

    const xo = s("g", { class: `${P}-x` }, s("circle", { cx: px(U_X), cy: pyCar(U_X), r: 22, class: `${P}-xo` }));
    const ahead = rv(T_END - 300,
      s("path", { d: `M${X1 + 30} ${pyTrain(1)} h14 V${pyCar(1)} h-14`, class: `${P}-br` }),
      ["Pulls", "far ahead"].map((w, i) => tx(X1 + 62, (pyTrain(1) + pyCar(1)) / 2 - 8 + i * 38, `${P}-lab ${P}-bl`, w)));

    const chart = s("g", { class: `${P}-chart`, "data-cr-chart": "" },
      s("clipPath", { id: `${P}-depot` }, s("rect", { x: X0, y: 0, width: 1920 - X0, height: 1080 })),
      s("path", { d: `M${X0} ${YT - 20} V${YB} H${X1 + 20}`, class: `${P}-axis` }),
      s("text", { x: X0 - 24, y: YB, class: `${P}-m`, transform: `rotate(-90 ${X0 - 24} ${YB})` }, "Work delivered →"),
      tx(1390, YB + 44, `${P}-m`, "Time →", "end"),
      ties, list, carLine, railLine, xo,
      // wait until the train's label has cleared the spot before naming the crossover
      rv(T_X + 1400,
        s("line", { x1: 722, y1: 748, x2: px(U_X) - 20, y2: pyCar(U_X) - 10, class: `${P}-lead` }),
        tx(710, 726, `${P}-lab`, "Train passes the car", "end"),
        tx(710, 764, `${P}-sub`, "when the trip repeats", "end")),
      // the checklist clears for the train; what the rails are made of stays under them
      rv(T_DEP,
        tx(X0, YB + 50, `${P}-sub`, "Rails: workflows, checks,"),
        tx(X0, YB + 86, `${P}-sub`, "permissions, safe outputs")),
      ahead, carEl, depot, carLab, trLab);

    const tag = tx(1856, 66, `${P}-m`, "Conceptual curves, not a measurement", "end");

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      chart, tag);
    const root = frame(`u-process ${P}`, eyebrow("The Steady Factory"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Automation is an investment."), " ",
        h("span", { class: "u-em" }, "Lay the rails, then the train pulls away.")),
      svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];
    const mixTo = (a, b, from, ms, g) => a + (b - a) * clamp((g - from) / ms);

    // the line drawing as real animations, held to the slide's clock; with none running both lines are complete
    let lines = [];
    const stopLines = () => { lines.forEach(a => a.cancel()); lines = []; };
    const startLines = () => {
      stopLines();
      lines = [[carLine, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }]],
        [railLine, [{ strokeDashoffset: 1 }, { strokeDashoffset: 1 - FLAT, offset: US }, { strokeDashoffset: 0 }]]]
        .map(([el, frames]) => el.animate(frames, { duration: T_END, fill: "both" }));
    };

    let now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      const live = !settled && !window.CracktroDeck.reducedMotion();
      rvEls.forEach(gEl => gEl.classList.toggle("on", el >= +gEl.dataset.at));
      const g = Math.min(T_END, el), u = clamp(g / T_END);
      lines.forEach(a => { if (Math.abs(a.currentTime - g) > 40) a.currentTime = g; });
      ties.forEach((t, i) => t.classList.toggle("on", px(u) >= TIES[i]));
      const cx = px(u), cy = pyCar(u);
      carEl.setAttribute("transform", `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${(-carDeg).toFixed(2)}) scale(${BIG_CAR})`);
      speed.forEach(l => l.classList.toggle("on", live && g < T_END && cx > X0 + 220));
      // the car's label leads it while the train climbs past, then settles below its line
      const passed = g >= T_X, under = 7600;
      const lx = mixTo(cx + 28, cx - 200, under, 800, g);
      const ly = mixTo(cy - 46, cy + 92, under, 800, g);
      carLab.setAttribute("transform", `translate(${lx.toFixed(1)} ${ly.toFixed(1)})`);
      carSub.textContent = g < T_DEP ? "Instant start" : "One driver, same effort every trip";
      const dep = g >= T_DEP;
      trainEl.classList.toggle("on", dep);
      if (dep) {
        const parts = [loco, ...wagons];
        parts.forEach((p, i) => {
          const d = i === 0 ? 0 : 76 + GAP + (i - 1) * (WAG + GAP);
          // front and rear both sit on the rails, so a wagon tips over the bend instead of sinking through it
          const [x, y] = along(u, d * BIG), [rx, ry] = along(u, (d + (i === 0 ? 76 : WAG)) * BIG);
          const a = Math.atan2(ry - y, x - rx) * 180 / Math.PI;
          p.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-a).toFixed(2)}) scale(${BIG})`);
        });
      }
      const ty = pyTrain(u);
      trLab.setAttribute("transform", passed ? `translate(${(cx - 215).toFixed(1)} ${(ty - 84).toFixed(1)})` : `translate(${XS - 60} ${YB + 50})`);
      trLab.setAttribute("text-anchor", passed ? "end" : "start");
      trLab.classList.toggle("on", dep);
      trSub.textContent = !dep ? "" : !passed ? "Departs on the timetable" : cx < 1030 ? "" : "A full load of PRs and fixes, on schedule";
      list.classList.toggle("gone", dep);
      xo.classList.toggle("on", g >= T_X);
    };
    const finish = () => {
      settled = true;
      stopLines();
      slideEl.classList.add(`${P}-inst`);
      draw();
      void slideEl.offsetWidth;
      slideEl.classList.remove(`${P}-inst`);
    };
    return {
      id: "freight-not-race-cars",
      group: "steady",
      notes:
        "What: A conceptual chart, not a measurement: time across, cumulative work delivered up. A race car starts instantly and climbs at one steady slope, one driver and the same effort every trip. A freight train delivers nothing while the rails are laid (workflows, checks, permissions, safe outputs, a timetable), then departs and climbs steeply with PRs and fixes as cargo; it passes the car once the trip repeats, and pulls far ahead.\nWhy: It answers the tortoise's question: setting up a factory feels slow because the first stretch is rail-laying. That investment is what makes every later trip cheap: invest in the rails, and the payoff is steady, massive efficiency.\nWhen: After Slow and steady wins the race. Ask why steady feels slow to start, let the chart run by itself (about eleven seconds: rails, departure, crossover, pull ahead), then ask: once the train runs on a timetable, what do you ship on it? Advance to Subscribe to goodness.",
      el: root,
      enter() {
        if (window.CracktroDeck.reducedMotion()) return finish();
        t0 = now = window.CracktroDeck.now();
        settled = false;
        startLines();
        slideEl.classList.add(`${P}-inst`);
        draw();
        void slideEl.offsetWidth;
        slideEl.classList.remove(`${P}-inst`);
      },
      tick(t) {
        now = t;
        if (settled) return;
        if (now - t0 >= END) finish(); else draw();
      },
      remaining() { return settled ? 0 : Math.max(0, END - (now - t0)); },
      still() { finish(); },
    };
  },
});
