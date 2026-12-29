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
      .${P} .${P}-lb.gr { fill: var(--u-green-ink); }
      .${P} .${P}-lb { font: 400 44px/1 var(--sans); fill: var(--u-ink); paint-order: stroke; stroke: var(--u-canvas); stroke-width: 10px; stroke-linejoin: round; }
      .${P}-wall { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; stroke-linejoin: round; }
      .${P}-roof { stroke: var(--u-ink); stroke-width: 3; stroke-linejoin: round; }
      .${P}-roof.copilot { fill: var(--u-purple); } .${P}-roof.claude { fill: var(--u-orange); }
      .${P}-roof.codex { fill: var(--u-rule); } .${P}-roof.pi { fill: var(--u-ink); }
      .${P}-shield { fill: var(--u-ink); }
      .${P}-belt { stroke: var(--u-ink); stroke-width: 5; stroke-linecap: round; }
      .${P}-roll { fill: none; stroke: var(--u-ink-3); stroke-width: 9; stroke-linecap: round; stroke-dasharray: 0 16; }
      .${P}-tok circle { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
      .${P}-tok, .${P}-tok g { fill: var(--u-ink); }
      .${P}-tok { transition: transform .5s cubic-bezier(.5,0,.8,.6), opacity .2s; }
      .${P}-door { fill: var(--u-green); }
      .${P}-person { fill: var(--u-canvas); }
      .${P}-mg { opacity: 0; transform: translateY(34px) scale(.4); transform-box: fill-box; transform-origin: center;
        transition: opacity .25s, transform .4s cubic-bezier(.2,.9,.2,1.2); }
      .${P}-mg circle { fill: var(--u-green); }
      .${P}-mg g { fill: var(--u-canvas); }
      .${P}-bld { transition: opacity .6s; }
      .${P}-wrap.lit .${P}-bld { opacity: .38; }
      .${P}-wrap.lit .${P}-tok { transform: translateX(40px); opacity: 0; transition-delay: var(--d), calc(var(--d) + .35s); }
      .${P}-wrap.lit .${P}-mg { opacity: 1; transform: none; transition-delay: calc(var(--d) + .5s); }
      .${P}-wrap.lit .${P}-roll { animation: ${P}-roll 1.5s cubic-bezier(.4,0,.2,1); animation-delay: var(--d); }
      @keyframes ${P}-roll { from { stroke-dashoffset: 48; } to { stroke-dashoffset: 0; } }
      .${P}-fac { transition: transform 1s cubic-bezier(.6,0,.3,1), opacity .5s; }
      .${P}-pop { transform: scale(.7, 0); transition: transform .45s cubic-bezier(.2,.9,.2,1.15); }
      .${P}-pop.on { transform: none; }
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
    const ROW = [{ x: 126, base: 582, pitch: 226 }, { x: 262, base: 922, pitch: 208 }];
    const UNIT = .95;
    const HALL = 84, STOREY = 40, WIDTH = { copilot: 122, claude: 108, codex: 116, pi: 102 };
    const home = i => { const r = ROW[i >> 3]; return [r.x + (i % 8) * r.pitch, r.base, UNIT]; };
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
    // Every factory has its own belt, pull request and merge door; nothing is shared.
    const TOK_X = 80, DOOR = 119, DW = 46, DH = 82;
    const exit = i => s("g", { style: `--d:${300 + i * 110}ms` },
      s("line", { x1: -64, x2: DOOR + DW / 2 + 2, y1: 0, y2: 0, class: `${P}-belt` }),
      s("line", { x1: -58, x2: DOOR + DW / 2 - 4, y1: 11, y2: 11, class: `${P}-roll` }),
      s("g", { class: `${P}-tok` }, s("circle", { cx: TOK_X, cy: -18, r: 15 }), aw.icon("pr", TOK_X, -18, 18, null)),
      s("path", { d: `M${DOOR - DW / 2} 0V${20 - DH}a20 20 0 0 1 20 -20H${DOOR + DW / 2 - 20}a20 20 0 0 1 20 20V0Z`, class: `${P}-door` }),
      s("g", { class: `${P}-person` }, aw.icon("person", DOOR, -DH / 2 + 3, 40, null)),
      s("g", { class: `${P}-mg` }, s("circle", { cx: DOOR, cy: -DH - 27, r: 22 }), aw.icon("merge", DOOR, -DH - 27, 26, null)));

    const tx = (x, y, cls, text, anchor = "start") => s("text", { x, y, class: cls, "text-anchor": anchor }, text);
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);
    const only = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at, "data-only": "1" }, ...kids);

    const GROW = 1800, RISE = 300;
    const facs = REPOS.map((r, i) => {
      const first = i === FIRST, other = i === OTHER;
      return s("g", { class: `${P}-fac`, style: `transform:${put(...home(i))}` },
        s("g", { class: `${P}-rv ${P}-pop`, "data-k": first ? 1 : other ? 2 : 3, "data-at": first ? 500 : other ? 900 : 700 + ((i * 7) % 16) / 15 * GROW },
          exit(i), s("g", { class: `${P}-bld` }, factory(r))));
    });
    const wrap = s("g", { class: `${P}-wrap` }, facs);

    const BIG = [470, 884, 2.5], PAIR = [[330, 920, 2.1], [1170, 920, 2.1]];
    // Labels sit beside a factory drawn at (x, base, k), level with the part they name.
    const beside = ([x, y, k], [, rev], lines) => lines.map((l, j) => tx(x + k * (DOOR + DW / 2) + 30,
      y - k * [rev * STOREY + HALL / 2, (rev - .5) * STOREY, 18][j] + 15, `${P}-lb${j === 2 ? " gr" : ""}`, l));
    const LBL_AT = 1100;
    const bigLabels = only(1, LBL_AT, beside(BIG, REPOS[FIRST], ["Copilot codes", "2 agent reviewers", "A person merges, every time"]),
      tx(BIG[0] + BIG[2] * TOK_X, BIG[1] + 84, `${P}-lb`, "Pull request", "middle"));
    const pairLabels = only(2, LBL_AT, beside(PAIR[0], REPOS[FIRST], ["Copilot", "2 reviewers", "A person merges"]),
      beside(PAIR[1], REPOS[OTHER], ["Claude", "3 reviewers", "A person merges"]));
    const tagText = tx(1651, 268, `${P}-tag`, "", "middle");
    const tag = rv(1, 300, s("rect", { x: 1446, y: 238, width: 410, height: 44, rx: 6, class: `${P}-tagr` }), tagText);
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      wrap, bigLabels, pairLabels, tag);

    // ----- the prompt: types itself, then shrinks to a command bar -----
    const CMD = "/agentic-workflows", REST = " make me a factory for ", ELL = "…", TASKS = ["", "this repo", "another repo", "each repo", "each repo"];
    const cmdEl = h("span", { class: `${P}-cmd` }, "");
    const restEl = h("span", {}, "");
    const taskEl = h("span", { class: `${P}-task` }, "");
    const caret = h("span", { class: `${P}-caret`, "aria-hidden": "true" });
    const prompt = h("p", { class: `${P}-prompt` }, cmdEl, restEl, taskEl, caret);
    const TYPE_AT = 250, TYPE_MS = 42, TASK_AT = 650, TASK_MS = 60;
    const FULL = CMD + REST;

    const root = frame(`u-process ${P}`, eyebrow("Factory of factories"),
      h("h2", { class: `u-h ${P}-h` }, "One prompt, a different factory per repo, ", h("span", { class: "u-em" }, "the same merge.")),
      prompt, svg);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];
    const typeIn = (text, el, at, ms) => text.slice(0, Math.max(0, Math.min(text.length, Math.floor((el - at) / ms))));

    const STEP_END = [TYPE_AT + (FULL.length + 1) * TYPE_MS + 300, LBL_AT + 600, LBL_AT + 600, 700 + GROW + 600, 300 + 15 * 110 + 1100];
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
        : step === LAST ? TASKS[step] : typeIn(TASKS[step], el, step === 1 ? TASK_AT : RISE, TASK_MS) || ELL;
      prompt.classList.toggle("sm", step > 0);
      caret.style.display = step === LAST || step > 1 && el > RISE + TASKS[step].length * TASK_MS + 400 ? "none" : "";
      const place = (i, at) => { facs[i].style.transform = put(...(at || home(i))); };
      place(FIRST, step <= 1 ? BIG : step === 2 ? PAIR[0] : null);
      place(OTHER, step <= 2 ? PAIR[1] : null);
      tagText.textContent = step > 2 ? "Illustrative \u00b7 16 repos" : "Illustrative repos";
      wrap.classList.toggle("lit", step === LAST);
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
      "The prompt shrinks to a command bar and completes: make me a factory for this repo. One large factory rises: Copilot's sign on the top floor, two agent reviewers as two inspection storeys below, and a pull request on its short belt. The belt ends at the factory's own green door with a person in it: a person merges, every time.",
      "The prompt changes to another repo and a second factory rises beside the first. Copilot with 2 reviewers, and Claude with 3 reviewers. Each has its own green door, and at both a person merges.",
      "The prompt changes to each repo. The two factories shrink into their places and fourteen more rise around them, sixteen in all. Roof and sign show the engine, Copilot, Claude, Codex or Pi; storeys count the agent reviewers, one to four. No two match, but each has its own green door with a person. Tagged: Illustrative, 16 repos.",
      "The buildings quiet and all sixteen merge: one after another, each pull request goes through its own factory's green door and a green merge mark appears above it. Sixteen merges, a person at every door.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, o.direction < 0 || o.instant || window.CracktroDeck.reducedMotion(), how(k, n, o) === "enter"),
      describe: SAY,
    });
    return {
      id: "factory-of-factories",
      group: "scale",
      notes:
        "What: One prompt, \"/agentic-workflows make me a factory for this repo\", builds a factory: Copilot codes, two agent reviewers inspect, a pull request rides a belt to the factory's own green door where a person merges. For another repo the same prompt gives Claude with three reviewers. Then 16 illustrative repos (every mix of four engines and 1 to 4 reviewers): roof and sign show the engine, storeys count the reviewers. Last, all 16 pull requests go through their own doors. The doors are identical because the rule is: each repo keeps its own human merge.\nWhy: Copies are not clones: each repo tunes its factory (engine, number of reviewers), but the human merge is the one step every variant keeps.\nWhen: After the copying point in the band opener. Read the prompt aloud, compare the two factories, let the street rise, then pause on the sixteen merges before handing off to campaigns that coordinate many factories.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
