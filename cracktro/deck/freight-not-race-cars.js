window.CracktroDeck.slide({
  id: "freight-not-race-cars",
  scope: true,
  build: ({ h, s, eyebrow, frame }) => {
    const P = "s-frc";
    // one self-running clock (ms): the chart plays from 0 to T_END, then the close lands
    const T_END = 11000, CLOSE_AT = T_END + 600, END = CLOSE_AT + 800;
    const US = 0.35; // share of time spent laying the rails (conceptual)
    const CAR = 0.45; // car's share of the chart height at the end (conceptual)
    const car = u => CAR * u;
    const train = u => (u <= US ? 0 : (u - US) / (1 - US));
    const U_X = US / (1 - CAR * (1 - US)); // crossover: car(u) = train(u)
    const T_DEP = US * T_END, T_X = U_X * T_END;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 212px; margin: 0; font-size: 40px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 400 24px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; }
      .${P} .${P}-sub { font-size: 24px; fill: var(--u-ink-2); }
      .${P} .${P}-it { font-size: 28px; fill: var(--u-ink); }
      .${P} .${P}-pk { fill: var(--u-pink-ink); } .${P} .${P}-bl { fill: var(--u-blue-ink); }
      .${P}-axis { stroke: var(--u-ink-3); stroke-width: 2; fill: none; }
      .${P}-carl { stroke: var(--u-pink); stroke-width: 5; fill: none; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-rail { stroke: var(--u-blue); stroke-width: 6; fill: none; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-tie { stroke: var(--u-blue); stroke-width: 3; }
      .${P}-veh { fill: var(--u-canvas); stroke-width: 3; stroke-linejoin: round; }
      .${P}-veh.pk { stroke: var(--u-pink); } .${P}-veh.bl { stroke: var(--u-blue); }
      .${P}-whl { fill: var(--u-ink-2); }
      .${P}-spd { stroke: var(--u-pink); stroke-width: 3; stroke-linecap: round; opacity: .6; }
      .${P}-icb { fill: var(--u-blue-ink); }
      .${P}-xo { fill: none; stroke: var(--u-ink); stroke-width: 3; }
      .${P}-br { stroke: var(--u-blue); stroke-width: 3; fill: none; }
      .${P} .${P}-q { font: 400 48px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-q .${P}-qe { fill: var(--u-blue); }
      .${P}-x { opacity: 0; transition: opacity .3s; }
      .${P}-x.on { opacity: 1; }
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-list { transition: opacity .5s; }
      .${P}-list.mute { opacity: .5; }
      .${P}-l2 { opacity: 0; transition: opacity .4s; }
      .${P}-l2.on { opacity: 1; }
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
    const X0 = 260, X1 = 1500, YB = 880, YT = 380, H = YB - YT;
    const px = u => X0 + u * (X1 - X0);
    const pyCar = u => YB - car(u) * H, pyTrain = u => YB - train(u) * H;
    const XS = px(US);
    const deg = Math.atan2(-(pyTrain(1) - pyTrain(US)), X1 - XS) * 180 / Math.PI;
    const carDeg = Math.atan2(CAR * H, X1 - X0) * 180 / Math.PI;

    const carLine = s("polyline", { class: `${P}-carl`, points: "" });
    const railLine = s("polyline", { class: `${P}-rail`, points: "" });
    const TIES = Array.from({ length: Math.floor((XS - X0) / 26) + 1 }, (_, i) => X0 + 6 + i * 26);
    const ties = TIES.map(x => s("line", { x1: x, y1: YB - 10, x2: x, y2: YB + 10, class: `${P}-tie ${P}-x` }));

    // plain shapes, not mascots: a low race car and a locomotive with three wagons (cargo: PRs and fixes)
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
    // places a vehicle body at distance d behind the train's tip along the rails (flat, then the climb)
    const along = (tipU, d) => {
      const tipX = px(tipU), tipY = pyTrain(tipU);
      const climb = Math.hypot(tipX - XS, tipY - YB);
      if (d <= climb) {
        const r = climb ? d / climb : 0;
        return [tipX - (tipX - XS) * r, tipY + (YB - tipY) * r, tipU > US ? deg : 0];
      }
      return [XS - (d - climb), YB, 0];
    };

    // direct labels ride with each vehicle
    const carName = tx(0, 0, `${P}-lab ${P}-pk`, "Race car");
    const carSub = tx(0, 30, `${P}-sub`, "");
    const carLab = s("g", {}, carName, carSub);
    const trName = tx(0, 0, `${P}-lab ${P}-bl`, "Freight train");
    const trSub = tx(0, 30, `${P}-sub`, "");
    const trLab = s("g", { class: `${P}-x` }, trName, trSub);

    // laying the rails: each item lands as its rail section is laid, then the timetable lets the train depart
    const RAILS = [["file", "Workflows", 300], ["check", "Checks", 1100], ["key", "Permissions", 1900],
      ["shieldCheck", "Safe outputs", 2700], ["calendar", "Timetable", 3500]];
    const list = s("g", { class: `${P}-list` },
      rv(100, tx(300, 430, `${P}-lab ${P}-bl`, "Freight train: laying the rails")),
      RAILS.map(([ic, name, at], i) => rv(at, icon(ic, 316, 482 + i * 50, 26, `${P}-icb`), tx(344, 492 + i * 50, `${P}-it`, name))));

    const xo = s("g", { class: `${P}-x` }, s("circle", { cx: px(U_X), cy: pyCar(U_X), r: 18, class: `${P}-xo` }));
    const ahead = rv(T_END - 300,
      s("path", { d: `M${X1 + 30} ${pyTrain(1)} h14 V${pyCar(1)} h-14`, class: `${P}-br` }),
      tx(X1 + 62, (pyTrain(1) + pyCar(1)) / 2 - 4, `${P}-lab ${P}-bl`, "Pulls far ahead"),
      tx(X1 + 62, (pyTrain(1) + pyCar(1)) / 2 + 28, `${P}-sub`, "Same rails, more cargo"));

    const chart = s("g", { class: `${P}-chart` },
      s("path", { d: `M${X0} ${YT - 20} V${YB} H${X1 + 20}`, class: `${P}-axis` }),
      s("text", { x: X0 - 24, y: YB, class: `${P}-m`, transform: `rotate(-90 ${X0 - 24} ${YB})` }, "Work delivered →"),
      tx(X1 + 20, YB + 40, `${P}-m`, "Time →", "end"),
      ties, list, carLine, railLine, xo,
      rv(T_DEP + 400, tx(1170, 470, `${P}-lab ${P}-bl`, "Cargo: PRs and fixes", "end"),
        tx(1170, 502, `${P}-sub`, "shipped on schedule", "end")),
      // wait until the locomotive has cleared the label's spot before naming the crossover
      rv(T_X + 600, tx(px(U_X) - 30, pyCar(U_X) - 34, `${P}-lab`, "Train passes the car", "end")),
      ahead, carEl, trainEl, carLab, trLab);

    const close = s("g", { class: `${P}-rv`, "data-at": CLOSE_AT },
      s("text", { x: 200, y: 990, class: `${P}-q` }, "Invest in the rails. ",
        s("tspan", { class: `${P}-qe` }, "The payoff is steady, massive efficiency.")));
    const tag = tx(1856, 66, `${P}-m`, "Conceptual curves, not a measurement", "end");

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      chart, close, tag);
    const root = frame(`u-process ${P}`, eyebrow("The Steady Factory"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Automation is a freight train, ", h("span", { class: "u-em" }, "not a race car.")),
      h("p", { class: `${P}-lede` }, "Setup feels slow. ", h("span", { class: `${P}-l2` }, "Then the train pulls away.")),
      svg);
    const slideEl = root.firstChild;
    const lede2 = root.querySelector(`.${P}-l2`);
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];
    const N = 120;
    const pts = (f, u) => {
      const n = Math.max(2, Math.ceil(N * u) + 1);
      return Array.from({ length: n }, (_, i) => {
      const v = u * i / (n - 1);
      return `${px(v).toFixed(1)},${f(v).toFixed(1)}`;
      }).join(" ");
    };

    let now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      const live = !settled && !window.CracktroDeck.reducedMotion();
      rvEls.forEach(gEl => gEl.classList.toggle("on", el >= +gEl.dataset.at));
      const g = Math.min(T_END, el), u = clamp(g / T_END);
      // the railway curve: flat while rails are laid, then a steep climb; the car climbs at one steady slope
      carLine.setAttribute("points", pts(pyCar, u));
      railLine.setAttribute("points", u <= US ? `${X0},${YB} ${px(u).toFixed(1)},${YB}`
        : `${X0},${YB} ${XS.toFixed(1)},${YB} ${px(u).toFixed(1)},${pyTrain(u).toFixed(1)}`);
      ties.forEach((t, i) => t.classList.toggle("on", px(u) >= TIES[i]));
      const cx = px(u), cy = pyCar(u);
      carEl.setAttribute("transform", `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${(-carDeg).toFixed(2)})`);
      speed.forEach(l => l.classList.toggle("on", live && g < T_END));
      // labels swap sides at the crossover so each stays clear of the other vehicle and the rails
      const passed = g >= T_X;
      carLab.setAttribute("transform", `translate(${Math.max(X0 + 16, cx - 70).toFixed(1)} ${(passed ? cy + 46 : cy - 96).toFixed(1)})`);
      carSub.textContent = g < T_DEP ? "Instant start" : "One driver, same effort every trip";
      const dep = g >= T_DEP;
      trainEl.classList.toggle("on", dep);
      if (dep) {
        const parts = [loco, ...wagons];
        parts.forEach((p, i) => {
          const d = i === 0 ? 0 : 76 + GAP + (i - 1) * (WAG + GAP);
          const [x, y, a] = along(u, d);
          p.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-a).toFixed(2)})`);
        });
      }
      const ty = pyTrain(u);
      trLab.setAttribute("transform", `translate(${(px(u) - 60).toFixed(1)} ${(passed ? ty - 110 : YB + 48).toFixed(1)})`);
      trLab.classList.toggle("on", dep);
      trSub.textContent = dep ? (g < T_X ? "Departs on the timetable" : "Hauls a full load every trip") : "";
      list.classList.toggle("mute", g >= T_X);
      xo.classList.toggle("on", g >= T_X);
      lede2.classList.toggle("on", g >= T_X);
    };
    const finish = () => {
      settled = true;
      slideEl.classList.add(`${P}-inst`);
      draw();
      void slideEl.offsetWidth;
      slideEl.classList.remove(`${P}-inst`);
    };
    return {
      id: "freight-not-race-cars",
      group: "steady",
      notes:
        "What: A conceptual chart, not a measurement: time across, cumulative work delivered up. A race car starts instantly and climbs at one steady slope, one driver and the same effort every trip. A freight train delivers nothing while the rails are laid (workflows, checks, permissions, safe outputs, a timetable), then departs and climbs steeply with PRs and fixes as cargo; it passes the car and pulls far ahead.\nWhy: It answers the tortoise's question: setting up a factory feels slow because the first stretch is rail-laying. That investment is what makes every later trip cheap, so the payoff is steady, massive efficiency.\nWhen: After Slow and steady wins the race. Ask why steady feels slow to start, let the chart run by itself (about twelve seconds: rails, departure, crossover, pull ahead, close), then ask: once the train runs on a timetable, what do you ship on it? Advance to Subscribe to goodness.",
      el: root,
      enter() {
        if (window.CracktroDeck.reducedMotion()) return finish();
        t0 = now = window.CracktroDeck.now();
        settled = false;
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
