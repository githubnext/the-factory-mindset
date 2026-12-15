window.CracktroDeck.slide({
  id: "enterprise-campaigns",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-ent";
    const LAST = 5;
    const aw = window.CracktroDeck.aw;
    const CSS = `
      .${P} .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; font-size: 64px; text-wrap: nowrap; }
      .${P} .${P}-h .u-em { color: var(--u-green); }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 196px; margin: 0; font-size: 36px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-ms { font: 400 15px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-mp { fill: var(--u-purple-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); }
      .${P} .${P}-t30 { font-size: 30px; } .${P} .${P}-t26 { font-size: 26px; } .${P} .${P}-t24 { font-size: 24px; }
      .${P} .${P}-peak { font: 400 48px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-pe { fill: var(--u-green); }
      .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P}-ctrl { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
      .${P}-row { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; transition: stroke-width .3s; }
      .${P}-camp.act .${P}-row { stroke-width: 4; }
      .${P}-icp { fill: var(--u-purple-ink); } .${P}-ick { fill: var(--u-ink); } .${P}-icm { fill: var(--u-ink-3); }
      .${P}-pill rect { fill: none; stroke: var(--u-purple); stroke-width: 2; }
      .${P}-pill text { font: 400 14px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-purple-ink); }
      .${P}-pill.live rect { fill: var(--u-green); stroke: var(--u-green); }
      .${P}-pill.live text { fill: var(--u-canvas); }
      .${P}-pill.off { display: none; }
      .${P}-chip { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; stroke-dasharray: 6 5; }
      .${P}-disp { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 3; }
      .${P}-wire { stroke: var(--u-ink-3); stroke-width: 2.5; fill: none; }
      .${P}-wp { stroke: var(--u-purple); stroke-width: 2.5; fill: none; }
      .${P}-head { fill: var(--u-ink-3); } .${P}-headp { fill: var(--u-purple); }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; }
      .${P}-card.out { stroke: var(--u-muted); stroke-dasharray: 8 6; }
      .${P} .${P}-out { fill: var(--u-ink-3); }
      .${P}-slot rect { fill: var(--u-canvas); stroke: var(--u-muted); stroke-width: 2; transition: fill .3s, stroke .3s; }
      .${P}-slot g { fill: var(--u-ink-3); transition: fill .3s; }
      .${P}-slot.work rect { stroke: var(--u-purple); stroke-width: 3; }
      .${P}-slot.work g { fill: var(--u-purple-ink); }
      .${P}-slot.done rect { fill: var(--u-green); stroke: var(--u-green); }
      .${P}-slot.done g { fill: var(--u-canvas); }
      .${P}-dot { fill: var(--u-purple); }
      .${P}-hide { display: none; }
      /* progressive reveal: a group shows from step data-k, after data-at ms */
      .${P}-rv { opacity: 0; transition: opacity .35s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": Math.round(at) }, ...kids);
    const STAGES = ["review", "limited live", "scheduled live"];

    // ----- left: the control repo and its campaigns -----
    const CTRL = { x: 64, y: 300, w: 480, h: 400 };
    const CAMPS = [
      { id: "compliance", name: "Compliance", ic: "file" },
      { id: "security", name: "Security", ic: "shieldCheck" },
      { id: "quality", name: "Quality", ic: "star" },
    ];
    const ROW = { x: 84, y0: 450, w: 440, h: 70, dy: 82 };
    CAMPS.forEach((c, i) => { c.y = ROW.y0 + i * ROW.dy; c.cy = c.y + ROW.h / 2; });
    const campEls = CAMPS.map(c => {
      c.pill = s("g", { class: `${P}-pill off` },
        s("rect", { x: ROW.x + ROW.w - 192, y: c.y + 19, width: 176, height: 32, rx: 16 }),
        c.pillText = tx(ROW.x + ROW.w - 104, c.y + 40, "", "", "middle"));
      c.tally = tx(ROW.x + 68, c.y + 57, `${P}-ms`, "");
      c.g = s("g", { class: `${P}-camp` },
        s("rect", { x: ROW.x, y: c.y, width: ROW.w, height: ROW.h, rx: 10, class: `${P}-row` }),
        icon(c.ic, ROW.x + 36, c.cy, 30, `${P}-icp`),
        tx(ROW.x + 68, c.y + 32, `${P}-t26`, c.name),
        c.tally, c.pill);
      return c.g;
    });
    const ctrl = rv(0, 0,
      s("rect", { x: CTRL.x, y: CTRL.y, width: CTRL.w, height: CTRL.h, rx: 14, class: `${P}-ctrl` }),
      icon("repo", CTRL.x + 40, CTRL.y + 46, 30, `${P}-ick`),
      tx(CTRL.x + 72, CTRL.y + 56, `${P}-t30`, "Control repo"),
      tx(CTRL.x + 72, CTRL.y + 86, `${P}-ms`, "gh cao · research prototype"),
      tx(ROW.x, CTRL.y + 132, `${P}-m`, "Centralized campaigns"),
      ...campEls);
    const chip = rv(1, 0,
      s("rect", { x: CTRL.x, y: 722, width: CTRL.w, height: 74, rx: 10, class: `${P}-chip` }),
      tx(CTRL.x + 20, 750, `${P}-ms ${P}-mp`, "Worker prompt · one repo, one mission"),
      tx(CTRL.x + 20, 782, `${P}-t24`, "\u201cAudit this repo. File one issue.\u201d"));

    // ----- right: twelve repo factories, three rows of four; the last is not enrolled -----
    const CARD = { x0: 740, w: 254, h: 110, gap: 20 };
    const ROW_TOP = [330, 500, 670];
    const BUS = ROW_TOP.map(y => y - 30);
    const OUT = 11;
    const cards = Array.from({ length: 12 }, (_, i) => {
      const c = i % 4, r = i >> 2, x = CARD.x0 + c * (CARD.w + CARD.gap), y = ROW_TOP[r];
      return { i, r, x, y, cx: x + CARD.w / 2, name: `Repo factory ${String.fromCharCode(65 + i)}`, out: i === OUT };
    });
    const ENROLLED = cards.filter(c => !c.out).length;
    const D = { x: 618, y: 470, r: 26 };
    const TRUNK = 690;
    const cardEls = cards.map(cd => {
      const kids = [s("rect", { x: cd.x, y: cd.y, width: CARD.w, height: CARD.h, rx: 12, class: `${P}-card${cd.out ? " out" : ""}` }),
        tx(cd.x + 20, cd.y + 38, `${P}-t24${cd.out ? ` ${P}-out` : ""}`, cd.name)];
      if (cd.out) kids.push(tx(cd.x + 20, cd.y + 72, `${P}-ms`, "Not enrolled"), tx(cd.x + 20, cd.y + 94, `${P}-ms`, "never connects"));
      else {
        cd.slots = CAMPS.map((c, j) => {
          const sx = cd.x + 20 + j * 76, sy = cd.y + 56;
          return s("g", { class: `${P}-slot` }, s("rect", { x: sx, y: sy, width: 64, height: 40, rx: 8 }), icon(c.ic, sx + 32, sy + 20, 24, ""));
        });
        kids.push(...cd.slots);
        cd.stub = s("line", { x1: cd.cx, y1: BUS[cd.r], x2: cd.cx, y2: cd.y - 3, class: `${P}-wire ${P}-hide`, "marker-end": `url(#${P}-ah)` });
      }
      return rv(0, 250 + cd.i * 45, ...kids);
    });
    const stubs = cards.filter(c => c.stub).map(c => c.stub);
    const gridHead = rv(0, 900, tx(CARD.x0, 820, `${P}-m`, `Repo factories · ${ENROLLED} enrolled · 1 not`));

    // ----- the dispatcher, trunk and buses (from step 1) -----
    const lastIn = r => Math.max(...cards.filter(c => c.r === r && !c.out).map(c => c.cx));
    const campWire = c => {
      const ax = CTRL.x + CTRL.w + 2, ay = c.cy, dx = D.x - ax, dy = D.y - ay, d = Math.hypot(dx, dy);
      const ex = D.x - dx / d * (D.r + 4), ey = D.y - dy / d * (D.r + 4);
      return s("line", { x1: ax, y1: ay, x2: ex.toFixed(1), y2: ey.toFixed(1), class: `${P}-wp ${P}-hide`, "marker-end": `url(#${P}-ahp)` });
    };
    CAMPS.forEach(c => { c.wire = campWire(c); });
    const net = rv(1, 0,
      s("path", { d: `M${D.x + D.r} ${D.y}H${TRUNK}M${TRUNK} ${BUS[0]}V${BUS[2]}` + BUS.map((y, r) => `M${TRUNK} ${y}H${lastIn(r)}`).join(""), class: `${P}-wire` }),
      s("circle", { cx: D.x, cy: D.y, r: D.r, class: `${P}-disp` }),
      icon("tasklist", D.x, D.y, 26, `${P}-icp`),
      tx(D.x, D.y - D.r - 38, `${P}-ms ${P}-mp`, "Dispatcher", "middle"),
      tx(D.x, D.y - D.r - 16, `${P}-ms ${P}-mp`, "ranks repos", "middle"));

    // ----- jobs: one worker per repo per campaign; the step it runs in and its launch time (ms into the step) -----
    const SPEED = 1.8, WORK = 380;
    const route = cd => [[D.x + D.r, D.y], [TRUNK, D.y], [TRUNK, BUS[cd.r]], [cd.cx, BUS[cd.r]], [cd.cx, cd.y - 4]];
    const lenOf = pts => pts.slice(1).reduce((a, p, k) => a + Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]), 0);
    const SEC = 1, CMP = 0, QUA = 2;
    const enrolled = cards.filter(c => !c.out);
    const JOBS = [];
    const job = (step, camp, cd, at) => {
      const pts = route(cd), L = lenOf(pts);
      JOBS.push({ step, camp, cd, at, pts, L, arrive: at + L / SPEED, done: at + L / SPEED + WORK,
        dot: s("circle", { r: 8, class: `${P}-dot ${P}-hide` }) });
    };
    job(1, SEC, enrolled[0], 500);
    enrolled.slice(1, 4).forEach((cd, k) => job(2, SEC, cd, 300 + k * 260));
    enrolled.slice(4).forEach((cd, k) => job(3, SEC, cd, 300 + k * 170));
    enrolled.forEach((cd, k) => { job(4, CMP, cd, 300 + k * 140); job(4, QUA, cd, 380 + k * 140); });
    const stepEnd = k => Math.max(0, ...JOBS.filter(j => j.step === k).map(j => j.done)) + 300;
    const PEAK_AT = stepEnd(4);
    const at = (pts, d) => {
      for (let k = 1; k < pts.length; k++) {
        const [ax, ay] = pts[k - 1], [bx, by] = pts[k], seg = Math.hypot(bx - ax, by - ay);
        if (d <= seg) return [ax + (bx - ax) * d / seg, ay + (by - ay) * d / seg];
        d -= seg;
      }
      return pts[pts.length - 1];
    };

    const peak = rv(4, PEAK_AT,
      s("text", { x: 64, y: 880, class: `${P}-peak` }, "Change a campaign once. ", s("tspan", { class: `${P}-pe` }, `${ENROLLED} repo factories follow.`)));
    const src = s("g", {},
      tx(64, 932, `${P}-src`, "Simulated rollout, not operational data · campaigns and repos are invented"),
      tx(64, 958, `${P}-src`, "gh cao (Central Agentic Ops) is a GitHub Next research prototype; interfaces may change · after gh-aw cracktro #centralized-campaigns, #dispatcher-and-worker"));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {},
        s("marker", { id: `${P}-ah`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
          s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` })),
        s("marker", { id: `${P}-ahp`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
          s("path", { d: "M0 0L10 5L0 10z", class: `${P}-headp` }))),
      gridHead, net, ...CAMPS.map(c => c.wire), ...stubs, ctrl, chip, ...cardEls, ...JOBS.map(j => j.dot), peak, src);

    const root = frame(`u-process ${P}`, eyebrow("Scaling up to enterprise problems"),
      h("h2", { class: `u-h ${P}-h` }, "Write a campaign once. ", h("span", { class: "u-em" }, "Every enrolled repo runs it.")),
      h("p", { class: `u-lede ${P}-lede` }, "Centralized campaigns. Many repositories. Less maintenance toil."),
      svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const STEP_END = [1400, stepEnd(1), stepEnd(2), stepEnd(3), PEAK_AT + 500];
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
      const state = new Map();
      const doneN = CAMPS.map(() => 0), active = CAMPS.map(() => false), launched = CAMPS.map(() => 0);
      const reached = new Set();
      JOBS.forEach(j => {
        const t = j.step < step ? Infinity : j.step === step ? el : -Infinity;
        let st = "";
        if (t >= j.done) st = "done"; else if (t >= j.arrive) st = "work";
        if (st) state.set(j.cd.slots[j.camp], st);
        if (st === "done") doneN[j.camp]++;
        if (t >= j.at) { reached.add(j.cd); launched[j.camp]++; if (j.step === step) active[j.camp] = true; }
        const moving = t >= j.at && t < j.arrive;
        j.dot.classList.toggle(`${P}-hide`, !moving);
        if (moving) { const [x, y] = at(j.pts, (t - j.at) * SPEED); j.dot.setAttribute("cx", x.toFixed(1)); j.dot.setAttribute("cy", y.toFixed(1)); }
      });
      enrolled.forEach(cd => {
        cd.stub.classList.toggle(`${P}-hide`, !reached.has(cd));
        cd.slots.forEach(g => { const st = state.get(g) || ""; g.classList.toggle("work", st === "work"); g.classList.toggle("done", st === "done"); });
      });
      CAMPS.forEach((c, i) => {
        // the security campaign is promoted one stage per step; the others follow its path in step 4
        const stage = i === SEC ? (step >= 1 ? Math.min(step, 3) - 1 : -1)
          : step < 4 ? -1 : launched[i] >= 5 ? 2 : launched[i] >= 2 ? 1 : 0;
        c.pill.classList.toggle("off", stage < 0);
        c.pill.classList.toggle("live", stage === 2);
        c.pillText.textContent = stage < 0 ? "" : STAGES[stage];
        c.tally.textContent = stage < 0 ? "" : `${doneN[i]} of ${ENROLLED} repos`;
        c.wire.classList.toggle(`${P}-hide`, stage < 0);
        c.g.classList.toggle("act", active[i] && !settled);
      });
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
      `Illustrative. Left: one control repo (gh cao, a research prototype) holding three centralized campaigns: Compliance, Security, Quality. Right: twelve repo factories, A to L, each with three empty slots, one per campaign. Repo factory L is dashed grey: not enrolled. Header: ${ENROLLED} enrolled, 1 not.`,
      "Security enters review. A dispatcher (purple) appears between the control repo and the repos, with a trunk and three buses to the repo rows. One worker, a purple dot, travels to repo factory A; its Security slot turns purple while it works, then green. A worker prompt card reads: one repo, one mission. Audit this repo. File one issue. Tally: 1 of 11 repos.",
      "Security is promoted to limited live. Three more workers travel to repo factories B, C and D, one repo each; their Security slots turn green. Tally: 4 of 11 repos.",
      "Security is promoted to scheduled live (green pill). Workers fan out to repo factories E to K, one each; every enrolled repo's Security slot turns green. The bus ends before repo factory L, which is not enrolled and never connects. Tally: 11 of 11 repos.",
      `Compliance and Quality roll out the same way, review to limited live to scheduled live, while workers fan out to all ${ENROLLED} enrolled repos. All 33 slots turn green; repo factory L stays empty. Peak line: Change a campaign once. ${ENROLLED} repo factories follow.`,
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      id: "enterprise-campaigns",
      group: "scale",
      notes:
        `What: Illustrative, simulated rollout: one control repo (gh cao, Central Agentic Ops, a GitHub Next research prototype whose interfaces may change) holds centralized campaigns for compliance, security and quality. Its dispatcher ranks repos and sends one worker per repo with a one-mission prompt; Security is promoted from review (one repo) to limited live (four) to scheduled live (all ${ENROLLED} enrolled repos), then Compliance and Quality follow. Results stay in each repo; repo factory L is not enrolled and never connects.\nWhy: Factories differ per repo, but enterprise concerns should not be set up by hand in each one; a campaign changed once reaches every enrolled factory with staged risk.\nWhen: Close the Scale the factory band here: say "change it once" as the last slots turn green, then ask whether gh-aw's own factory measurably ships.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
