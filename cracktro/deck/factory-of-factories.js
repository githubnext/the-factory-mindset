window.CracktroDeck.slide({
  id: "factory-of-factories",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame, px, rule }) => {
    const P = "s-fof";
    const LAST = 5;
    const aw = window.CracktroDeck.aw;
    const CSS = `
      .${P} .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; font-size: 72px; text-wrap: nowrap; }
      .${P} .${P}-h .u-em { color: var(--u-green); }
      .${P}-prompt { position: absolute; left: var(--u-mx); top: 470px; margin: 0; white-space: nowrap;
        font: 400 64px/1.2 var(--mono); letter-spacing: 0; color: var(--u-ink);
        transition: top .6s cubic-bezier(.2,.9,.2,1), font-size .6s cubic-bezier(.2,.9,.2,1); }
      .${P}-prompt.sm { top: 232px; font-size: 32px; }
      .${P}-cmd { color: var(--u-green-ink); }
      .${P}-task { color: var(--u-blue-ink); }
      .${P}-caret { display: inline-block; width: .55em; height: 1em; margin-left: .08em; vertical-align: -.12em;
        background: var(--u-ink); }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-lb { font: 400 22px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-zoom .${P}-lb { font-size: 18px; }
      .${P} .${P}-lp { fill: var(--u-purple-ink); } .${P} .${P}-lg { fill: var(--u-green-ink); } .${P} .${P}-lbl { fill: var(--u-blue-ink); }
      .${P} .${P}-m { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-mut { font: 400 19px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-purple-ink); }
      .${P} .${P}-cnt { font: 400 24px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-ink); }
      .${P} .${P}-peak { font: 400 48px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-pe { fill: var(--u-green); }
      .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P}-disc { fill: var(--u-canvas); stroke-width: 3; }
      .${P}-dp { stroke: var(--u-purple); } .${P}-db { stroke: var(--u-blue); } .${P}-dk { stroke: var(--u-ink); }
      .${P}-icp { fill: var(--u-purple-ink); } .${P}-icb { fill: var(--u-blue-ink); } .${P}-ick { fill: var(--u-ink); }
      .${P}-ring { fill: none; stroke: var(--u-green); stroke-width: 4; }
      .${P}-wire { stroke: var(--u-ink-3); stroke-width: 2.5; fill: none; }
      .${P}-loop { stroke: var(--u-purple); stroke-width: 2.5; fill: none; stroke-dasharray: 8 6; }
      .${P}-head { fill: var(--u-ink-3); } .${P}-headp { fill: var(--u-purple); }
      /* minis: one dot per role, no labels */
      .${P}-w { stroke: var(--u-ink-3); stroke-width: 1; fill: none; }
      .${P}-wl { stroke: var(--u-purple); stroke-width: 1; fill: none; stroke-dasharray: 2 1.5; }
      .${P}-nb { fill: var(--u-blue); } .${P}-np { fill: var(--u-purple); } .${P}-nk { fill: var(--u-ink-3); }
      .${P}-nh { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 1.2; }
      .${P}-ng { fill: var(--u-green); }
      .${P}-cell { transition: opacity .4s; }
      .${P}-grid.dim .${P}-cell:not(.${P}-sel) { opacity: .4; }
      .${P}-grid.lit .${P}-cell > :not(.${P}-ng) { opacity: .2; transition: opacity .5s; }
      .${P}-grid.lit .${P}-ng { r: 5.5px; transition: r .5s; }
      .${P} .${P}-mk { fill: var(--u-ink-2); }
      .${P}-ghost { opacity: .3; }
      .${P}-hi { fill: none; stroke: var(--u-ink); stroke-width: 2.5; }
      .${P}-zl { stroke: var(--u-ink-3); stroke-width: 1.5; fill: none; }
      .${P}-panel { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; }
      .${P}-big { transition: transform .9s cubic-bezier(.6,0,.3,1), opacity .3s .7s; transform-origin: 0 0; }
      .${P}-big.fold { opacity: 0; }
      /* progressive reveal: a group shows from step data-k, after data-at ms */
      .${P}-rv { opacity: 0; transition: opacity .35s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    // ----- genomes: five genes, 4 × 4 × 2 × 2 × 2 = 128 combinations, one per copy, so no two copies are alike -----
    // rev: agent reviewers (1–4); imp: daily improvers (0–3); loop: fix loop back to the coder; tri: triage agent; eng: coder engine
    // columns: reviewers (blocks of four) × improvers 0–3; rows: engine (blocks of four) × triage × fix loop
    const ENGS = ["copilot", "claude"];
    const COLS = 16, ROWS = 8;
    const GENES = [];
    for (let row = 0; row < ROWS; row++)
      for (let col = 0; col < COLS; col++)
        GENES.push({ rev: 1 + (col >> 2), imp: col & 3, eng: ENGS[row >> 2], tri: !!(row & 2), loop: !!(row & 1) });
    const same = (a, b) => a.rev === b.rev && a.imp === b.imp && a.loop === b.loop && a.tri === b.tri && a.eng === b.eng;
    const PARENT = { rev: 2, imp: 2, loop: true, tri: false, eng: "copilot" };
    const PICK = { rev: 3, imp: 0, loop: false, tri: true, eng: "claude" };
    const PAR = GENES.findIndex(g => same(g, PARENT)), SEL = GENES.findIndex(g => same(g, PICK));

    // ----- one factory's layout, in units (about 1000 × 520) -----
    const R = 36;
    const ENG = { copilot: "Copilot", claude: "Claude" };
    const layout = g => {
      const n = [];
      const mainY = 300;
      for (let i = 0; i < g.imp; i++) n.push({ id: `i${i}`, kind: "agent", ic: "calendar", x: 110 + (i - (g.imp - 1) / 2) * 104, y: 90 });
      n.push({ id: "issue", kind: "intent", ic: "issue", x: 110, y: mainY, lb: "intent", lc: "lbl", pos: "below" });
      if (g.tri) n.push({ id: "tri", kind: "agent", ic: "tag", x: 270, y: mainY, lb: "triage agent", lc: "lp", pos: "high" });
      n.push({ id: "code", kind: "agent", ic: g.eng, x: 430, y: mainY, lb: `${ENG[g.eng]} codes`, lc: "lp", pos: "above", hollow: g.eng !== "copilot" });
      n.push({ id: "pr", kind: "work", ic: "pr", x: 590, y: mainY, lb: "pull request", pos: "below" });
      for (let j = 0; j < g.rev; j++) n.push({ id: `r${j}`, kind: "agent", ic: "shieldCheck", x: 750, y: mainY + (j - (g.rev - 1) / 2) * 95 });
      n.push({ id: "merge", kind: "person", x: 950, y: mainY, lb: "person merges", lc: "lg", pos: "below" });
      const by = Object.fromEntries(n.map(o => [o.id, o]));
      const e = [];
      for (let i = 0; i < g.imp; i++) e.push([`i${i}`, "issue"]);
      if (g.tri) e.push(["issue", "tri"], ["tri", "code"]); else e.push(["issue", "code"]);
      e.push(["code", "pr"]);
      for (let j = 0; j < g.rev; j++) e.push(["pr", `r${j}`], [`r${j}`, "merge"]);
      return { n, by, e, loop: g.loop ? [`r${g.rev - 1}`, "code"] : null };
    };
    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const clipId = `${P}-clip`;
    // a full-size render (step 1, close-up): discs with icons, labelled; returns its parts with reveal order
    const render = (g, ox, oy, sc, mark, lbl = {}) => {
      const L = layout(g);
      const X = x => ox + x * sc, Y = y => oy + y * sc, r = R * Math.max(sc, 0.8);
      const parts = [];
      const wire = ([a, b], i) => {
        const A = L.by[a], B = L.by[b];
        const ax = X(A.x), ay = Y(A.y), bx = X(B.x), by = Y(B.y);
        const d = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / d, uy = (by - ay) / d;
        const ra = A.kind === "person" ? r + 6 : r + 4, rb = B.kind === "person" ? r + 8 : r + 6;
        return { order: Math.max(L.n.indexOf(A), L.n.indexOf(B)) + 0.5, el: s("line", { "data-part": `w:${a}-${b}`,
          x1: (ax + ux * ra).toFixed(1), y1: (ay + uy * ra).toFixed(1), x2: (bx - ux * rb).toFixed(1), y2: (by - uy * rb).toFixed(1),
          class: `${P}-wire`, "marker-end": `url(#${mark})` }) };
      };
      L.e.forEach((w, i) => parts.push(wire(w, i)));
      L.n.forEach((o, i) => {
        const cx = X(o.x), cy = Y(o.y);
        const kids = [];
        if (o.kind === "person") {
          kids.push(s("circle", { cx, cy, r: r + 2, class: `${P}-ring` }),
            s("image", { href: aw.avatars.mona, x: cx - r + 3, y: cy - r + 3, width: 2 * r - 6, height: 2 * r - 6, "clip-path": `url(#${clipId})`, "aria-hidden": "true" }));
        } else {
          const hue = o.kind === "agent" ? "p" : o.kind === "intent" ? "b" : "k";
          kids.push(s("circle", { cx, cy, r, class: `${P}-disc ${P}-d${hue}`, "stroke-dasharray": o.hollow ? "6 4" : null }),
            s("g", { class: `${P}-ic${hue}` }, aw.icon(o.ic, cx, cy, r * 1.05, null)));
        }
        if (o.lb) {
          const ly = o.pos === "above" ? cy - r - 16 : o.pos === "high" ? cy - r - 46 : cy + r + (o.kind === "person" ? 36 : 32);
          kids.push(tx(cx, ly, `${P}-lb ${o.lc ? `${P}-${o.lc}` : ""}`, lbl[o.id] || o.lb, "middle"));
        }
        parts.push({ order: i, el: s("g", { "data-part": `n:${o.id}` }, kids) });
      });
      const imps = L.n.filter(o => /^i\d/.test(o.id));
      if (imps.length) {
        const last = imps[imps.length - 1];
        parts.push({ order: L.n.indexOf(last) + 0.2, el: s("g", { "data-part": "lbl:imp" }, tx(X(last.x) + r + 16, Y(last.y) + 8, `${P}-lb ${P}-lp`, "daily improvers")) });
      }
      const revs = L.n.filter(o => /^r\d/.test(o.id));
      parts.push({ order: L.n.indexOf(revs[revs.length - 1]) + 0.2,
        el: tx(X(revs[0].x), Y(revs[0].y) - r - 16, `${P}-lb ${P}-lp`, lbl.rev || (revs.length > 1 ? "agent reviewers" : "agent reviewer"), "middle") });
      if (L.loop) {
        const A = L.by[L.loop[0]], B = L.by[L.loop[1]];
        const ax = X(A.x), ay = Y(A.y) + r + 4, bx = X(B.x), by = Y(B.y) + r + 6, low = Y(540);
        parts.push({ order: L.n.length,
          el: s("g", { "data-part": "loop" },
            s("path", { d: `M${ax.toFixed(1)} ${ay.toFixed(1)}C${ax.toFixed(1)} ${low.toFixed(1)} ${bx.toFixed(1)} ${low.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`,
              class: `${P}-loop`, "marker-end": `url(#${mark}p)` }),
            tx((ax + bx) / 2, low + 6, `${P}-lb ${P}-lp`, "fix loop", "middle")) });
      }
      return parts.sort((a, b) => a.order - b.order).map(p => p.el);
    };
    // a mini (one grid cell): dots and hairlines in the same layout
    const mini = (g, ox, oy, sc) => {
      const L = layout(g);
      const X = x => (ox + x * sc).toFixed(1), Y = y => (oy + y * sc).toFixed(1);
      const kids = L.e.map(([a, b]) => s("line", { x1: X(L.by[a].x), y1: Y(L.by[a].y), x2: X(L.by[b].x), y2: Y(L.by[b].y), class: `${P}-w` }));
      if (L.loop) {
        const A = L.by[L.loop[0]], B = L.by[L.loop[1]];
        kids.push(s("path", { d: `M${X(A.x)} ${Y(A.y)}C${X(A.x)} ${Y(520)} ${X(B.x)} ${Y(520)} ${X(B.x)} ${Y(B.y)}`, class: `${P}-wl` }));
      }
      L.n.forEach(o => {
        const cls = o.kind === "person" ? "ng" : o.kind === "intent" ? "nb" : o.kind === "work" ? "nk" : o.hollow ? "nh" : "np";
        kids.push(s("circle", { cx: X(o.x), cy: Y(o.y), r: o.kind === "person" ? 4 : 2.8, class: `${P}-${cls}` }));
      });
      return kids;
    };
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": Math.round(at) }, ...kids);

    // ----- step 1: the prompt's factory, full size -----
    const BIG = { ox: 460, oy: 300, sc: 1 };
    const NODE_AT = 400, NODE_GAP = 150;
    const bigParts = render(PARENT, BIG.ox, BIG.oy, BIG.sc, `${P}-ah`);
    const bigG = s("g", { class: `${P}-big` }, bigParts.map((el, i) => rv(1, NODE_AT + i * NODE_GAP, el)));
    const BIG_END = NODE_AT + bigParts.length * NODE_GAP + 400;

    // ----- step 2: 128 copies in a 16 × 8 grid; they bud from the first cell, faster and faster -----
    const GX = 104, GY = 372, PW = 58, PH = 52, GAP = 14, MSC = 0.05;
    const cellXY = i => { const c = i % COLS, r = Math.floor(i / COLS); return [GX + c * PW + (c >> 2) * GAP, GY + r * PH + (r >> 2) * GAP]; };
    const FOLD = 900, BUD = 2600;
    const order = GENES.map((_, i) => i).sort((a, b) => {
      const [ax, ay] = cellXY(a), [bx, by] = cellXY(b);
      const [px, py] = cellXY(PAR);
      return Math.hypot(ax - px, (ay - py) * 1.6) - Math.hypot(bx - px, (by - py) * 1.6) || a - b;
    });
    const budAt = new Array(GENES.length);
    order.forEach((c, k) => { budAt[c] = FOLD + BUD * Math.sqrt(k / (GENES.length - 1)); });
    const cells = GENES.map((g, i) => {
      const [x, y] = cellXY(i);
      const el = s("g", { class: `${P}-cell${i === SEL ? ` ${P}-sel` : ""}` }, mini(g, x + 3, y + 14 - 40 * MSC, MSC));
      return rv(2, budAt[i], el);
    });
    const grid = s("g", { class: `${P}-grid` }, cells);
    // the big factory folds onto the first cell
    const k0 = MSC / BIG.sc, [c0x, c0y] = cellXY(PAR);
    const foldT = `translate(${(c0x + 3 - BIG.ox * k0).toFixed(2)}px, ${(c0y + 14 - 40 * MSC - BIG.oy * k0).toFixed(2)}px) scale(${k0.toFixed(4)})`;
    const COUNT_AT = FOLD + BUD + 300;
    const counts = rv(2, COUNT_AT,
      s("text", { x: 64, y: 852, class: `${P}-cnt` }, "Across: reviewers, improvers · Down: engine, triage, fix loop"));
    const BLK = 4 * PW + GAP;
    const gridHead = rv(2, FOLD,
      tx(64, 318, `${P}-m`, "One factory per repo · 128 repos, no two alike"),
      ...[1, 2, 3, 4].map(n => tx(GX + (n - 1) * BLK + 2 * PW, 356, `${P}-m ${P}-mk`, n > 1 ? `${n} reviewers` : "1 reviewer", "middle")),
      ...ENGS.map((e, k) => { const x = GX - 16, y = GY + k * (4 * PH + GAP) + 2 * PH;
        return s("text", { x, y, transform: `rotate(-90 ${x} ${y})`, "text-anchor": "middle", class: `${P}-m ${P}-lp` }, ENG[e]); }));

    // ----- step 3: one copy up close -----
    const PX = 1100, PY = 368, PWD = 756, PHT = 440;
    const [sx, sy] = cellXY(SEL);
    const ZSC = 0.66, ZOX = PX + 16, ZOY = PY + 70 - 40 * ZSC;
    const zoomParts = render(PICK, ZOX, ZOY, ZSC, `${P}-ah`, { tri: "+ triage agent", rev: "agent reviewers +1" });
    // what the copy lost against the prompt's factory, drawn faded in place
    const ghostParts = render({ ...PICK, imp: PARENT.imp, loop: true }, ZOX, ZOY, ZSC, `${P}-ahp`)
      .filter(el => /^(n:i\d|w:i\d|lbl:imp|loop)/.test(el.getAttribute("data-part") || ""));
    const ZOOM_AT = 350;
    const callout = rv(3, 0,
      s("rect", { x: sx - 1, y: sy - 1, width: PW, height: PH, rx: 6, class: `${P}-hi` }),
      s("line", { x1: sx + PW - 1, y1: sy - 1, x2: PX, y2: PY, class: `${P}-zl` }),
      s("line", { x1: sx + PW - 1, y1: sy + PH - 1, x2: PX, y2: PY + PHT, class: `${P}-zl` }));
    const panel = rv(3, 150,
      s("rect", { x: PX, y: PY, width: PWD, height: PHT, rx: 12, class: `${P}-panel` }),
      tx(PX + 28, PY + 40, `${P}-m`, `Repo ${SEL + 1}, up close`));
    const zoom = s("g", { class: `${P}-zoom` }, zoomParts.map((el, i) => rv(3, ZOOM_AT + i * 70, el)));
    const MUT_AT = ZOOM_AT + zoomParts.length * 70 + 200;
    const ghosts = s("g", { class: `${P}-zoom ${P}-ghost` }, rv(3, MUT_AT, ...ghostParts));
    const key = rv(3, MUT_AT, tx(PX + PWD - 28, PY + 40, `${P}-m`, "faded: dropped · +: added", "end"));
    const RULE_AT = 500;
    const rule = rv(4, RULE_AT,
      s("text", { x: PX, y: 884, class: `${P}-peak` }, "The merge ", s("tspan", { class: `${P}-pe` }, "never mutates.")));
    const src = tx(64, 944, `${P}-src`, "Not a fleet measurement · 128 gene mixes of one prompt's factory · after the gh-aw cracktro #workflows-process-factory");

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {},
        s("clipPath", { id: clipId, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" })),
        s("marker", { id: `${P}-ah`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
          s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` })),
        s("marker", { id: `${P}-ahp`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
          s("path", { d: "M0 0L10 5L0 10z", class: `${P}-headp` }))),
      gridHead, grid, counts, bigG, callout, panel, ghosts, zoom, key, rule, src);

    // ----- the prompt (the speaker's slide): types itself, then shrinks to a command bar -----
    const CMD = "/agentic-workflows", REST = " make me a factory for ", ELL = "…", TASK = "this repo";
    const cmdEl = h("span", { class: `${P}-cmd` }, "");
    const restEl = h("span", {}, "");
    const taskEl = h("span", { class: `${P}-task` }, "");
    const caret = h("span", { class: `${P}-caret`, "aria-hidden": "true" });
    const prompt = h("p", { class: `${P}-prompt` }, cmdEl, restEl, taskEl, caret);
    const TYPE_AT = 250, TYPE_MS = 42, TASK_AT = 650, TASK_MS = 60;
    const FULL = CMD + REST;

    const root = frame(`u-process ${P}`, eyebrow("Factory of factories"),
      h("h2", { class: `u-h ${P}-h` }, "Every repo's factory differs. ", h("span", { class: "u-em" }, "A person still merges.")),
      prompt, svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const STEP_END = [TYPE_AT + (FULL.length + 1) * TYPE_MS + 300, Math.max(BIG_END, TASK_AT + TASK.length * TASK_MS), COUNT_AT + 400, MUT_AT + 500, RULE_AT + 500];
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => g.classList.toggle("on", +g.dataset.k < step || (+g.dataset.k === step && el >= +g.dataset.at)));
      // prompt text
      const typed = step > 0 ? FULL.length + 1 : Math.max(0, Math.floor((el - TYPE_AT) / TYPE_MS));
      cmdEl.textContent = CMD.slice(0, Math.min(typed, CMD.length));
      restEl.textContent = typed > CMD.length ? REST.slice(0, typed - CMD.length) : "";
      const tn = step > 1 ? TASK.length : step === 1 ? Math.max(0, Math.min(TASK.length, Math.floor((el - TASK_AT) / TASK_MS))) : 0;
      taskEl.textContent = step === 0 ? (typed > FULL.length ? ELL : "") : TASK.slice(0, tn) || ELL;
      prompt.classList.toggle("sm", step > 0);
      caret.style.display = step >= 2 ? "none" : "";
      // the big factory folds onto the first grid cell
      const fold = step >= 2;
      bigG.style.transform = fold ? foldT : "";
      bigG.classList.toggle("fold", fold);
      grid.classList.toggle("dim", step === 3);
      grid.classList.toggle("lit", step >= 4);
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
      "Illustrative. A command types itself across the middle of the slide: /agentic-workflows (green) make me a factory for … (black). The title reads: Every repo's factory differs. A person still merges.",
      "The prompt shrinks to a command bar and completes: make me a factory for this repo. It produces one repository's factory, left to right: two daily improvers (agents, purple) file intent as an issue (blue); Copilot codes it (purple); a pull request; two agent reviewers (purple); a person merges (green ring). A dashed purple fix loop runs from the reviewers back to Copilot.",
      `The factory folds into its cell of a 16 by 8 grid and buds, faster and faster, into 128 small copies, one per mix of five genes, so no two are alike. Columns: blocks of 1, 2, 3 and 4 agent reviewers, with 0 to 3 daily improvers inside each block. Rows: Copilot codes in the top four, Claude in the bottom four, with or without a triage agent and a fix loop. Every copy ends in a green dot where a person merges. Below, a gene key: across, reviewers, improvers; down, engine, triage, fix loop.`,
      `The grid dims and repo ${SEL + 1}'s factory is magnified in a panel on the right: intent, a triage agent marked as added, Claude codes, a pull request, three agent reviewers marked plus one, a person merges. Faded in place are what it dropped from the prompt's factory: the two daily improvers and the fix loop.`,
      "Everything in the grid fades except the 128 green merge dots, which grow. Under the close-up: The merge never mutates.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: k => SAY[k],
    });
    return {
      id: "factory-of-factories",
      group: "scale",
      notes:
        `What: The speaker's prompt, "/agentic-workflows make me a factory for …", builds one repository's factory (improvers and intent → Copilot → pull request → agent reviewers → a person merges, with a fix loop). It then buds into 128 copies in a 16×8 grid sorted by gene (reviewers and improvers across, engine, triage and fix loop down), so no two are alike; one copy up close shows what it added and, faded, what it dropped; finally every merge dot lights. Illustrative: the copies are gene mixes, not measured repositories.\nWhy: Once building a factory is itself a prompt, factories multiply and adapt to each repository; the human merge is the design rule that never mutates.\nWhen: Open the Scale the factory band here. Say the prompt aloud as it types, let one factory assemble, let it bud, land the close-up, then light the merges and hand off to running many factories together.`,
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
