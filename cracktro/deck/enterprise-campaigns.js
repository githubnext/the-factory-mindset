window.CracktroDeck.slide({
  id: "enterprise-campaigns",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame, uid, url }) => {
    const P = "s-ent";
    const LAST = 4;
    const aw = window.CracktroDeck.aw;
    const CSS = `
      .${P} .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; font-size: 60px; line-height: 1.08; text-wrap: nowrap; }
      .${P} .${P}-h .u-em { color: var(--u-green); }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-t30 { font-size: 30px; } .${P} .${P}-t36 { font-size: 36px; } .${P} .${P}-t42 { font-size: 42px; }
      .${P} .${P}-soft { fill: var(--u-ink-2); }
      .${P} .${P}-ill { font-size: 26px; fill: var(--u-ink-2); }
      .${P} .${P}-peak { font: 400 44px/1 var(--display); letter-spacing: -0.02em; }
      .${P} .${P}-pe, .${P} .${P}-num.full { fill: var(--u-green-ink); }
      .${P} .${P}-num { font: 400 128px/1 var(--display); letter-spacing: -0.03em; }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 5; }
      .${P}-edit { fill: var(--u-purple); }
      .${P} .${P}-edittext { font-size: 42px; fill: var(--u-canvas); }
      .${P}-icp { fill: var(--u-purple-ink); } .${P}-ick { fill: var(--u-ink); } .${P}-icl { fill: var(--u-canvas); }
      .${P}-minor { fill: var(--u-ink-3); }
      .${P}-minor text { fill: var(--u-ink-2); }
      .${P}-minor.act { fill: var(--u-purple-ink); } .${P}-minor.act text { fill: var(--u-purple-ink); }
      .${P}-wedge { fill: none; stroke: var(--u-purple); stroke-opacity: .12; }
      .${P}-pulse { fill: none; stroke: var(--u-purple); stroke-width: 14; }
      .${P}-wall { fill: none; stroke: var(--u-ink); stroke-width: 28; }
      .${P}-slab { stroke: var(--u-ink); stroke-width: 6; }
      .${P}-stripe { stroke: var(--u-ink); stroke-width: 18; }
      .${P}-badge { fill: var(--u-ink); stroke: var(--u-canvas); stroke-width: 6; }
      .${P}-hub { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 7; }
      .${P}-spoke { stroke: var(--u-purple); stroke-width: 5; fill: none; }
      .${P}-spoke.done { stroke: var(--u-green); }
      .${P}-node .${P}-disc { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 4; transition: fill .3s, stroke .3s; }
      .${P}-node text { font-size: 38px; fill: var(--u-ink-2); transition: fill .3s; }
      .${P}-node.done .${P}-disc { fill: var(--u-green); stroke: var(--u-green); }
      .${P}-node.done text { fill: var(--u-canvas); }
      .${P}-node.work .${P}-disc { stroke: var(--u-purple); stroke-width: 9; }
      .${P}-node.out .${P}-disc { stroke-dasharray: 9 8; }
      .${P}-dot { fill: var(--u-purple); stroke: var(--u-canvas); stroke-width: 4; }
      .${P}-hide { display: none; }
      .${P}-rv { opacity: 0; transition: opacity .35s; }
      .${P}-rv.on { opacity: 1; }
      .still .${P}-rv, .still .${P}-node .${P}-disc, .still .${P}-node text { transition: none !important; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor, g) => s("text", { x, y, class: cls, "text-anchor": anchor || null, "data-g": g ?? null }, text);
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": Math.round(at) }, ...kids);
    const STAGES = ["Review", "Limited live", "Scheduled live"];
    const GATES = [15, 45, 165];
    const COUNTS = [1, 3, 11];

    // ----- left: the one edited campaign; its two siblings stay small -----
    const CMP = 0, SEC = 1, QUA = 2;
    const minor = (x, ic, name) => s("g", { class: `${P}-minor` }, aw.icon(ic, x + 20, 630, 40, null), tx(x + 54, 641, `${P}-t30`, name));
    const minors = [[CMP, minor(64, "file", "Compliance")], [QUA, minor(320, "star", "Quality")]];
    const left = rv(0, 0,
      tx(64, 324, `${P}-t30 ${P}-soft`, "In one control repo"),
      s("rect", { x: 67, y: 350, width: 620, height: 230, rx: 14, class: `${P}-card` }),
      icon("shieldCheck", 122, 404, 56, `${P}-icp`),
      tx(168, 419, `${P}-t42`, "Security campaign"),
      tx(94, 484, `${P}-t42 ${P}-soft`, "Audit this repo."),
      ...minors.map(m => m[1]));
    const edit = rv(1, 0,
      s("rect", { x: 82, y: 506, width: 590, height: 60, rx: 8, class: `${P}-edit` }),
      tx(94, 551, `${P}-edittext`, "+ File one issue."));
    const num = tx(64, 806, `${P}-num`, "");
    const stageText = tx(500, 806, `${P}-t42`, "");
    const counter = rv(0, 0, num, tx(500, 754, `${P}-t30 ${P}-soft`, "repos reached"), stageText);

    // ----- right: control repo hub, one gate wall, twelve repos on a ring -----
    const C = { x: 1360, y: 612 }, HUB = 92, WALL = 188, RING = 305, NODE = 44;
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
      r.g = s("g", { class: `${P}-node${r.out ? " out" : ""}` },
        s("circle", { cx: f(r.x), cy: f(r.y), r: NODE, class: `${P}-disc` }),
        tx(f(r.x), f(r.y + 13), "", r.letter, "middle"));
      if (!r.out) {
        const [x1, y1] = pt(r.deg, HUB + 2), [x2, y2] = pt(r.deg, RING - NODE - 2);
        r.route = [x1, y1, x2, y2];
        r.spoke = s("line", { x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2), class: `${P}-spoke ${P}-hide` });
      }
    });
    const L = repos[11];
    const wedge = s("path", { class: `${P}-wedge`, "stroke-width": BAND_W });
    const wall = s("path", { class: `${P}-wall` });
    const pulse = s("circle", { cx: C.x, cy: C.y, class: `${P}-pulse ${P}-hide` });
    // a heavy striped barrier stands between the hub and the repo that is not enrolled
    const BAR = { x: C.x - 88, y: C.y + 164, w: 176, h: 72 }, stripes = uid("entbar");
    const barrier = s("g", {},
      s("defs", {}, s("clipPath", { id: stripes }, s("rect", { x: BAR.x, y: BAR.y, width: BAR.w, height: BAR.h }))),
      s("rect", { x: BAR.x, y: BAR.y, width: BAR.w, height: BAR.h, fill: "var(--u-canvas)" }),
      s("g", { "clip-path": url("entbar") }, ...Array.from({ length: 8 }, (_, i) =>
        s("line", { x1: BAR.x - 60 + i * 38, y1: BAR.y + BAR.h + 6, x2: BAR.x + 16 + i * 38, y2: BAR.y - 6, class: `${P}-stripe` }))),
      s("rect", { x: BAR.x, y: BAR.y, width: BAR.w, height: BAR.h, fill: "none", class: `${P}-slab` }),
      s("circle", { cx: C.x, cy: BAR.y + BAR.h / 2, r: 38, class: `${P}-badge` }),
      icon("lock", C.x, BAR.y + BAR.h / 2, 40, `${P}-icl`));
    const ringArt = rv(0, 0,
      wedge, ...enrolled.map(r => r.spoke), pulse, wall, barrier,
      s("circle", { cx: C.x, cy: C.y, r: HUB, class: `${P}-hub` }),
      icon("repo", C.x, C.y - 36, 48, `${P}-ick`),
      tx(C.x, C.y + 24, `${P}-t30`, "Control", "middle"), tx(C.x, C.y + 60, `${P}-t30`, "repo", "middle"),
      ...repos.map(r => r.g),
      tx(L.x, L.y + NODE + 36, `${P}-t30`, "Not enrolled", "middle"));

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
        dot: s("circle", { r: 15, class: `${P}-dot ${P}-hide` }) });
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
      s("text", { x: 210, y: 892, class: `${P}-peak` }, "One edit in one repo. ", s("tspan", { class: `${P}-pe` }, "No per-repo copies.")));
    const src = tx(210, 958, `${P}-ill`, "ILLUSTRATIVE · simulated rollout, invented counts");

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      left, edit, counter, ringArt, ...JOBS.map(j => j.dot), peak, src);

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
      // each edit rings out from the hub to the gate before the workers leave
      const ringing = step >= 1 && step <= 3 && el < 700;
      pulse.classList.toggle(`${P}-hide`, !ringing);
      if (ringing) {
        const u = Math.max(0, el) / 700;
        pulse.setAttribute("r", f(HUB + (WALL - HUB) * u));
        pulse.setAttribute("opacity", f(1 - u * .6));
      }
      const reached = new Set(), active = [false, false, false];
      const nodeSt = new Map(), launched = new Set();
      JOBS.forEach(j => {
        const t = j.step < step ? Infinity : j.step === step ? el : -Infinity;
        const done = t >= j.done, work = !done && t >= j.arrive;
        if (done) { reached.add(j.r); nodeSt.set(j.r, nodeSt.get(j.r) === "work" ? "work" : "done"); }
        if (work) nodeSt.set(j.r, "work");
        if (t >= j.at) launched.add(j.r);
        if (j.step === step && t >= j.at && !done) active[j.camp] = true;
        const moving = t >= j.at && t < j.arrive;
        j.dot.classList.toggle(`${P}-hide`, !moving);
        if (moving) {
          const [x1, y1, x2, y2] = j.r.route, u = (t - j.at) * SPEED / Math.hypot(x2 - x1, y2 - y1);
          j.dot.setAttribute("cx", f(x1 + (x2 - x1) * u)); j.dot.setAttribute("cy", f(y1 + (y2 - y1) * u));
        }
      });
      enrolled.forEach(r => {
        const st = nodeSt.get(r) || "";
        const any = reached.has(r);
        r.g.classList.toggle("work", st === "work");
        r.g.classList.toggle("done", any);
        r.spoke.classList.toggle(`${P}-hide`, !launched.has(r));
        r.spoke.classList.toggle("done", any && st !== "work");
      });
      minors.forEach(([c, g]) => g.classList.toggle("act", step === 4 && (settled || active[c] || el >= 800)));
      num.textContent = `${reached.size} of ${ENROLLED}`;
      num.classList.toggle("full", reached.size === ENROLLED);
      stageText.textContent = step === 0 ? "Gate closed" : STAGES[Math.min(step, 3) - 1];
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
      "Illustrative. Left: one control repo holds a Security campaign card, with Compliance and Quality as small icons below. Right: the control repo is a hub inside a closed circular gate; twelve repos, A to L, stand in a ring outside it. L, at the bottom, is not enrolled: a heavy striped barrier with a padlock stands in front of it. Counter: 0 of 11 repos reached, gate closed.",
      "Security gets one edited line, File one issue, and enters review. A pulse rings out from the control repo, the gate opens a narrow slot and one worker travels to repo A, which turns green. Counter: 1 of 11.",
      "Limited live: the gate opens wider and workers reach B and C. Counter: 3 of 11.",
      "Scheduled live: the gate opens all the way round to the padlocked barrier in front of L. Workers fan out to D through K and every enrolled repo is green. L is never reached. Counter: 11 of 11.",
      "Peak: Compliance and Quality pass the same gates: the wall swings shut, then opens in the same three stages while their workers reach each enrolled repo. L stays behind the barrier. Line: One edit in one repo. No per-repo copies.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      id: "enterprise-campaigns",
      group: "scale",
      notes:
        `What: Illustrative, simulated rollout: one control repo (gh cao, Central Agentic Ops, a GitHub Next research prototype whose interfaces may change) holds centralized campaigns for compliance, security and quality. A dispatcher sends one worker per repo with a one-mission prompt through a gate that widens from review (one repo) to limited live (three) to scheduled live (all ${ENROLLED} enrolled); Compliance and Quality replay the same gates. Repo L is not enrolled and never connects. The campaigns, repos and counts are invented, not operational data; after the gh-aw cracktro #centralized-campaigns slide. Campaign workers run from the control repo, each against one enrolled repo. The picture simplifies: in CAO, review also routes output to a review repository instead of the target, and scheduled live normally starts with a small max_repos.\nWhy: Enterprise concerns should not be set up by hand in each repo's factory; a campaign changed once reaches every enrolled factory, with risk staged by the gates.\nWhen: Close the Scale the factory band: point at the padlock as the wall retracts, say "change it once", then ask whether gh-aw's own factory measurably ships.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
