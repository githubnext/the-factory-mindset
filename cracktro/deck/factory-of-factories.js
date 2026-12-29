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
      .${P}-svg circle, .${P}-svg path, .${P}-svg rect, .${P}-svg line { vector-effect: non-scaling-stroke; }
      .${P} .${P}-tag { font: 400 22px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P}-tagr { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 1.5; }
      .${P} .${P}-lb { font: 400 44px/1 var(--sans); fill: var(--u-ink); paint-order: stroke; stroke: var(--u-canvas); stroke-width: 10px; stroke-linejoin: round; }
      .${P}-wall { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; stroke-linejoin: round; }
      .${P}-roof { stroke: var(--u-ink); stroke-width: 3; stroke-linejoin: round; }
      .${P}-roof.copilot { fill: var(--u-purple); } .${P}-roof.claude { fill: var(--u-orange); }
      .${P}-roof.codex { fill: var(--u-rule); } .${P}-roof.pi { fill: var(--u-ink); }
      .${P}-shield { fill: var(--u-ink); }
      .${P}-belt { stroke: var(--u-ink); stroke-width: 6; stroke-linecap: round; }
      .${P}-roll { fill: none; stroke: var(--u-ink-3); stroke-width: 12; stroke-linecap: round; stroke-dasharray: 0 26; }
      .${P}-tok circle { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; transition: fill .4s, stroke .4s; }
      .${P}-tok .${P}-pr { fill: var(--u-ink); transition: opacity .3s; }
      .${P}-tok .${P}-ok { fill: var(--u-canvas); opacity: 0; transition: opacity .3s; }
      .${P}-wrap.lit .${P}-tok circle { fill: var(--u-green); stroke: var(--u-green); transition-delay: var(--d); }
      .${P}-wrap.lit .${P}-tok .${P}-pr { opacity: 0; transition-delay: var(--d); }
      .${P}-wrap.lit .${P}-tok .${P}-ok { opacity: 1; transition-delay: var(--d); }
      .${P}-wrap.lit .${P}-tok { animation: ${P}-ride 1.5s cubic-bezier(.4,0,.2,1); }
      .${P}-wrap.lit .${P}-roll { animation: ${P}-roll 1.5s cubic-bezier(.4,0,.2,1); }
      @keyframes ${P}-ride { from { transform: translateX(var(--back)); } to { transform: none; } }
      @keyframes ${P}-roll { from { stroke-dashoffset: 156; } to { stroke-dashoffset: 0; } }
      .${P}-door { fill: var(--u-green); }
      .${P}-person { fill: var(--u-canvas); }
      .${P} .${P}-sign { font: 400 46px/1 var(--sans); letter-spacing: -.01em; fill: var(--u-canvas); }
      .${P}-gate { transition: opacity .35s, transform .6s cubic-bezier(.2,.9,.2,1); }
      .${P}-gate:not(.on) { transform: translateY(60px); }
      .${P}-fac { transition: transform 1s cubic-bezier(.6,0,.3,1), opacity .5s; }
      .${P}-pop { transform: scale(.7, 0); transition: transform .45s cubic-bezier(.2,.9,.2,1.15); }
      .${P}-pop.on { transform: none; }
      .${P}-wrap.pair .${P}-fac:not(.${P}-hero), .${P}-wrap.pair .${P}-top { opacity: 0; }
      .${P}-top { transition: opacity .5s; }
      .${P}-rv { opacity: 0; transition: opacity .35s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-inst * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    // ----- 16 illustrative repos: the four gh-aw engines (roof and sign) x 1-4 agent reviewers (one storey each), shuffled -----
    const REPOS = [
      ["claude", 2], ["pi", 4], ["copilot", 1], ["codex", 3], ["claude", 4], ["pi", 1], ["copilot", 3], ["codex", 2],
      ["copilot", 2], ["pi", 3], ["claude", 3], ["codex", 1], ["copilot", 4], ["claude", 1], ["pi", 2], ["codex", 4]];
    const FIRST = 8, OTHER = 10;       // the prompt's first factory, and the one it is compared with
    const ROW = [{ x: 86, base: 590, pitch: 178 }, { x: 196, base: 930, pitch: 165 }];
    const GX = 1530, GW = 326, GT = 312, GB = 968;
    const HALL = 84, STOREY = 40, WIDTH = { copilot: 122, claude: 108, codex: 116, pi: 102 };
    const home = i => { const r = ROW[i >> 3]; return [r.x + 61 + (i % 8) * r.pitch, r.base]; };
    const put = (x, y, k) => `translate(${x}px, ${y}px) scale(${k})`;

    const roofD = (eng, w, y) => {
      const L = -w / 2, R = w / 2;
      if (eng === "copilot") return `M${L} ${y}v-40l${w / 3} 26v-26l${w / 3} 26v-26l${w / 3} 26V${y}Z`;
      if (eng === "claude") return `M${L - 8} ${y}L-22 ${y - 28}V${y - 50}H-4V${y - 41}L0 ${y - 44}L${R + 8} ${y}Z`;
      if (eng === "codex") return `M${L} ${y}A${R} 42 0 0 1 ${R} ${y}Z`;
      return `M${L} ${y}v-16h26v-28h16v28h12v-28h16v28H${R}V${y}Z`;
    };
    // One factory, origin at the middle of its base: the engine's hall on top, one inspection storey per reviewer below it.
    const factory = ([eng, rev]) => {
      const w = WIDTH[eng], top = -rev * STOREY - HALL;
      return s("g", {},
        s("path", { d: roofD(eng, w, top), class: `${P}-roof ${eng}` }),
        s("rect", { x: -w / 2, y: top, width: w, height: HALL, class: `${P}-wall` }),
        aw.badge({ x: 0, y: top + HALL / 2, r: 31, engine: eng, size: 34 }),
        Array.from({ length: rev }, (_, j) => s("g", { class: `${P}-shield` },
          s("rect", { x: -w / 2, y: -(j + 1) * STOREY, width: w, height: STOREY, class: `${P}-wall` }),
          aw.icon("shieldCheck", 0, -(j + .5) * STOREY, 30, null))));
    };
    const TOK = 20;
    const token = i => s("g", { class: `${P}-tok`, style: `--back:${-ROW[i >> 3].pitch}px;--d:${500 + (7 - i % 8) * 110}ms` },
      s("circle", { cx: ROW[i >> 3].pitch / 2, cy: -TOK - 4, r: TOK }),
      s("g", { class: `${P}-pr` }, aw.icon("pr", ROW[i >> 3].pitch / 2, -TOK - 4, 24, null)),
      s("g", { class: `${P}-ok` }, aw.icon("person", ROW[i >> 3].pitch / 2, -TOK - 4, 26, null)));

    const tx = (x, y, cls, text, anchor = "start") => s("text", { x, y, class: cls, "text-anchor": anchor }, text);
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);
    const only = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at, "data-only": "1" }, ...kids);

    const FOLD = 700, GROW = 1800;
    const facs = REPOS.map((r, i) => {
      const [x, y] = home(i), first = i === FIRST;
      const g = s("g", { class: `${P}-fac${first || i === OTHER ? ` ${P}-hero` : ""}`, style: `transform:${put(x, y, 1)}` },
        s("g", { class: `${P}-rv ${P}-pop`, "data-k": first ? 1 : 2, "data-at": first ? 500 : FOLD + 200 + ((i * 7) % 16) / 15 * GROW }, token(i), factory(r)));
      return g;
    });
    const belt = (r, x0) => [
      s("line", { x1: x0, x2: GX, y1: r.base, y2: r.base, class: `${P}-belt` }),
      s("line", { x1: x0 + 10, x2: GX - 10, y1: r.base + 15, y2: r.base + 15, class: `${P}-roll` })];
    const gate = s("g", { class: `${P}-rv ${P}-gate`, "data-k": 1, "data-at": 300 },
      s("path", { d: `M${GX} ${GB}V${GT + 60}a60 60 0 0 1 60 -60H${GX + GW - 60}a60 60 0 0 1 60 60V${GB}Z`, class: `${P}-door` }),
      s("g", { class: `${P}-person` }, aw.icon("person", GX + GW / 2, 560, 330, null)),
      tx(GX + GW / 2, 820, `${P}-sign`, "A person", "middle"), tx(GX + GW / 2, 876, `${P}-sign`, "merges,", "middle"),
      tx(GX + GW / 2, 932, `${P}-sign`, "every time.", "middle"));
    const wrap = s("g", { class: `${P}-wrap` },
      s("g", { class: `${P}-top` }, rv(2, FOLD, belt(ROW[0], ROW[0].x - 20))),
      rv(1, 300, belt(ROW[1], ROW[1].x - 6)), facs, gate);

    const BIG = [470, 930, 2.5], PAIR = [[370, 930, 2.1], [950, 930, 2.1]];
    // Labels sit beside a factory drawn at (x, base, k), level with the part they name.
    const beside = ([x, y, k], [, rev], lines, dx) => [
      tx(x + dx, y - k * (rev * STOREY + HALL / 2) + 15, `${P}-lb`, lines[0]),
      tx(x + dx, y - k * (rev - .5) * STOREY + 15, `${P}-lb`, lines[1])];
    const LBL_AT = 1100;
    const bigLabels = only(1, LBL_AT, beside(BIG, REPOS[FIRST], ["Copilot codes", "2 agent reviewers"], 290),
      tx(BIG[0] + 290, BIG[1] - 38, `${P}-lb`, "Pull request"));
    const pairLabels = only(3, 1000, beside(PAIR[0], REPOS[FIRST], ["Copilot", "2 reviewers"], 172),
      beside(PAIR[1], REPOS[OTHER], ["Claude", "3 reviewers"], 172));
    const tag = rv(1, 300, s("rect", { x: 1446, y: 238, width: 410, height: 44, rx: 6, class: `${P}-tagr` }),
      tx(1651, 268, `${P}-tag`, "Illustrative \u00b7 16 repos", "middle"));
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      wrap, bigLabels, pairLabels, tag);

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

    const STEP_END = [TYPE_AT + (FULL.length + 1) * TYPE_MS + 300, LBL_AT + 600, FOLD + 200 + GROW + 600, 1500, 1900];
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
        : step > 2 ? TASK2 : typeIn(TASK2, el, TASK2_AT, TASK_MS) || ELL;
      prompt.classList.toggle("sm", step > 0);
      caret.style.display = step > 2 || step === 2 && el > TASK2_AT + TASK2.length * TASK_MS + 400 ? "none" : "";
      const place = (i, at) => { facs[i].style.transform = put(...(at || [...home(i), 1])); };
      place(FIRST, step <= 1 ? BIG : step === 3 ? PAIR[0] : null);
      place(OTHER, step === 3 ? PAIR[1] : null);
      wrap.classList.toggle("pair", step === 3);
      wrap.classList.toggle("lit", step >= 4 && el >= 700);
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
      "The prompt shrinks to a command bar and completes: make me a factory for this repo. One large factory rises on a belt: Copilot's sign on the top floor, two agent reviewers as two inspection storeys below, and a pull request on the belt. The belt runs into one large green door with a person in it: a person merges, every time.",
      "The factory shrinks into its place and fifteen more rise around it, one per repo, as the prompt now reads: each repo. Roof and sign show the engine, Copilot, Claude, Codex or Pi; storeys count the agent reviewers, one to four. No two match. Two belts carry every pull request to the same green door, which has not moved. Tagged: Illustrative, 16 repos.",
      "The other factories clear and two stand side by side, enlarged: Copilot with 2 reviewers, and Claude with 3 reviewers. The green door has not moved.",
      "All sixteen factories return and the belts run. Pull request after pull request turns into a green merge dot, sixteen in all, on the way to the one green door: a person merges, every time.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: SAY,
    });
    return {
      id: "factory-of-factories",
      group: "scale",
      notes:
        "What: One prompt, \"/agentic-workflows make me a factory for this repo\", builds a factory: Copilot codes, two agent reviewers inspect, a pull request rides the belt to a green door where a person merges. Then 16 illustrative repos (every mix of four engines and 1 to 4 reviewers): roof and sign show the engine, storeys count the reviewers. Compare Copilot with 2 reviewers against Claude with 3; then all 16 merge dots light. The single door stands for one shared rule: each repo keeps its own merge.\nWhy: Copies are not clones: each repo tunes its factory (engine, number of reviewers), but the human merge is the one step every variant keeps.\nWhen: After the copying point in the band opener. Read the prompt aloud, let the factories rise, compare the two, then pause on the green dots before handing off to campaigns that coordinate many factories.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
