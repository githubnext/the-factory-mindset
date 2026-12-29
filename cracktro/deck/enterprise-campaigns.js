window.CracktroDeck.slide({
  id: "enterprise-campaigns",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-ent";
    const LAST = 4;
    const aw = window.CracktroDeck.aw;
    const CSS = `
      .${P} .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; font-size: 60px; line-height: 1.08; text-wrap: nowrap; }
      .${P} .${P}-h .u-em { color: var(--u-green); }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-ms { font: 400 15px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-mp { fill: var(--u-purple-ink); }
      .${P} .${P}-ill { font: 400 18px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-t28 { font-size: 28px; } .${P} .${P}-t24 { font-size: 24px; } .${P} .${P}-t20 { font-size: 20px; }
      .${P} .${P}-peak { font: 400 40px/1 var(--display); letter-spacing: -0.02em; fill: var(--u-ink); }
      .${P} .${P}-pe { fill: var(--u-green); }
      .${P} .${P}-src { font: 400 15px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P}-row { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; transition: stroke-width .3s; }
      .${P}-camp.act .${P}-row { stroke-width: 4; }
      .${P}-icp { fill: var(--u-purple-ink); } .${P}-ick { fill: var(--u-ink); } .${P}-icm { fill: var(--u-ink-3); }
      .${P}-pill rect { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; }
      .${P}-pill text { font: 400 14px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-purple-ink); }
      .${P}-pill.live rect { fill: var(--u-green); stroke: var(--u-green); }
      .${P}-pill.live text { fill: var(--u-canvas); }
      .${P}-pill.off { display: none; }
      .${P}-chip { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; stroke-dasharray: 6 5; }
      .${P}-wedge { fill: none; stroke: var(--u-purple); stroke-opacity: .1; }
      .${P} .${P}-halo { stroke: var(--u-canvas); stroke-width: 6px; paint-order: stroke; stroke-linejoin: round; }
      .${P}-wall { fill: none; stroke: var(--u-ink); stroke-width: 18; }
      .${P}-tick { stroke: var(--u-ink-3); stroke-width: 3; }
      .${P}-tick.on { stroke: var(--u-purple); stroke-width: 4; }
      .${P}-weld { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
      .${P}-hub { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
      .${P}-spoke { stroke: var(--u-purple); stroke-width: 3; fill: none; }
      .${P}-spoke.done { stroke: var(--u-green); }
      .${P}-node .${P}-disc { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2.5; transition: fill .3s, stroke .3s; }
      .${P}-node text { font: 400 24px/1 var(--sans); fill: var(--u-ink-2); stroke: var(--u-canvas); stroke-width: 5px; paint-order: stroke; transition: fill .3s, stroke .3s; }
      .${P}-node .${P}-pip { fill: none; stroke: var(--u-ink-3); stroke-width: 1.5; }
      .${P}-node.work .${P}-disc { stroke: var(--u-purple); stroke-width: 5; }
      .${P}-node.done .${P}-disc { fill: var(--u-green); stroke: var(--u-green); }
      .${P}-node.done text { fill: var(--u-canvas); stroke: var(--u-green); }
      .${P}-node.done .${P}-pip { stroke: var(--u-canvas); }
      .${P}-node .${P}-pip.on { fill: var(--u-canvas); }
      .${P}-node.out .${P}-disc { stroke: var(--u-muted); stroke-dasharray: 7 6; }
      .${P}-node.out text { fill: var(--u-ink-3); }
      .${P}-dot { fill: var(--u-purple); }
      .${P}-hide { display: none; }
      .${P}-rv { opacity: 0; transition: opacity .35s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor, g) => s("text", { x, y, class: cls, "text-anchor": anchor || null, "data-g": g ?? null }, text);
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": Math.round(at) }, ...kids);
    const STAGES = ["review", "limited live", "scheduled live"];
    const GATES = [15, 45, 165];
    const COUNTS = [1, 3, 11];

    // ----- left: the campaigns that live in the control repo -----
    const CAMPS = [
      { name: "Compliance", ic: "file" },
      { name: "Security", ic: "shieldCheck" },
      { name: "Quality", ic: "star" },
    ];
    const CMP = 0, SEC = 1, QUA = 2;
    const ROW = { x: 64, y0: 356, w: 660, h: 74, dy: 88 };
    const campEls = CAMPS.map((c, i) => {
      c.y = ROW.y0 + i * ROW.dy;
      c.pill = s("g", { class: `${P}-pill off` },
        s("rect", { x: ROW.x + ROW.w - 196, y: c.y + 21, width: 180, height: 32, rx: 16 }),
        c.pillText = tx(ROW.x + ROW.w - 106, c.y + 42, "", "", "middle"));
      c.tally = tx(ROW.x + 72, c.y + 60, `${P}-ms`, "");
      c.g = s("g", { class: `${P}-camp` },
        s("rect", { x: ROW.x, y: c.y, width: ROW.w, height: ROW.h, rx: 10, class: `${P}-row` }),
        icon(c.ic, ROW.x + 38, c.y + ROW.h / 2, 30, `${P}-icp`),
        tx(ROW.x + 72, c.y + 34, `${P}-t28`, c.name),
        c.tally, c.pill);
      return c.g;
    });
    const left = rv(0, 0,
      tx(64, 300, `${P}-ill`, "Illustrative · simulated rollout"),
      tx(64, 336, `${P}-m`, "Centralized campaigns · control repo (gh cao)"),
      ...campEls);
    const chip = rv(1, 0,
      s("rect", { x: 64, y: 634, width: ROW.w, height: 76, rx: 10, class: `${P}-chip` }),
      tx(84, 663, `${P}-ms ${P}-mp`, "Worker prompt · one repo, one mission"),
      tx(84, 696, `${P}-t24`, "\u201cAudit this repo. File one issue.\u201d"));

    // ----- right: control repo hub, one gate wall, twelve repos on a ring -----
    const C = { x: 1330, y: 600 }, HUB = 76, WALL = 172, RING = 290, NODE = 34;
    // the lit sector is one thick arc stroke spanning hub to just past the repo ring
    const BAND = (HUB + RING + NODE + 14) / 2, BAND_W = RING + NODE + 14 - HUB;
    const pt = (deg, r) => [C.x + r * Math.cos(deg * Math.PI / 180), C.y + r * Math.sin(deg * Math.PI / 180)];
    const f = v => v.toFixed(1);
    // A points north; the others alternate outward so each gate widens symmetrically. L sits south, behind the weld.
    const OFF = [0, 30, -30, 60, -60, 90, -90, 120, -120, 150, -150, 180];
    const repos = OFF.map((o, i) => {
      const deg = -90 + o, [x, y] = pt(deg, RING);
      return { i, o: Math.abs(o), deg, x, y, letter: String.fromCharCode(65 + i), out: i === 11 };
    });
    const enrolled = repos.filter(r => !r.out);
    const ENROLLED = enrolled.length;
    repos.forEach(r => {
      r.pips = r.out ? [] : CAMPS.map((_, j) => s("rect", { x: f(r.x - 15 + j * 11), y: f(r.y + 9), width: 8, height: 7, rx: 1.5, class: `${P}-pip` }));
      r.g = s("g", { class: `${P}-node${r.out ? " out" : ""}` },
        s("rect", { x: f(r.x - NODE), y: f(r.y - NODE), width: NODE * 2, height: NODE * 2, rx: NODE, class: `${P}-disc` }),
        tx(f(r.x), f(r.y + (r.out ? 8 : 2)), "", r.letter, "middle"), ...r.pips);
      if (!r.out) {
        const [x1, y1] = pt(r.deg, HUB + 2), [x2, y2] = pt(r.deg, RING - NODE - 2);
        r.route = [x1, y1, x2, y2];
        r.spoke = s("line", { x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2), class: `${P}-spoke ${P}-hide` });
      }
    });
    const L = repos[11];
    const wedge = s("path", { class: `${P}-wedge`, "stroke-width": BAND_W });
    const wall = s("path", { class: `${P}-wall` });
    const ticks = GATES.flatMap((g, k) => [-1, 1].map(sg => {
      const [x1, y1] = pt(-90 + sg * g, WALL + 12), [x2, y2] = pt(-90 + sg * g, WALL + 28);
      return s("line", { x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2), class: `${P}-tick`, "data-g": k });
    }));
    const tickEls = [...ticks, ...GATES.map((g, k) => {
      const [x, y] = pt(-90 + g, WALL + 46);
      return tx(f(x), f(y + 5), `${P}-ms ${P}-halo`, String(COUNTS[k]), "middle", k);
    })];
    const gateStage = tx(C.x, C.y + 112, `${P}-ms ${P}-mp ${P}-halo`, "", "middle");
    const gateCount = tx(C.x, C.y + 136, `${P}-ms ${P}-halo`, "", "middle");
    const ringArt = rv(0, 0,
      wedge, ...enrolled.map(r => r.spoke), wall, ...tickEls,
      s("circle", { cx: C.x, cy: C.y + WALL, r: 24, class: `${P}-weld` }),
      icon("lock", C.x, C.y + WALL, 24, `${P}-ick`),
      s("rect", { x: C.x - HUB, y: C.y - HUB, width: HUB * 2, height: HUB * 2, rx: HUB, class: `${P}-hub` }),
      icon("repo", C.x, C.y - 30, 28, `${P}-ick`),
      tx(C.x, C.y + 8, `${P}-t20 ${P}-halo`, "Control repo", "middle"),
      tx(C.x, C.y + 32, `${P}-ms ${P}-mp ${P}-halo`, "dispatcher", "middle"),
      gateStage, gateCount,
      ...repos.map(r => r.g),
      tx(L.x, L.y + NODE + 26, `${P}-ms ${P}-halo`, "L · not enrolled · never connects", "middle"),
      tx(C.x + RING + 30, C.y - RING + 40, `${P}-ms ${P}-halo`, "12 repo factories"),
      tx(C.x + RING + 30, C.y - RING + 64, `${P}-ms ${P}-halo`, "11 enrolled"));

    const wallPath = hdeg => {
      if (hdeg < 0.5) {
        const [ax, ay] = pt(-90, WALL), [bx, by] = pt(90, WALL);
        return `M${f(ax)} ${f(ay)}A${WALL} ${WALL} 0 1 1 ${f(bx)} ${f(by)}A${WALL} ${WALL} 0 1 1 ${f(ax)} ${f(ay)}`;
      }
      const [ax, ay] = pt(-90 + hdeg, WALL), [bx, by] = pt(270 - hdeg, WALL);
      return `M${f(ax)} ${f(ay)}A${WALL} ${WALL} 0 ${360 - 2 * hdeg > 180 ? 1 : 0} 1 ${f(bx)} ${f(by)}`;
    };
    const wedgePath = hdeg => {
      if (hdeg < 0.5) return "";
      const [ax, ay] = pt(-90 - hdeg, BAND), [bx, by] = pt(-90 + hdeg, BAND);
      return `M${f(ax)} ${f(ay)}A${BAND} ${BAND} 0 ${2 * hdeg > 180 ? 1 : 0} 1 ${f(bx)} ${f(by)}`;
    };

    // ----- gate keyframes per step [ms, half-aperture deg]; step 4 replays the gates for Compliance and Quality -----
    const KF = [
      [[0, 0]],
      [[0, 0], [700, 15]],
      [[0, 15], [700, 45]],
      [[0, 45], [1000, 165]],
      [[0, 165], [500, 0], [800, 0], [1100, 15], [1700, 15], [2000, 45], [2600, 45], [3200, 165]],
    ];
    const gateAt = (k, t) => {
      const kf = KF[k];
      if (t >= kf[kf.length - 1][0]) return kf[kf.length - 1][1];
      if (t <= 0) return kf[0][1];
      for (let i = 1; i < kf.length; i++) if (t <= kf[i][0]) {
        const [t0, a] = kf[i - 1], [t1, b] = kf[i], u = (t - t0) / (t1 - t0), e = u * u * (3 - 2 * u);
        return a + (b - a) * e;
      }
      return kf[kf.length - 1][1];
    };
    const opensAt = (k, need, from) => { for (let t = from; t < 6000; t += 10) if (gateAt(k, t) >= need) return t; return 0; };

    const SPEED = 0.55, WORK = 320;
    const JOBS = [];
    const job = (step, camp, r, at) => {
      const [x1, y1, x2, y2] = r.route, len = Math.hypot(x2 - x1, y2 - y1);
      JOBS.push({ step, camp, r, at, arrive: at + len / SPEED, done: at + len / SPEED + WORK,
        dot: s("circle", { r: 9, class: `${P}-dot ${P}-hide` }) });
    };
    const stepOf = r => r.o <= GATES[0] ? 1 : r.o <= GATES[1] ? 2 : 3;
    enrolled.forEach(r => job(stepOf(r), SEC, r, opensAt(stepOf(r), r.o + 6, 0) + 80));
    enrolled.forEach(r => {
      const t = opensAt(4, r.o + 6, 800) + 60;
      job(4, CMP, r, t); job(4, QUA, r, t + 140);
    });
    const stepEnd = k => Math.max(KF[k][KF[k].length - 1][0], ...JOBS.filter(j => j.step === k).map(j => j.done)) + 300;
    const PEAK_AT = stepEnd(4) - 200;

    const peak = rv(4, PEAK_AT,
      s("text", { x: 64, y: 800, class: `${P}-peak` }, "One edit in one repo. ", s("tspan", { class: `${P}-pe` }, "No per-repo copies.")));
    const src = s("g", {},
      tx(64, 880, `${P}-src`, "Illustrative: simulated rollout, not operational data;"),
      tx(64, 904, `${P}-src`, "campaigns, repos and counts are invented."),
      tx(64, 928, `${P}-src`, "gh cao (Central Agentic Ops): GitHub Next research prototype,"),
      tx(64, 952, `${P}-src`, "interfaces may change · after gh-aw cracktro #centralized-campaigns"));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      left, chip, ringArt, ...JOBS.map(j => j.dot), peak, src);

    const root = frame(`u-process ${P}`, eyebrow("Scaling up to enterprise problems"),
      h("h2", { class: `u-h ${P}-h` }, "Change one campaign; eleven factories follow.", h("br"),
        h("span", { class: "u-em" }, "The unenrolled repo never connects.")),
      svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const STEP_END = [800, stepEnd(1), stepEnd(2), stepEnd(3), Math.max(stepEnd(4), PEAK_AT + 500)];
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
      const gate = gateAt(step, el);
      wall.setAttribute("d", wallPath(gate));
      const wp = wedgePath(gate);
      wedge.classList.toggle(`${P}-hide`, !wp);
      if (wp) wedge.setAttribute("d", wp);
      // a detent the gate has swung past sits inside the lit sector; drop it so only the edge and outer detents remain
      tickEls.forEach(t => {
        const g = GATES[+t.dataset.g];
        t.classList.toggle("on", gate >= g - 0.5);
        t.classList.toggle(`${P}-hide`, gate > g + 1);
      });
      const doneN = CAMPS.map(() => 0), active = CAMPS.map(() => false);
      const nodeSt = new Map(), launched = new Set();
      JOBS.forEach(j => {
        const t = j.step < step ? Infinity : j.step === step ? el : -Infinity;
        const done = t >= j.done, work = !done && t >= j.arrive;
        if (done) { doneN[j.camp]++; nodeSt.set(j.r, nodeSt.get(j.r) === "work" ? "work" : "done"); }
        if (work) nodeSt.set(j.r, "work");
        if (t >= j.at) launched.add(j.r);
        if (j.step === step && t >= j.at && !done) active[j.camp] = true;
        j.r.pips[j.camp].classList.toggle("on", done);
        const moving = t >= j.at && t < j.arrive;
        j.dot.classList.toggle(`${P}-hide`, !moving);
        if (moving) {
          const [x1, y1, x2, y2] = j.r.route, u = (t - j.at) * SPEED / Math.hypot(x2 - x1, y2 - y1);
          j.dot.setAttribute("cx", f(x1 + (x2 - x1) * u)); j.dot.setAttribute("cy", f(y1 + (y2 - y1) * u));
        }
      });
      enrolled.forEach(r => {
        const st = nodeSt.get(r) || "";
        const any = r.pips.some(p => p.classList.contains("on"));
        r.g.classList.toggle("work", st === "work");
        r.g.classList.toggle("done", any);
        r.spoke.classList.toggle(`${P}-hide`, !launched.has(r));
        r.spoke.classList.toggle("done", any && st !== "work");
      });
      const stageOf = h0 => h0 >= 164 ? 2 : h0 >= 44 ? 1 : h0 >= 14 ? 0 : -1;
      CAMPS.forEach((c, i) => {
        let stage;
        if (i === SEC) stage = step >= 1 ? Math.min(step, 3) - 1 : -1;
        else stage = step < 4 ? -1 : el >= 800 ? Math.max(0, stageOf(gate)) : -1;
        c.pill.classList.toggle("off", stage < 0);
        c.pill.classList.toggle("live", stage === 2);
        c.pillText.textContent = stage < 0 ? "" : STAGES[stage];
        c.tally.textContent = stage < 0 && doneN[i] === 0 ? "" : `${doneN[i]} of ${ENROLLED} enrolled repos`;
        c.g.classList.toggle("act", active[i] && !settled);
      });
      const gs = stageOf(gate);
      gateStage.textContent = gs < 0 ? "gate closed" : STAGES[gs];
      gateCount.textContent = gs < 0 ? `0 of ${ENROLLED} open` : `${COUNTS[gs]} of ${ENROLLED} open`;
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
      `Illustrative. Left: three centralized campaigns in one control repo: Compliance, Security, Quality. Right: the control repo is a hub inside a closed circular gate wall; twelve repo factories, A to L, sit on a ring outside it. L, at the bottom, is dashed: not enrolled, behind a padlocked weld. Readout: gate closed, 0 of ${ENROLLED} open.`,
      "Security enters review. The gate wall opens a narrow slot toward repo A; a purple wedge shines through it. One worker dot travels the spoke to A, which turns green. A worker prompt card reads: one repo, one mission. Audit this repo. File one issue. Tally: 1 of 11.",
      "Limited live: the slot widens to the second detent, letting workers reach B and C as well; they turn green. Tally: 3 of 11.",
      "Scheduled live: the wall retracts to a short padlocked stub at the bottom. Workers fan out to D through K; every enrolled repo is green. L stays outside, unconnected. Tally: 11 of 11.",
      `Compliance and Quality replay the same gates: the wall swings shut, then reopens through review, limited live and scheduled live while two workers reach each enrolled repo. All three pips in all ${ENROLLED} enrolled repos fill; L stays dark. Peak line: One edit in one repo. No per-repo copies.`,
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      id: "enterprise-campaigns",
      group: "scale",
      notes:
        `What: Illustrative, simulated rollout: one control repo (gh cao, Central Agentic Ops, a GitHub Next research prototype whose interfaces may change) holds centralized campaigns for compliance, security and quality. A dispatcher sends one worker per repo with a one-mission prompt through a gate that widens from review (one repo) to limited live (three) to scheduled live (all ${ENROLLED} enrolled); Compliance and Quality replay the same gates. Repo L is not enrolled and never connects. The picture simplifies: in CAO, review also routes output to a review repository instead of the target, and scheduled live normally starts with a small max_repos.\nWhy: Enterprise concerns should not be set up by hand in each repo's factory; a campaign changed once reaches every enrolled factory, with risk staged by the gates.\nWhen: Close the Scale the factory band: point at the padlock as the wall retracts, say "change it once", then ask whether gh-aw's own factory measurably ships.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
