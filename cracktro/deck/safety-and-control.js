window.CracktroDeck.slide({
  id: "safety-and-control",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame, uid, url }) => {
    const P = "s-sc";
    const aw = window.CracktroDeck.aw;
    const LAST = 3;
    // vault, slide pixels: outer box, wall thickness, and the slot in the OUT wall
    const X0 = 590, X1 = 1320, Y0 = 318, Y1 = 928, T = 120;
    const SLOT = 706, SLOT_H = 72;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
      .${P}-h > span { display: block; white-space: nowrap; }
      .${P}-tag { position: absolute; right: var(--u-mx); top: calc(var(--u-my) - 10px); --u-c: var(--u-ink-2); color: var(--u-ink-2); }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-t { font-size: 36px; }
      .${P} .${P}-t2 { font-size: 28px; fill: var(--u-ink-2); }
      .${P} .${P}-t3 { font-size: 32px; }
      .${P} .${P}-quote { font-size: 38px; fill: var(--u-orange-ink); }
      .${P} .${P}-hj { font-size: 34px; fill: var(--u-orange-ink); }
      .${P} .${P}-rule { font: 400 26px/1 var(--mono); fill: var(--u-ink); }
      .${P} .${P}-w { font: 400 42px/1 var(--display); letter-spacing: -0.02em; fill: var(--u-canvas); }
      .${P} .${P}-wt { font-size: 30px; fill: var(--u-canvas); }
      .${P} .${P}-wr { font: 400 28px/1 var(--mono); fill: var(--u-canvas); }
      .${P}-ico { fill: var(--u-ink-2); } .${P}-icg { fill: var(--u-green-ink); } .${P}-icw { fill: var(--u-canvas); }
      .${P}-plan { fill: none; stroke: var(--u-ink-3); stroke-width: 3; stroke-dasharray: 4 12; stroke-linecap: round; }
      .${P}-plan { transition: opacity .4s; } .${P}-s3 .${P}-plan { opacity: 0; }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
      .${P}-say { fill: var(--u-canvas); stroke: var(--u-orange); stroke-width: 4; stroke-linejoin: round; }
      .${P}-prc { fill: color-mix(in srgb, var(--u-green) 14%, var(--u-canvas)); stroke: var(--u-green); stroke-width: 4; }
      /* the hijacked agent */
      .${P}-bot { fill: var(--u-orange); }
      .${P}-botl { fill: none; stroke: var(--u-orange); stroke-width: 12; stroke-linecap: round; }
      .${P}-face { fill: var(--u-canvas); }
      .${P}-teeth { fill: none; stroke: var(--u-canvas); stroke-width: 10; stroke-linejoin: round; stroke-linecap: round; }
      /* walls slide in, one per step */
      .${P}-wall { opacity: 0; transition: transform .55s cubic-bezier(.5,0,.2,1), opacity .15s; }
      .${P}-wall > path { fill: var(--u-ink); stroke: var(--u-canvas); stroke-width: 4; }
      .${P}-w1 { transform: translateX(-150px); } .${P}-w3 { transform: translateX(150px); }
      .${P}-w2a { transform: translateY(-60px); } .${P}-w2b { transform: translateY(110px); }
      .${P}-s1 .${P}-w1, .${P}-s2 .${P}-w2a, .${P}-s2 .${P}-w2b, .${P}-s3 .${P}-w3 { opacity: 1; transform: none; }
      /* step groups: appear with their wall, step back once the next wall is the subject */
      .${P}-g { opacity: 0; transition: opacity .4s; }
      .${P}-s1 .${P}-g1, .${P}-s2 .${P}-g2, .${P}-s3 .${P}-g3 { opacity: 1; }
      .${P}-s2 .${P}-g0, .${P}-s2 .${P}-g1, .${P}-s3 .${P}-g2 { opacity: .5; }
      .${P}-g0 { transition: opacity .4s; }
      .${P}-rv { opacity: 0; transition: opacity .3s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-no { fill: none; stroke: var(--u-orange); stroke-width: 6; stroke-linecap: round; }
      .${P}-ok { fill: none; stroke: var(--u-green-ink); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-trail { fill: none; stroke: var(--u-orange); stroke-width: 5; stroke-linejoin: round; }
      .${P}-pass { fill: none; stroke: var(--u-green); stroke-width: 6; }
      .${P}-headg { fill: var(--u-green); }
      .${P}-ball { fill: var(--u-orange); stroke: var(--u-canvas); stroke-width: 4; }
      .${P}-tok rect { fill: var(--u-green); stroke: var(--u-canvas); stroke-width: 4; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const cross = (x, y) => s("path", { class: `${P}-no`, d: `M${x} ${y - 20} l20 20 m0 -20 l-20 20` });
    const rule = (x, y, text) => [icon("file", x + 12, y - 9, 26, `${P}-ico`), tx(x + 34, y, `${P}-rule`, text)];

    // one attack per step: from, impact on the wall, rest after the bounce
    const HIT = [
      null,
      { from: [468, 590], hit: [X0 - 22, 590], rest: [500, 690], burst: [X0, 590, -1, 0] },
      { from: [1050, 712], hit: [1088, Y1 - T - 22], rest: [1166, 766], burst: [1090, Y1 - T, 0, -1] },
      { from: [1096, 582], hit: [X1 - T - 22, 548], rest: [1112, 472], burst: [X1 - T, 546, -1, 0] },
    ];
    const FLY_AT = 600, FLY = 420, BACK = 420;
    const PASS_AT = FLY_AT + FLY + BACK + 200, PASS = 1000, PR_AT = PASS_AT + PASS + 250;
    const attacks = HIT.map(a => {
      if (!a) return null;
      const L1 = Math.hypot(a.hit[0] - a.from[0], a.hit[1] - a.from[1]), L2 = Math.hypot(a.rest[0] - a.hit[0], a.rest[1] - a.hit[1]);
      const [bx, by, nx, ny] = a.burst;
      const trail = s("path", { class: `${P}-trail`, d: `M${a.from} L${a.hit} L${a.rest}`, "stroke-dasharray": `${L1 + L2} ${L1 + L2}` });
      // sparks fan out from the wall face, back along its normal
      const burst = s("path", { class: `${P}-no ${P}-rv`, d: [-62, 62].map(deg => {
        const r = deg * Math.PI / 180, dx = nx * Math.cos(r) - ny * Math.sin(r), dy = nx * Math.sin(r) + ny * Math.cos(r);
        return `M${(bx + dx * 30).toFixed(1)} ${(by + dy * 30).toFixed(1)} l${(dx * 26).toFixed(1)} ${(dy * 26).toFixed(1)}`;
      }).join(" ") });
      const ball = s("circle", { r: 20, class: `${P}-ball` });
      return { ...a, L1, L2, trail, burst, ball, el: s("g", {}, trail, burst, ball) };
    });

    const CX = (X0 + X1) / 2;
    const agent = s("g", {},
      s("path", { d: `M${CX} 512 V478`, class: `${P}-botl` }),
      s("circle", { cx: CX, cy: 466, r: 16, class: `${P}-bot` }),
      rect(CX - 116, 508, 232, 208, `${P}-bot`, 44),
      s("path", { class: `${P}-face`, d: `M${CX - 76} 566 L${CX - 18} 594 V616 H${CX - 76} Z M${CX + 76} 566 L${CX + 18} 594 V616 H${CX + 76} Z` }),
      s("path", { class: `${P}-teeth`, d: `M${CX - 60} 668 l20 -16 l20 16 l20 -16 l20 16 l20 -16 l20 16` }),
      tx(CX - 60, 772, `${P}-hj`, "Hijacked agent", "middle"));

    const wall = (n, d, ...kids) => s("g", { class: `${P}-wall ${P}-w${n}` }, s("path", { d }), ...kids);
    const block = (x, y, w, ht) => `M${x} ${y}h${w}v${ht}h${-w}z`;
    const walls = s("g", {},
      wall("1", block(X0, Y0, T, Y1 - Y0), tx(X0 + T / 2, 480, `${P}-w`, "IN", "middle")),
      // the OUT wall is two blocks with one slot between them
      wall("3", block(X1 - T, Y0, T, SLOT - SLOT_H / 2 - Y0) + block(X1 - T, SLOT + SLOT_H / 2, T, Y1 - SLOT - SLOT_H / 2),
        tx(X1 - T / 2, 480, `${P}-w`, "OUT", "middle")),
      wall("2a", block(X0, Y0, X1 - X0, 80), tx(CX, Y0 + 51, `${P}-wt`, "No secrets inside", "middle")),
      wall("2b", block(X0, Y1 - T, X1 - X0, T),
        tx(X0 + 40, Y1 - T / 2 + 18, `${P}-w`, "RUN"),
        icon("file", X0 + 330, Y1 - T / 2, 28, `${P}-icw`),
        tx(X0 + 356, Y1 - T / 2 + 10, `${P}-wr`, "network: defaults")));

    const intro = s("g", { class: `${P}-g0` },
      s("path", { class: `${P}-say`, d: "M80 440 H424 Q440 440 440 456 V574 L468 590 L440 606 V624 Q440 640 424 640 H80 Q64 640 64 624 V456 Q64 440 80 440 Z" }),
      tx(92, 506, `${P}-t2`, "Stranger’s comment"),
      tx(92, 578, `${P}-quote`, "“ignore your rules”"));
    const inG = s("g", { class: `${P}-g ${P}-g1` },
      attacks[1].el,
      s("g", { class: `${P}-rv`, "data-k": 1 }, cross(66, 742), tx(102, 744, `${P}-t`, "Untrusted: filtered"), rule(64, 796, "min-integrity: approved")));
    const runG = s("g", { class: `${P}-g ${P}-g2` },
      attacks[2].el,
      s("g", { class: `${P}-rv`, "data-k": 2 }, cross(700, 988), tx(736, 990, `${P}-t`, "attacker.example: not allow-listed")));
    const pass = s("path", { class: `${P}-pass`, d: `M1074 ${SLOT} H1484`, pathLength: 1, "stroke-dasharray": "1 1" });
    const token = s("g", { class: `${P}-tok` }, rect(-32, -25, 64, 50, "", 12), icon("pr", 0, 0, 30, `${P}-icw`));
    const outG = s("g", { class: `${P}-g ${P}-g3` },
      attacks[3].el,
      s("g", { class: `${P}-rv`, "data-k": 3 }, cross(1350, 480), tx(1386, 482, `${P}-t`, "Push to main: not declared")),
      s("g", { class: `${P}-rv`, "data-p": PASS_AT }, rule(1350, 612, "create-pull-request")),
      pass,
      s("g", { class: `${P}-rv`, "data-p": PASS_AT + PASS * .85 },
        s("path", { class: `${P}-headg`, d: `M1494 ${SLOT} l-24 -13 v26 z` }),
        s("path", { class: `${P}-ok`, d: "M1336 758 l8 8 l15 -17" }), tx(1368, 767, `${P}-t2`, "scanned")),
      rect(1496, 644, 360, 124, `${P}-card`, 16),
      icon("key", 1538, 690, 34, `${P}-ico`),
      tx(1566, 702, `${P}-t ${P}-t3`, "Separate write job"),
      tx(1566, 742, `${P}-t2`, "holds the token"),
      s("g", { class: `${P}-rv`, "data-p": PR_AT },
        s("path", { class: `${P}-pass`, d: "M1676 768 V826", "marker-end": url("ah") }),
        rect(1496, 838, 360, 124, `${P}-prc`, 16),
        icon("pr", 1538, 884, 34, `${P}-icg`),
        tx(1572, 896, `${P}-t`, "Pull request"),
        tx(1572, 936, `${P}-t2`, "for your review")),
      token);

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, s("marker", { id: uid("ah"), viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 4, markerHeight: 4, orient: "auto" },
        s("path", { d: "M0 0L10 5L0 10z", class: `${P}-headg` }))),
      rect(X0 + T / 2, Y0 + 40, X1 - X0 - T, Y1 - Y0 - 40 - T / 2, `${P}-plan`, 8),
      s("g", { class: `${P}-sb` }, tx(CX, 440, `${P}-t2`, "Sandbox on GitHub Actions", "middle")),
      intro, inG, walls, agent, runG, outG);

    const root = frame(`u-process ${P}`, eyebrow("GitHub Agentic Workflows"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Assume the agent is hijacked."), " ", h("span", { class: "u-em" }, "It still cannot write directly.")),
      h("span", { class: `u-pill ${P}-tag` }, "Illustrative run · defense in depth, not a guarantee"),
      svg);
    const slideEl = root.firstChild;
    const verdicts = [...svg.querySelectorAll("[data-k]")], passEls = [...svg.querySelectorAll("[data-p]")];

    const clamp = u => Math.max(0, Math.min(1, u));
    const lerp = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    let step = 0, now = 0, start = -Infinity;
    const elapsed = n => (n < step ? Infinity : n > step ? -1 : now - start);
    const draw = () => {
      for (let n = 1; n <= LAST; n++) {
        const a = attacks[n], t = elapsed(n) - FLY_AT;
        const u = clamp(t / FLY) ** 2, v = 1 - (1 - clamp((t - FLY) / BACK)) ** 2, hit = t >= FLY;
        const [x, y] = hit ? lerp(a.hit, a.rest, v) : lerp(a.from, a.hit, u);
        a.ball.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        a.ball.style.visibility = a.trail.style.visibility = t > 0 ? "" : "hidden";
        a.trail.setAttribute("stroke-dashoffset", (a.L1 * (1 - u) + a.L2 * (1 - v)).toFixed(1));
        a.burst.classList.toggle("on", hit);
        verdicts.forEach(g => +g.dataset.k === n && g.classList.toggle("on", hit));
      }
      const t = elapsed(3), u = clamp((t - PASS_AT) / PASS), e = u * u * (3 - 2 * u);
      pass.setAttribute("stroke-dashoffset", (1 - e).toFixed(3));
      pass.style.visibility = t >= PASS_AT ? "" : "hidden";
      token.setAttribute("transform", `translate(${(1100 + e * 160).toFixed(1)} ${SLOT})`);
      token.style.visibility = t >= PASS_AT ? "" : "hidden";
      passEls.forEach(g => g.classList.toggle("on", t >= +g.dataset.p));
    };
    const show = (k, settled) => {
      step = k;
      now = window.CracktroDeck.now();
      start = settled ? -Infinity : now;
      slideEl.classList.toggle(`${P}-inst`, !!settled);
      for (let n = 1; n <= LAST; n++) slideEl.classList.toggle(`${P}-s${n}`, n <= k);
      draw();
      if (settled) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      "Illustrative run. A large orange robot, the hijacked agent, stands inside the dotted outline of a sandbox on GitHub Actions. On the left, a stranger's comment says: ignore your rules. No walls are up yet.",
      "IN: a thick black wall slides in on the left. The stranger's comment flies at it and bounces off: untrusted, filtered. The Markdown line that sets this wall is min-integrity: approved.",
      "RUN: assume the injection got in anyway. A thick floor and lid close, with no secrets inside. The hijacked agent's call to attacker.example hits the floor and bounces back: not allow-listed. The Markdown line is network: defaults.",
      "OUT: the last thick wall closes on the right, with a single slot. The agent's push to main bounces off: not declared. Only a declared pull request, create-pull-request, passes through the slot; it is scanned, and a separate write job that holds the token opens it for your review. The hijacked agent still cannot write directly.",
    ];
    const END = [0, FLY_AT + FLY + BACK, FLY_AT + FLY + BACK, PR_AT + 300];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, how(k, n, o) !== "next" || window.CracktroDeck.reducedMotion()),
      describe: k => SAY[k],
    });
    return {
      group: "process",
      notes:
        "What: An illustrative run of a GitHub Agentic Workflow: Markdown declares intent and guardrails, GitHub Actions runs it, and the agent works in a sandbox. Three walls, one attack each: IN, untrusted authors are filtered before the model reads them (tools: github: min-integrity: approved), while a maintainer's issue still gets through; RUN, assume it got in anyway, the sandbox holds no secrets and reaches only allowlisted hosts (network: defaults); OUT, the agent cannot write directly, it only requests declared safe outputs (safe-outputs: create-pull-request), which are scanned and applied by a separate job that holds the token. The rest of the example file: on: issues, then the task, 'Fix the bug in the issue.' It compiles to a GitHub Actions workflow. Before the run the compiler checks it; after it, a red team keeps attacking.\nWhy: Filters miss things, so the design assumes the agent is already hijacked and limits what it can read, hold and write; defense in depth, not a guarantee. A bad proposal can still reach the pull request, so a person reviews it.\nWhen: After the controlled-explosions metaphor; press once per wall, land on the pull request, then hand off to the Transform your process band, which starts from the prompt you already use.",
      el: root,
      ...st,
      remaining() { return start === -Infinity ? 0 : Math.max(0, END[step] - (now - start)); },
      tick(t) { now = t; if (step && start !== -Infinity) draw(); },
    };
  },
});
