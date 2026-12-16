window.CracktroDeck.slide({
  id: "tortoise-and-hare",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-tnh";
    const LAST = 4;
    // one shared race clock (ms) split across the three race steps; step 3 is the close
    const SEG = [[0, 2500], [2500, 7500], [7500, 11500]];
    const T_END = SEG[2][1];
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; }
      .${P}-lede { position: absolute; left: var(--u-mx); top: 212px; margin: 0; font-size: 40px; line-height: 1.3;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-m { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-lab { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; }
      .${P} .${P}-sub { font-size: 22px; fill: var(--u-ink-2); }
      .${P} .${P}-pk { fill: var(--u-pink-ink); } .${P} .${P}-bl { fill: var(--u-blue-ink); } .${P} .${P}-gr { fill: var(--u-green-ink); }
      .${P}-track { stroke: var(--u-muted); stroke-width: 2; }
      .${P}-trail { fill: var(--u-blue); }
      .${P}-gate { stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 6; }
      .${P}-fin { stroke: var(--u-green); stroke-width: 4; }
      .${P}-ag { fill: var(--u-canvas); stroke: var(--u-pink); stroke-width: 3; }
      .${P}-ag.rv { stroke-dasharray: 5 4; }
      .${P}-agb { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 4; }
      .${P}-ic { fill: var(--u-ink); } .${P}-icp { fill: var(--u-pink-ink); } .${P}-icg { fill: var(--u-green-ink); }
      .${P}-icb { fill: var(--u-blue-ink); }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-pink); stroke-width: 2; }
      .${P}-slot { fill: var(--u-muted); }
      .${P}-ani { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; stroke-linejoin: round; }
      .${P}-eye { fill: var(--u-ink-3); }
      .${P} .${P}-z { font: 400 20px/1 var(--mono); fill: var(--u-ink-3); }
      .${P} .${P}-quote { font-size: 28px; font-style: italic; fill: var(--u-ink-2); }
      .${P} .${P}-q { font: 400 48px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-q .${P}-qe { fill: var(--u-blue); }
      .${P}-x { opacity: 0; transition: opacity .3s; }
      .${P}-x.on { opacity: 1; }
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-peek { transition: opacity .6s, transform .6s cubic-bezier(.2,.9,.2,1); transform: translateY(16px); }
      .${P}-peek.on { transform: none; }
      .${P}-race { transition: opacity .5s; }
      .${P}-race.dim { opacity: .45; }
      .${P}-swl.on.mute { opacity: .35; }
      .${P}-l2 { opacity: 0; transition: opacity .4s; }
      .${P}-l2.on { opacity: 1; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const aw = window.CracktroDeck.aw;
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);
    // swarm annotations mute once the steady agent has finished, so the eye goes to the finish
    const swl = (k, at, ...kids) => s("g", { class: `${P}-rv ${P}-swl`, "data-k": k, "data-at": at }, ...kids);
    const clamp = u => Math.max(0, Math.min(1, u));
    const ease = u => 1 - Math.pow(1 - clamp(u), 3);
    const lerp = (a, b, u) => a + (b - a) * u;

    const X0 = 300, XF = 1700, GATE = 1180;
    const SW_Y = [380, 415, 450], ST_Y = 650;

    // ----- swarm: twelve agents burst, jam at the review gate, two get reverted, one squeezes through late -----
    const N = 12, REVERTED = [3, 8], SQUEEZE = 0;
    const SW = Array.from({ length: N }, (_, i) => {
      const row = i % 3, col = Math.floor(i / 3);
      return { y: SW_Y[row], burst: 920 + ((i * 37) % 11) * 22, jam: 1158 - col * 40 - row * 6, ph: i * 1.7 };
    });
    const swarmEls = SW.map((a, i) => s("g", {},
      s("circle", { cx: 0, cy: 0, r: 17, class: `${P}-ag` }),
      icon("copilot", 0, 0, 18, `${P}-ic`)));
    const swarmPos = (i, g, live) => {
      const a = SW[i];
      let x;
      if (g <= SEG[0][1]) x = lerp(X0, a.burst, ease(g / SEG[0][1]));
      else if (g <= SEG[1][1]) x = lerp(a.burst, a.jam, ease((g - SEG[0][1]) / 1800));
      else x = a.jam;
      if (REVERTED.includes(i) && g > 4500) x = lerp(x, 700 + (i === 3 ? 0 : 44), ease((g - 4500) / 700));
      if (i === SQUEEZE && g > SEG[2][0]) x = lerp(a.jam, 1330, ease((g - SEG[2][0]) / (T_END - SEG[2][0])));
      // thrash: agents stuck before the gate jitter in place
      const stuck = g > SEG[0][1] + 1200 && !(REVERTED.includes(i) && g > 4500) && !(i === SQUEEZE && g > SEG[2][0]);
      const j = live && stuck ? Math.sin(g / 90 + a.ph) * 4 : 0;
      return [x + j, a.y + (live && stuck ? Math.cos(g / 110 + a.ph) * 3 : 0)];
    };
    // reviews pile up behind the gate: one card every 600 ms from 1.5 s, capped at seven
    const PILE = 7;
    const pileCards = Array.from({ length: PILE }, (_, i) => s("g", { class: `${P}-x` },
      s("rect", { x: 1200, y: 452 - i * 22, width: 84, height: 18, rx: 4, class: `${P}-card` }),
      icon("pr", 1214, 461 - i * 22, 12, `${P}-icp`),
      s("rect", { x: 1226, y: 459 - i * 22, width: 46, height: 4, rx: 2, class: `${P}-slot` })));
    const pileAt = i => 1500 + i * 600;
    // conflicts: sparks between jammed agents
    const SPARKS = [[1100, 397, 3500], [1060, 432, 4200], [1130, 432, 5200], [1020, 397, 6200]];
    const sparks = SPARKS.map(([x, y]) => s("g", { class: `${P}-x` }, icon("xCircle", x, y, 20, `${P}-icp`)));

    // merged rows: the swarm merges in a burst, then two of those merges are reverted; the steady agent merges on a beat
    const SW_MERGE = [600, 1100, 1600, 2100, 10200], SW_REVERT = { 1: 4500, 3: 4700 };
    const ST_MERGE = Array.from({ length: 10 }, (_, i) => 1150 * (i + 1) - 50);
    const mergeRow = (y, times, cls) => times.map((_, i) => {
      const x = X0 + 16 + i * 40;
      const m = s("g", { class: `${P}-x` }, icon("merge", x, y, 24, cls));
      const r = s("g", { class: `${P}-x` }, icon("xCircle", x, y, 24, `${P}-icp`));
      return { m, r, slot: s("circle", { cx: x, cy: y, r: 3, class: `${P}-slot` }) };
    });
    const swRow = mergeRow(540, SW_MERGE, `${P}-icg`);
    const stRow = mergeRow(770, ST_MERGE, `${P}-icg`);

    // steady agent
    const stX = g => lerp(X0, XF, clamp(g / T_END));
    const trail = s("rect", { x: X0, y: ST_Y - 4, width: 0, height: 8, rx: 4, class: `${P}-trail` });
    const steady = s("g", {},
      s("circle", { cx: 0, cy: 0, r: 22, class: `${P}-agb` }),
      icon("copilot", 0, 0, 22, `${P}-icb`));
    const FIN_AT = 3800;
    const T_GATE = T_END * (GATE - X0) / (XF - X0);

    // peekaboo: a plain sleeping hare by the jam, a plain tortoise at the finish (simple shapes, not mascots)
    const hare = s("g", { class: `${P}-rv ${P}-peek`, "data-k": 2, "data-at": 1200 },
      s("g", { transform: "translate(880 352)" },
        s("ellipse", { cx: 0, cy: 0, rx: 34, ry: 15, class: `${P}-ani` }),
        s("ellipse", { cx: 22, cy: -24, rx: 20, ry: 5, transform: "rotate(-14 22 -24)", class: `${P}-ani` }),
        s("ellipse", { cx: 16, cy: -18, rx: 18, ry: 5, transform: "rotate(-26 16 -18)", class: `${P}-ani` }),
        s("circle", { cx: 34, cy: -6, r: 12, class: `${P}-ani` }),
        s("circle", { cx: -35, cy: -4, r: 6, class: `${P}-ani` }),
        s("path", { d: "M36 -7 q4 3 8 0", fill: "none", class: `${P}-ani` }),
        tx(-40, -26, `${P}-z`, "z z")));
    const tortoise = s("g", { class: `${P}-rv ${P}-peek`, "data-k": 2, "data-at": 3600 },
      s("g", { transform: "translate(1790 666)" },
        s("ellipse", { cx: -18, cy: 2, rx: 7, ry: 5, class: `${P}-ani` }),
        s("ellipse", { cx: 16, cy: 2, rx: 7, ry: 5, class: `${P}-ani` }),
        s("circle", { cx: 40, cy: -10, r: 9, class: `${P}-ani` }),
        s("path", { d: "M-34 0 A34 26 0 0 1 34 0 Z", class: `${P}-ani` }),
        s("path", { d: "M-18 0 A18 14 0 0 1 18 0", fill: "none", class: `${P}-ani` }),
        s("circle", { cx: 43, cy: -12, r: 1.8, class: `${P}-eye` })));

    const race = s("g", { class: `${P}-race` },
      // lanes
      tx(64, 392, `${P}-lab ${P}-pk`, "Swarm"),
      tx(64, 424, `${P}-sub`, "Many agents at once"),
      tx(64, 662, `${P}-lab ${P}-bl`, "Steady agent"),
      tx(64, 694, `${P}-sub`, "One pace you manage"),
      tx(64, 546, `${P}-m`, "Merged"),
      tx(64, 776, `${P}-m`, "Merged"),
      s("line", { x1: X0, y1: 415, x2: XF, y2: 415, class: `${P}-track` }),
      s("line", { x1: X0, y1: ST_Y, x2: XF, y2: ST_Y, class: `${P}-track` }),
      trail,
      // review gate shared by both lanes, finish line
      s("line", { x1: GATE, y1: 360, x2: GATE, y2: 470, class: `${P}-gate` }),
      s("line", { x1: GATE, y1: 610, x2: GATE, y2: 690, class: `${P}-gate` }),
      tx(GATE - 10, 356, `${P}-m`, "Review", "end"),
      tx(GATE - 10, 606, `${P}-m`, "Review", "end"),
      s("line", { x1: XF, y1: 350, x2: XF, y2: 700, class: `${P}-fin` }),
      tx(XF, 336, `${P}-m ${P}-gr`, "Finish", "middle"),
      [...swRow, ...stRow].map(r => r.slot),
      swRow.map(r => [r.m, r.r]), stRow.map(r => r.m),
      pileCards, sparks,
      // step 0: the burst
      s("g", { class: `${P}-rv`, "data-k": 0, "data-at": 700, "data-until": 0 }, tx(1100, 336, `${P}-lab ${P}-pk`, "Fast start", "end")),
      // step 1: the stall
      swl(1, 1400, tx(1300, 320, `${P}-m ${P}-pk`, "Reviews pile up")),
      s("g", { class: `${P}-rv`, "data-k": 1, "data-at": 1700, "data-until": 1 }, tx(1080, 494, `${P}-m ${P}-pk`, "Conflicts", "middle")),
      swl(1, 2400, tx(722, 352, `${P}-m ${P}-pk`, "Reverted", "middle")),
      swl(1, 3600, icon("person", 1222, 488, 22, `${P}-icp`), tx(1242, 494, `${P}-m ${P}-pk`, "Needs rescue")),
      rv(1, T_GATE - SEG[1][0], icon("check", GATE, 590, 22, `${P}-icg`), tx(GATE + 18, 724, `${P}-m ${P}-gr`, "Small PR, quick skim", "middle")),
      // step 2: steady finishes, swarm still stuck
      rv(2, FIN_AT, tx(XF, 724, `${P}-lab ${P}-gr`, "Finished first", "middle")),
      rv(2, FIN_AT, tx(1080, 500, `${P}-lab ${P}-pk`, "Still stuck", "middle")),
      hare, tortoise,
      swarmEls, steady);

    const quote = s("g", { class: `${P}-rv ${P}-peek`, "data-k": 2, "data-at": 2200 },
      tx(1856, 836, `${P}-quote`, "« Rien ne sert de courir ; il faut partir à point. »", "end"),
      tx(1856, 866, `${P}-m`, "La Fontaine, Le Lièvre et la Tortue", "end"));
    const close = rv(3, 0,
      s("text", { x: 200, y: 940, class: `${P}-q` }, "A factory pays off by being ",
        s("tspan", { class: `${P}-qe` }, "reliable, predictable, manageable.")));
    const tag = tx(1856, 66, `${P}-m`, "Conceptual race, not a measurement", "end");

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      race, quote, close, tag);
    const root = frame(`u-process ${P}`, eyebrow("The Steady Factory"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, "Slow and steady ", h("span", { class: "u-em" }, "wins the race.")),
      h("p", { class: `${P}-lede` }, "A swarm sprints. ", h("span", { class: `${P}-l2` }, "Then it hits review.")),
      svg);
    const slideEl = root.firstChild;
    const lede2 = root.querySelector(`.${P}-l2`);
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      const live = !settled && !window.CracktroDeck.reducedMotion();
      rvEls.forEach(gEl => {
        const k = +gEl.dataset.k;
        const until = gEl.dataset.until == null ? Infinity : +gEl.dataset.until;
        gEl.classList.toggle("on", step <= until && (k < step || (k === step && el >= +gEl.dataset.at)));
      });
      const seg = SEG[Math.min(step, 2)];
      const g = step >= 3 ? T_END : Math.min(seg[1], seg[0] + el);
      SW.forEach((_, i) => {
        const [x, y] = swarmPos(i, g, live);
        swarmEls[i].setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        swarmEls[i].firstChild.classList.toggle("rv", REVERTED.includes(i) && g > 4500);
      });
      pileCards.forEach((c, i) => c.classList.toggle("on", g >= pileAt(i)));
      sparks.forEach((c, i) => c.classList.toggle("on", g >= SPARKS[i][2]));
      swRow.forEach((r, i) => {
        const merged = g >= SW_MERGE[i], reverted = SW_REVERT[i] != null && g >= SW_REVERT[i];
        r.m.classList.toggle("on", merged && !reverted);
        r.r.classList.toggle("on", reverted);
      });
      stRow.forEach((r, i) => r.m.classList.toggle("on", g >= ST_MERGE[i]));
      const sx = stX(g);
      steady.setAttribute("transform", `translate(${sx.toFixed(1)} ${ST_Y})`);
      trail.setAttribute("width", Math.max(0, sx - X0).toFixed(1));
      race.classList.toggle("dim", step >= 3);
      lede2.classList.toggle("on", step >= 1);
      const fin = step > 2 || (step === 2 && el >= FIN_AT);
      root.querySelectorAll(`.${P}-swl`).forEach(gEl => gEl.classList.toggle("mute", fin));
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
      "The burst. On the top lane a swarm of twelve pink agents launches at once and races far ahead, merging a quick handful of pull requests. On the bottom lane one blue steady agent sets off at a constant pace.",
      "The stall. The swarm jams at the review gate: pull requests pile up waiting for review, conflict marks flash between agents, two agents are pushed back and two of their merges turn into reverts, and one needs a human rescue. The steady agent keeps the same pace, merges on a regular beat and passes review with a small pull request and a quick skim.",
      "The finish. The steady agent crosses the finish line first, with a row of evenly spaced merges, while the swarm is still stuck at the gate and only one agent squeezes through. A small sleeping hare peeks out by the jam and a small tortoise at the finish, with La Fontaine's line: Rien ne sert de courir; il faut partir à point. There's no use running; you have to set off on time.",
      "The close: A factory pays off by being reliable, predictable, manageable.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    const STEP_END = [SEG[0][1] - SEG[0][0] + 400, SEG[1][1] - SEG[1][0] + 400, SEG[2][1] - SEG[2][0] + 600, 400];
    return {
      id: "tortoise-and-hare",
      group: "steady",
      notes:
        "What: A conceptual race, not a measurement. A swarm of agents bursts ahead, then stalls at review: pull requests pile up, agents conflict, merges get reverted and someone has to rescue it. One steady agent keeps a constant pace, merges on a beat and finishes first. The hare and tortoise peek in with La Fontaine: Rien ne sert de courir; il faut partir à point.\nWhy: Trusted checks make a skim possible, not a swarm safe. Throughput is what lands and stays merged, and a factory pays off by being reliable, predictable and manageable, not by bursts you must babysit.\nWhen: After Trust your process, opening The Steady Factory band. Ask who has cleaned up after a burst of agent PRs, press through burst, stall and finish, land the close, then ask: if steady wins, why does setting it up feel so slow? Advance to the freight train.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
