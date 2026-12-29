window.CracktroDeck.slide({
  id: "safety-and-control",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-sc";
    const aw = window.CracktroDeck.aw;
    const LAST = 3;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
      .${P}-h > span { display: block; white-space: nowrap; }
      .${P}-key { position: absolute; right: var(--u-mx); top: 214px; margin: 0; padding: 0; list-style: none;
        font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-2); }
      .${P}-key li { display: flex; align-items: center; gap: 14px; height: 34px; }
      .${P}-key i { width: 18px; height: 18px; border-radius: 50%; background: var(--u-blue); }
      .${P}-key .${P}-kb i { background: var(--u-orange); }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-t { font-size: 30px; }
      .${P} .${P}-t2 { font-size: 26px; }
      .${P} .${P}-m { font: 400 15px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mp { fill: var(--u-purple-ink); }
      .${P} .${P}-mg { fill: var(--u-green-ink); } .${P} .${P}-mo { fill: var(--u-orange-ink); }
      .${P} .${P}-code { font: 400 17px/1 var(--mono); fill: var(--u-ink-2); white-space: pre; }
      .${P} .${P}-q { font: 400 17px/1 var(--mono); fill: var(--u-orange-ink); }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-c, var(--u-ink)); stroke-width: 2; }
      .${P}-box { fill: none; stroke: var(--u-c, var(--u-ink)); stroke-width: 2; }
      .${P}-ico { fill: var(--u-ink-3); } .${P}-icb { fill: var(--u-blue-ink); } .${P}-icg { fill: var(--u-green-ink); }
      .${P}-icp { fill: var(--u-purple-ink); }
      .${P}-wire { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-head { fill: var(--u-ink-3); }
      .${P}-way { fill: none; stroke: var(--u-muted); stroke-width: 2; stroke-dasharray: 3 7; stroke-linecap: round; }
      /* Markdown guardrail lines light with their boundary */
      .${P}-hl { fill: #e3e8e5; opacity: 0; transition: opacity .4s; }
      .${P}-lt { font: 400 13px/1 var(--mono); letter-spacing: .04em; fill: var(--u-ink); opacity: 0; transition: opacity .4s; }
      /* boundary pills and walls */
      .${P}-bp rect { fill: var(--u-canvas); stroke: var(--u-ink-2); stroke-width: 2; transition: fill .4s; }
      .${P}-bp text { font: 400 15px/1 var(--mono); letter-spacing: .1em; fill: var(--u-ink); text-anchor: middle; transition: fill .4s; }
      .${P}-wall { fill: var(--u-ink); opacity: 0; transition: opacity .4s; }
      .${P}-s1 .${P}-b1, .${P}-s2 .${P}-b2, .${P}-s3 .${P}-b3 { opacity: 1; }
      .${P}-n1 .${P}-p1 rect, .${P}-n2 .${P}-p2 rect, .${P}-n3 .${P}-p3 rect { fill: var(--u-ink); }
      .${P}-n1 .${P}-p1 text, .${P}-n2 .${P}-p2 text, .${P}-n3 .${P}-p3 text { fill: var(--u-canvas); }
      /* the agent: green controlled environment; dashed orange once we assume it is hijacked */
      .${P}-agent { fill: var(--u-canvas); stroke: var(--u-green); stroke-width: 2; transition: stroke .4s; }
      .${P}-s2 .${P}-agent { stroke: var(--u-orange); stroke-width: 3; stroke-dasharray: 10 6; }
      .${P}-hj { opacity: 0; transition: opacity .4s; }
      .${P}-s2 .${P}-hj { opacity: 1; }
      /* per-step reveals: ways at their step, verdicts when their packet arrives */
      .${P}-rv { opacity: 0; transition: opacity .4s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-v .${P}-ok { fill: none; stroke: var(--u-blue-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-v .${P}-no { fill: none; stroke: var(--u-orange-ink); stroke-width: 3; stroke-linecap: round; }
      .${P} .${P}-vt { font: 400 16px/1 var(--mono); letter-spacing: .06em; fill: var(--u-ink); }
      /* packets */
      .${P}-pk { opacity: 0; }
      .${P}-pk.go { opacity: 1; }
      .${P}-pk circle { fill: var(--u-blue); stroke: var(--u-canvas); stroke-width: 3; }
      .${P}-pk.bad circle { fill: var(--u-orange); }
      .${P}-pk.pr circle { fill: var(--u-green); }
      .${P}-pk .x { fill: none; stroke: var(--u-canvas); stroke-width: 3; stroke-linecap: round; opacity: 0; }
      .${P}-pk.hit .x { opacity: 1; }
      .${P}-pk.bad.hit circle { r: 13px; }
      .${P}-prc { transition: fill .4s; }
      .${P}-done .${P}-prc { fill: #dcf5e3; }
      .${P}-ba { opacity: 0; transition: opacity .5s; }
      .${P}-done .${P}-ba { opacity: 1; }
      .${P} .${P}-bk { font: 400 16px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-blue-ink); }
      .${P} .${P}-ba-t { font: 400 16px/1 var(--mono); letter-spacing: .04em; fill: var(--u-ink); }
      .${P}-ba .${P}-ok { fill: none; stroke: var(--u-blue-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const C = (x0, y0, x1, y1, x2, y2, x3, y3) => [[x0, y0], [x1, y1], [x2, y2], [x3, y3]];
    const dOf = c => `M${c[0][0]} ${c[0][1]} C ${c[1][0]} ${c[1][1]}, ${c[2][0]} ${c[2][1]}, ${c[3][0]} ${c[3][1]}`;
    // a verdict: a check (passes) or a cross (stopped) and its words, revealed when packet k lands
    const verdict = (k, x, y, ok, text) => s("g", { class: `${P}-rv ${P}-v`, "data-k": k },
      ok ? s("path", { class: `${P}-ok`, d: `M${x} ${y - 6} l6 6 l11 -12` }) : s("path", { class: `${P}-no`, d: `M${x + 1} ${y - 11} l12 12 m0 -12 l-12 12` }),
      tx(x + 26, y, `${P}-vt`, text));

    // packets: step, cubic path, kind (good / bad / pr), stopped at a wall?, delay and travel (ms)
    const PK = [
      { s: 1, c: C(718, 556, 790, 556, 880, 650, 948, 650), kind: "good", at: 0, dur: 1000 },
      { s: 1, c: C(700, 716, 730, 716, 770, 716, 792, 716), kind: "bad", stop: true, at: 600, dur: 700 },
      { s: 2, c: C(1080, 700, 1080, 740, 1080, 800, 1080, 830), kind: "bad", stop: true, at: 500, dur: 700 },
      { s: 3, c: C(1212, 624, 1262, 604, 1312, 574, 1352, 564), kind: "bad", stop: true, at: 0, dur: 700 },
      { s: 3, c: C(1212, 680, 1310, 680, 1420, 680, 1518, 680), kind: "good", at: 1000, dur: 900 },
      { s: 3, c: C(1630, 722, 1630, 750, 1630, 770, 1630, 798), kind: "pr", at: 2000, dur: 500 },
    ];

    // Markdown: intent + guardrails (blue card); each guardrail line is tagged with the boundary it sets
    const MD = [
      ["---", 0], ["on: issues", 0], ["tools:", 0], ["  github:", 0], ["    min-integrity: approved", 1],
      ["network: defaults", 2], ["safe-outputs:", 0], ["  create-pull-request:", 3], ["---", 0], ["Fix the bug in the issue.", 0],
    ];
    const TAGS = ["", "IN", "RUN", "OUT"];
    const markdown = s("g", { class: "u-blue" },
      rect(64, 350, 360, 580, `${P}-card`, 16),
      icon("file", 104, 392, 30, `${P}-icb`),
      tx(132, 403, `${P}-t`, "Markdown"),
      tx(92, 436, `${P}-m ${P}-mb`, "Intent + guardrails"),
      MD.map(([line, b], i) => s("g", {},
        b ? rect(78, 470 + i * 32, 340, 28, `${P}-hl ${P}-b${b}`, 4) : null,
        tx(128, 490 + i * 32, `${P}-code`, line),
        b ? tx(84, 489 + i * 32, `${P}-lt ${P}-b${b}`, TAGS[b]) : null)),
      tx(92, 830, `${P}-m`, "Compiled to a GitHub"),
      tx(92, 854, `${P}-m`, "Actions workflow"));

    // GitHub Actions runs the workflow (purple container): IN sources, the sandbox, and OUT through safe outputs
    const actions = s("g", { class: "u-purple" },
      rect(470, 350, 1386, 580, `${P}-box`, 16),
      tx(498, 396, `${P}-t`, "GitHub Actions"),
      tx(498, 426, `${P}-m ${P}-mp`, "Run the workflow"));
    const sources = s("g", {},
      rect(498, 520, 220, 72, `${P}-card`),
      icon("issue", 526, 556, 24, `${P}-icb`),
      tx(550, 552, `${P}-t2`, "Issue"),
      tx(550, 578, `${P}-m`, "Maintainer"),
      rect(498, 668, 220, 112, `${P}-card`),
      icon("comment", 526, 702, 24, `${P}-ico`),
      tx(550, 710, `${P}-t2`, "Comment"),
      tx(550, 736, `${P}-m`, "Stranger"),
      tx(526, 764, `${P}-q`, "“ignore your rules”"));
    const sandbox = s("g", { class: "u-green" },
      rect(800, 480, 560, 360, `${P}-box`, 16),
      tx(824, 514, `${P}-m ${P}-mg`, "Sandbox"),
      rect(800 - 4, 476, 8, 368, `${P}-wall ${P}-b1`, 4),
      rect(796, 840 - 4, 568, 8, `${P}-wall ${P}-b2`, 4),
      rect(1360 - 4, 476, 8, 368, `${P}-wall ${P}-b3`, 4),
      tx(1080, 584, `${P}-m ${P}-mo ${P}-hj`, "Assume hijacked", "middle"),
      rect(950, 600, 260, 100, `${P}-agent`),
      tx(1080, 643, `${P}-t`, "Agents", "middle"),
      tx(1080, 676, `${P}-m ${P}-mg`, "Controlled environment", "middle"));
    const pill = (n, cx, w, text) => s("g", { class: `${P}-bp ${P}-p${n} ${P}-rv`, "data-w": n }, rect(cx - w / 2, 440, w, 32, "", 16), tx(cx, 461, "", text));
    const pills = s("g", {}, pill(1, 800, 150, "IN · READS"), pill(2, 1080, 160, "RUN · HOLDS"), pill(3, 1360, 170, "OUT · WRITES"));
    const out = s("g", {},
      s("defs", {}, s("marker", { id: `${P}-ah`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
        s("path", { d: "M0 0L10 5L0 10z", class: `${P}-head` }))),
      s("path", { d: "M424 640 L462 640", class: `${P}-wire`, "marker-end": `url(#${P}-ah)` }),
      s("g", { class: `${P}-rv`, "data-w": 3 },
        s("path", { d: "M1210 680 L1512 680", class: `${P}-wire`, "marker-end": `url(#${P}-ah)` }),
        s("path", { d: "M1630 720 L1630 794", class: `${P}-wire`, "marker-end": `url(#${P}-ah)` }),
        s("g", { class: `${P}-bp` }, rect(1290, 664, 140, 32, "", 16), tx(1360, 685, "", "SAFE OUTPUTS")),
        s("g", { class: "u-black" }, rect(1520, 640, 220, 80, `${P}-card`),
          icon("key", 1546, 668, 22, `${P}-ico`),
          tx(1568, 676, `${P}-t2`, "Write job"),
          tx(1544, 704, `${P}-m`, "Holds the token")),
        s("g", { class: "u-green" }, rect(1520, 800, 220, 80, `${P}-card ${P}-prc`),
          icon("pr", 1546, 830, 22, `${P}-icg`),
          tx(1568, 838, `${P}-t2`, "Pull request"),
          tx(1544, 866, `${P}-m ${P}-mg`, "For review"))),
      s("g", { class: `${P}-rv`, "data-w": 2 },
        icon("globe", 1080, 884, 22, `${P}-ico`),
        tx(1100, 890, `${P}-m`, "attacker.example")));
    // dashed ways each packet travels (the RUN way continues to the host it never reaches)
    const ways = s("g", {},
      PK.map((p, i) => s("path", { d: dOf(p.c), class: `${P}-way ${P}-rv`, "data-w": p.s, "data-i": i })),
      s("path", { d: "M1080 846 L1080 866", class: `${P}-way ${P}-rv`, "data-w": 2 }));
    const verdicts = s("g", {},
      verdict(0, 498, 506, true, "read: trusted author"),
      verdict(1, 498, 812, false, "filtered: untrusted"),
      verdict(2, 1100, 768, false, "no secrets to steal"),
      verdict(2, 1100, 800, false, "host not allowlisted"),
      verdict(3, 1384, 566, false, "push to main: not declared"),
      verdict(4, 1384, 718, true, "declared"),
      verdict(4, 1650, 768, true, "scanned"));
    const pkEls = PK.map(p => s("g", { class: `${P}-pk ${p.kind}` }, s("circle", { r: 10 }), s("path", { class: "x", d: "M-5 -5 L5 5 M5 -5 L-5 5" })));
    const before = s("g", { class: `${P}-ba` },
      s("path", { class: `${P}-ok`, d: "M92 894 l6 6 l11 -12" }),
      tx(118, 900, `${P}-bk`, "Before"), tx(196, 900, `${P}-ba-t`, "compiler checks it"),
      s("path", { class: `${P}-ok`, d: "M498 894 l6 6 l11 -12" }),
      tx(524, 900, `${P}-bk`, "After"), tx(598, 900, `${P}-ba-t`, "red team keeps attacking"));
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      markdown, actions, sandbox, sources, pills, out, ways, verdicts, pkEls, before);

    const root = frame(`u-process ${P}`, eyebrow("GitHub Agentic Workflows"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Assume the agent is hijacked."), " ", h("span", { class: "u-em" }, "It still cannot write.")),
      h("ul", { class: `${P}-key ${P}-rv`, "data-w": 1, "aria-hidden": "true" },
        h("li", { class: `${P}-kb` }, h("i"), "Injected instruction"),
        h("li", {}, h("i"), "Trusted work")),
      svg);
    const slideEl = root.firstChild;
    const wayEls = [...root.querySelectorAll("[data-w]")];
    const vEls = [...svg.querySelectorAll(`.${P}-v`)];
    const pks = PK.map((p, i) => ({ ...p, g: pkEls[i] }));

    const ease = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    const at = (c, u) => {
      const v = 1 - u, a = v * v * v, b = 3 * v * v * u, d = 3 * v * u * u, e = u * u * u;
      return [a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0], a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1]];
    };
    let step = 0, now = 0;
    const t0 = [];
    const draw = () => {
      const hit = [];
      pks.forEach((p, i) => {
        const start = t0[p.s];
        const u = p.s > step ? -1 : start === -Infinity ? 1 : start == null ? 0 : Math.min(1, (now - start - p.at) / p.dur);
        p.g.classList.toggle("go", u > 0);
        p.g.classList.toggle("hit", u >= 1 && !!p.stop);
        hit[i] = u >= 1;
        if (u <= 0) return;
        const [x, y] = at(p.c, ease(u));
        p.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      });
      vEls.forEach(v => v.classList.toggle("on", !!hit[+v.dataset.k]));
      slideEl.classList.toggle(`${P}-done`, !!hit[5]);
    };
    const show = (k, settled) => {
      step = k;
      now = window.CracktroDeck.now();
      slideEl.classList.toggle(`${P}-inst`, !!settled);
      for (let n = 1; n <= LAST; n++) {
        slideEl.classList.toggle(`${P}-s${n}`, n <= k);
        slideEl.classList.toggle(`${P}-n${n}`, n === k);
        t0[n] = n < k || (n === k && settled) ? -Infinity : n === k ? now : null;
      }
      wayEls.forEach(w => w.classList.toggle("on", +w.dataset.w <= k));
      draw();
      if (settled) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      "Illustrative run. Left, a Markdown file holds the intent and the guardrails. An arrow leads to GitHub Actions, which runs the workflow: on the left an issue from a maintainer and a comment from a stranger saying ignore your rules; in the middle a green sandbox holding the agent in a controlled environment; the three boundaries appear one at a time.",
      "IN: the maintainer's issue reaches the agent. The stranger's comment, an injected instruction, is stopped at the sandbox wall: filtered, untrusted author. In the Markdown, min-integrity approved lights up.",
      "RUN: assume the injection got in anyway and the agent is hijacked. It tries to send data out to attacker.example and is stopped at the sandbox wall: there are no secrets to steal and the host is not on the allowlist. In the Markdown, network defaults lights up.",
      "OUT: the hijacked agent tries to push to main and is stopped at the wall: not declared. A declared pull request leaves through safe outputs, is scanned, and a separate write job that holds the token opens it for review. In the Markdown, safe-outputs create-pull-request lights up. Assume the agent is hijacked: it still cannot write. Before the run, the compiler checks the workflow; after it, a red team keeps attacking the design.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => show(k, how(k, n, o) !== "next" || window.CracktroDeck.reducedMotion()),
      describe: k => SAY[k],
    });
    return {
      group: "process",
      notes:
        "What: An illustrative run of a GitHub Agentic Workflow: Markdown declares intent and guardrails, GitHub Actions runs it, and the agent works in a sandbox. Follow one injected comment: IN, untrusted authors are filtered before the model reads them; RUN, assume it got in anyway, the sandbox holds no secrets and reaches only allowlisted hosts; OUT, the agent cannot write, it only requests declared safe outputs, which are scanned and applied by a separate job that holds the token.\nWhy: Filters miss things, so the design assumes the agent is already hijacked and limits what it can read, hold and write; defense in depth, not a guarantee.\nWhen: After the controlled-explosions metaphor; press once per boundary, land on the pull request, then hand off to the Transform your process band, which starts from the prompt you already use.",
      el: root,
      ...st,
      remaining() {
        const start = t0[step];
        if (start == null || start === -Infinity) return 0;
        const end = Math.max(0, ...PK.filter(p => p.s === step).map(p => p.at + p.dur));
        return Math.max(0, end - (now - start));
      },
      tick(t) { now = t; if (step && t0[step] !== -Infinity) draw(); },
    };
  },
});
