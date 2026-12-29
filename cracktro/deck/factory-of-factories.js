window.CracktroDeck.slide({
  id: "factory-of-factories",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-fof";
    const LAST = 4;
    const aw = window.CracktroDeck.aw;
    const CSS = `
      .${P} .${P}-h { position: absolute; left: var(--u-mx); top: 104px; white-space: nowrap; font-size: 72px; text-wrap: nowrap; }
      .${P} .${P}-h .u-em { color: var(--u-green); }
      .${P}-prompt { position: absolute; left: var(--u-mx); top: 470px; margin: 0; white-space: nowrap;
        font: 400 64px/1.2 var(--mono); letter-spacing: 0; color: var(--u-ink);
        transition: top .6s cubic-bezier(.2,.9,.2,1), font-size .6s cubic-bezier(.2,.9,.2,1); }
      .${P}-prompt.sm { top: 228px; font-size: 32px; }
      .${P}-cmd { color: var(--u-green-ink); }
      .${P}-task { color: var(--u-blue-ink); }
      .${P}-caret { display: inline-block; width: .55em; height: 1em; margin-left: .08em; vertical-align: -.12em; background: var(--u-ink); }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-lb { font: 400 24px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-lb, .${P} .${P}-dl, .${P} .${P}-tag { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; }
      .${P} .${P}-lp { fill: var(--u-purple-ink); } .${P} .${P}-lg { fill: var(--u-green-ink); } .${P} .${P}-lbl { fill: var(--u-blue-ink); }
      .${P} .${P}-dl { font: 400 20px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-dlg { fill: var(--u-green-ink); }
      .${P} .${P}-col { font: 400 24px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P} .${P}-eng { font: 500 30px/1 var(--sans); fill: var(--u-ink); }
      .${P} .${P}-tag { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P}-tagr { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 1.5; }
      .${P} .${P}-peak { font: 400 56px/1 var(--display); letter-spacing: -0.025em; fill: var(--u-ink); }
      .${P} .${P}-pe { fill: var(--u-green); }
      .${P}-svg circle, .${P}-svg line, .${P}-svg rect { vector-effect: non-scaling-stroke; }
      .${P}-disc { fill: var(--u-canvas); stroke-width: 2.5; }
      .${P}-dp { stroke: var(--u-purple); } .${P}-db { stroke: var(--u-blue); } .${P}-dk { stroke: var(--u-ink); }
      .${P}-icdp { fill: var(--u-purple-ink); } .${P}-icdb { fill: var(--u-blue-ink); } .${P}-icdk { fill: var(--u-ink); }
      .${P}-ring { fill: none; stroke: var(--u-ink-3); stroke-width: 1.5; }
      .${P}-wire { stroke: var(--u-ink-3); stroke-width: 2.5; fill: none; }
      .${P}-cellr { fill: var(--u-canvas); stroke: var(--u-rule); stroke-width: 2; transition: opacity .5s; }
      .${P}-mg { fill: var(--u-green); }
      .${P}-halo { fill: none; stroke: var(--u-green); stroke-width: 3; opacity: 0; r: 15px;
        transition: opacity .4s, r .6s cubic-bezier(.2,.9,.2,1); }
      .${P}-mdot { transition: r .6s cubic-bezier(.2,.9,.2,1); }
      .${P}-move { transition: transform 1s cubic-bezier(.6,0,.3,1); transform-origin: 0 0; }
      .${P}-cell, .${P}-body, .${P}-hd { transition: opacity .5s; }
      .${P}-wrap.zoom .${P}-cell:not(.${P}-sel) { opacity: 0; }
      .${P}-hd.off { opacity: 0; }
      .${P}-wrap.lit .${P}-body { opacity: .16; }
      .${P}-wrap.lit .${P}-cellr { opacity: .5; }
      .${P}-wrap.lit .${P}-halo { opacity: 1; r: 27px; }
      .${P}-wrap.lit .${P}-mdot { r: 20px; }
      .${P}-rv { opacity: 0; transition: opacity .35s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst *, .${P}-inst *::before { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    // ----- 16 illustrative repos: agent reviewers (1–4, columns) × coding engine (rows; the four gh-aw engines) -----
    const ENGS = ["copilot", "claude", "codex", "pi"];
    const GENES = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) GENES.push({ rev: c + 1, eng: ENGS[r] });
    const PAR = 1;          // the prompt's first factory: Copilot, 2 reviewers
    const SEL = 4 + 2;      // the close-up: Claude, 3 reviewers
    const GX = 300, GY = 352, CW = 390, RH = 140, CH = 124;
    const cellXY = i => [GX + (i % 4) * CW, GY + (i >> 2) * RH];
    // one factory in cell units (370 × 118)
    const MY = 62, RS = 27;
    const layout = g => {
      const n = [{ id: "intent", x: 32, y: MY, r: 11 }, { id: "code", x: 110, y: MY, r: 18 }, { id: "pr", x: 188, y: MY, r: 11 }];
      for (let j = 0; j < g.rev; j++) n.push({ id: `r${j}`, x: 266, y: MY + (j - (g.rev - 1) / 2) * RS, r: 11 });
      n.push({ id: "merge", x: 340, y: MY, r: 15 });
      const by = Object.fromEntries(n.map(o => [o.id, o]));
      const e = [["intent", "code"], ["code", "pr"]];
      for (let j = 0; j < g.rev; j++) e.push(["pr", `r${j}`], [`r${j}`, "merge"]);
      return { n, by, e };
    };
    const ICON = { intent: ["issue", "db"], pr: ["pr", "dk"] };
    // a factory drawn at (ox, oy) in cell units; returns [body parts in reveal order, merge group]
    const factory = (g, ox, oy) => {
      const L = layout(g);
      const wires = L.e.map(([a, b]) => {
        const A = L.by[a], B = L.by[b], d = Math.hypot(B.x - A.x, B.y - A.y), ux = (B.x - A.x) / d, uy = (B.y - A.y) / d;
        return s("line", { x1: (ox + A.x + ux * (A.r + 3)).toFixed(2), y1: (oy + A.y + uy * (A.r + 3)).toFixed(2),
          x2: (ox + B.x - ux * (B.r + 3)).toFixed(2), y2: (oy + B.y - uy * (B.r + 3)).toFixed(2), class: `${P}-wire` });
      });
      const node = o => {
        const cx = ox + o.x, cy = oy + o.y;
        if (o.id === "code") return s("g", {}, s("circle", { cx, cy, r: o.r + 2.5, class: `${P}-ring` }), aw.badge({ x: cx, y: cy, r: o.r, engine: g.eng, size: o.r * 1.1 }));
        const [ic, hue] = ICON[o.id] || ["shieldCheck", "dp"];
        return s("g", { class: `${P}-ic${hue}` }, s("circle", { cx, cy, r: o.r, class: `${P}-disc ${P}-${hue}` }), aw.icon(ic, cx, cy, o.r * 1.15, null));
      };
      const M = L.by.merge, mx = ox + M.x, my = oy + M.y;
      const merge = s("g", {}, s("circle", { cx: mx, cy: my, class: `${P}-halo` }),
        s("circle", { cx: mx, cy: my, r: M.r, class: `${P}-mg ${P}-mdot` }), aw.icon("person", mx, my, M.r * 1.1, "#ffffff"));
      const body = [];
      L.n.forEach((o, i) => { if (o.id !== "merge") body.push(node(o)); if (i > 0 && o.id !== "merge") body.push(...wires.filter((_, k) => L.e[k][1] === o.id)); });
      body.push(...wires.filter((_, k) => L.e[k][1] === "merge"));
      return { body, merge, L };
    };
    const tx = (x, y, cls, text, anchor = "middle") => s("text", { x: x.toFixed(1), y: y.toFixed(1), class: cls, "text-anchor": anchor }, text);
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": Math.round(at) }, ...kids);
    const only = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": Math.round(at), "data-only": "1" }, ...kids);
    // labels for a factory scaled by K with local origin mapped to screen (bx, by)
    const NAME = e => aw.name(e);
    const labels = (g, bx, by, K, delta) => {
      const L = layout(g), X = o => bx + o.x * K, Y = o => by + o.y * K, top = L.by.r0;
      const MX = X(L.by.merge) - 32; // keeps the label inside the zoomed panel
      const out = [
        tx(X(L.by.intent), Y(L.by.intent) + 11 * K + 36, `${P}-lb ${P}-lbl`, "intent"),
        tx(X(L.by.code), Y(L.by.code) - 18 * K - 22, `${P}-lb ${P}-lp`, `${NAME(g.eng)} codes`),
        tx(X(L.by.pr), Y(L.by.pr) + 11 * K + 36, `${P}-lb`, "pull request"),
        tx(X(top), Y(top) - 11 * K - 16, `${P}-lb ${P}-lp`, g.rev > 1 ? `${g.rev} agent reviewers` : "1 agent reviewer"),
        tx(MX, Y(L.by.merge) + 15 * K + 36, `${P}-lb ${P}-lg`, "person merges"),
      ];
      if (delta) out.push(
        tx(X(L.by.code), Y(L.by.code) - 18 * K - 52, `${P}-dl`, "swapped engine"),
        tx(X(top), Y(top) - 11 * K - 44, `${P}-dl`, "+1 reviewer"),
        tx(MX, Y(L.by.merge) + 15 * K + 66, `${P}-dl ${P}-dlg`, "unchanged"));
      return out;
    };

    // ----- the grid: every cell is one repo's factory -----
    const K = 3, CX = 186, FOCUS = [960, 670];
    const T = (i, k) => { const [x, y] = cellXY(i); return [FOCUS[0] - k * (x + CX), FOCUS[1] - k * (y + MY)]; };
    const FOLD = 1000, BUD0 = 1200, BUD = 2000;
    const order = GENES.map((_, i) => i).filter(i => i !== PAR).sort((a, b) => {
      const d = i => Math.hypot((i % 4) - (PAR % 4), (i >> 2) - (PAR >> 2));
      return d(a) - d(b) || a - b;
    });
    let parentF = null, parentN = 0;
    const cells = GENES.map((g, i) => {
      const [x, y] = cellXY(i);
      const f = factory(g, x, y);
      const rect = s("rect", { x, y, width: CW - 20, height: CH, rx: 14, class: `${P}-cellr` });
      if (i === PAR) {
        const parts = [...f.body, f.merge].map((el, k) => rv(1, 400 + k * 110, el));
        parentN = parts.length;
        parentF = s("g", { class: `${P}-move` }, s("g", { class: `${P}-body` }, parts.slice(0, -1)), parts[parts.length - 1]);
        return s("g", { class: `${P}-cell` }, s("g", { class: `${P}-body` }, rv(2, FOLD, rect)), parentF);
      }
      const at = BUD0 + BUD * Math.sqrt(order.indexOf(i) / (order.length - 1));
      return rv(2, at, s("g", { class: `${P}-cell${i === SEL ? ` ${P}-sel` : ""}` }, s("g", { class: `${P}-body` }, rect, ...f.body), f.merge));
    });
    const wrap = s("g", { class: `${P}-wrap ${P}-move` }, cells);
    const [px0, py0] = T(PAR, K);
    const bigT = `translate(${px0.toFixed(1)}px, ${py0.toFixed(1)}px) scale(${K})`;
    const [zx0, zy0] = T(SEL, K);
    const zoomT = `translate(${zx0.toFixed(1)}px, ${zy0.toFixed(1)}px) scale(${K})`;
    const LBL1_AT = 400 + parentN * 110 + 100;
    const bigLabels = only(1, LBL1_AT, ...labels(GENES[PAR], FOCUS[0] - K * CX, FOCUS[1] - K * MY, K, false));
    const [sx0, sy0] = cellXY(SEL);
    const zoomLabels = only(3, 1050, ...labels(GENES[SEL], FOCUS[0] - K * CX, FOCUS[1] - K * MY, K, true),
      tx(zx0 + K * sx0 + 30, zy0 + K * sy0 + 44, `${P}-dl`, "Claude · 3 reviewers, up close", "start"));
    const heads = s("g", { class: `${P}-hd` },
      rv(2, FOLD, ...[1, 2, 3, 4].map(n => tx(GX + (n - 1) * CW + (CW - 20) / 2, 330, `${P}-col`, n > 1 ? `${n} reviewers` : "1 reviewer"))),
      ...ENGS.map((e, r) => {
        const cy = GY + r * RH + MY;
        return rv(2, FOLD + 150 * r, s("circle", { cx: 100, cy, r: 24.5, class: `${P}-ring` }), aw.badge({ x: 100, y: cy, r: 22, engine: e, size: 24 }),
          tx(138, cy + 10, `${P}-eng`, NAME(e), "start"));
      }));
    const tag = s("g", {}, s("rect", { x: 1466, y: 244, width: 390, height: 40, rx: 6, class: `${P}-tagr` }),
      tx(1661, 271, `${P}-tag`, "Illustrative · 16 repos"));
    const peak = rv(4, 1300, s("text", { x: GX, y: 972, class: `${P}-peak` }, "Engines and reviewers vary. ", s("tspan", { class: `${P}-pe` }, "A person still merges.")));
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      heads, wrap, bigLabels, zoomLabels, tag, peak);

    // ----- the prompt: types itself, then shrinks to a command bar -----
    const CMD = "/agentic-workflows", REST = " make me a factory for ", ELL = "…", TASK = "this repo", TASK2 = "each repo";
    const cmdEl = h("span", { class: `${P}-cmd` }, "");
    const restEl = h("span", {}, "");
    const taskEl = h("span", { class: `${P}-task` }, "");
    const caret = h("span", { class: `${P}-caret`, "aria-hidden": "true" });
    const prompt = h("p", { class: `${P}-prompt` }, cmdEl, restEl, taskEl, caret);
    const TYPE_AT = 250, TYPE_MS = 42, TASK_AT = 650, TASK_MS = 60, TASK2_AT = FOLD + 200;
    const FULL = CMD + REST;

    const root = frame(`u-process ${P}`, eyebrow("Factory of factories"),
      h("h2", { class: `u-h ${P}-h` }, "One prompt, a different factory per repo, ", h("span", { class: "u-em" }, "the same merge.")),
      prompt, svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];
    const typeIn = (text, el, at, ms) => text.slice(0, Math.max(0, Math.min(text.length, Math.floor((el - at) / ms))));

    const STEP_END = [TYPE_AT + (FULL.length + 1) * TYPE_MS + 300, LBL1_AT + 500, BUD0 + BUD + 500, 1600, 1800];
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => {
        const k = +g.dataset.k, on = g.dataset.only ? k === step && el >= +g.dataset.at : k < step || (k === step && el >= +g.dataset.at);
        g.classList.toggle("on", on);
      });
      const typed = step > 0 ? FULL.length + 1 : Math.max(0, Math.floor((el - TYPE_AT) / TYPE_MS));
      cmdEl.textContent = CMD.slice(0, Math.min(typed, CMD.length));
      restEl.textContent = typed > CMD.length ? REST.slice(0, typed - CMD.length) : "";
      taskEl.textContent = step === 0 ? (typed > FULL.length ? ELL : "")
        : step === 1 ? typeIn(TASK, el, TASK_AT, TASK_MS) || ELL
        : typeIn(TASK2, el, TASK2_AT, TASK_MS) || ELL;
      prompt.classList.toggle("sm", step > 0);
      caret.style.display = step >= 2 && el > TASK2_AT + TASK2.length * TASK_MS + 400 ? "none" : "";
      parentF.style.transform = step <= 1 ? bigT : "";
      wrap.style.transform = step === 3 ? zoomT : "";
      wrap.classList.toggle("zoom", step === 3);
      heads.classList.toggle("off", step === 3);
      wrap.classList.toggle("lit", step >= 4 && el >= 1100);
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
      "The prompt shrinks to a command bar and completes: make me a factory for this repo. One repository's factory assembles, large, left to right: intent (an issue, blue), Copilot codes, a pull request, two agent reviewers (purple shields), and a person merges (a bold green dot).",
      "The factory shrinks into one cell of a four by four grid and buds into 16 factories, one per repo, as the prompt now reads: each repo. Columns: 1, 2, 3 and 4 agent reviewers. Rows: Copilot, Claude, Codex and Pi code. No two cells match, and every one ends in the same green merge dot. Tagged: Illustrative, 16 repos.",
      "Semantic zoom: the grid zooms into one cell, headed Claude · 3 reviewers, up close, and labels appear: Claude codes, marked swapped engine; 3 agent reviewers, marked +1 reviewer; person merges, marked unchanged.",
      "The grid zooms back out. Every factory fades except its merge: all 16 green merge dots grow and ring at once. Below: Engines and reviewers vary. A person still merges.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: SAY,
    });
    return {
      id: "factory-of-factories",
      group: "scale",
      notes:
        "What: One prompt, \"/agentic-workflows make me a factory for this repo\", builds a factory: intent, Copilot codes, a pull request, two agent reviewers, a person merges. It buds into 16 illustrative repos (1 to 4 reviewers across, Copilot, Claude, Codex or Pi down); zoom into Claude with 3 reviewers to see what changed and what did not; then all 16 merge dots light at once.\nWhy: Copies are not clones: each repo tunes its factory (engine, number of reviewers), but the human merge is the one step every variant keeps.\nWhen: After the copying point in the band opener. Read the prompt aloud, let the grid bud, zoom on one cell, then pause on the lit merge dots before handing off to campaigns that coordinate many factories.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
