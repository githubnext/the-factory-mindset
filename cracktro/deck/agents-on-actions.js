window.CracktroDeck.slide({
  id: "agents-on-actions",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame, uid, url }) => {
    const P = "s-agents-on-actions";
    // side view, slide pixels (1920 x 1080): overhead hoist rail, open engine bay, firewall bulkhead, rear gate
    const RAIL_Y = 372, LIFT = 330;
    const CHAIN_TOP = RAIL_Y + 34, CHAIN_K = (735 - LIFT - CHAIN_TOP) / (735 - CHAIN_TOP);
    const BAY = [500, 735], EW = 400, EH = 160;
    const PARK_DX = 960, WAIT_DX = -480;
    const PIPE_Y = 945, GATE_X = 1484, GW = 236;
    const CSS = `
      .u-slide .${P}-h { font-size: 78px; line-height: 1.1; }
      .${P}-h > span { display: block; white-space: nowrap; }
      .${P} { --${P}-bodyfill: color-mix(in srgb, var(--u-ink) 5%, var(--u-canvas)); }
      .${P}-scene { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; pointer-events: none; }
      .${P}-scene text { paint-order: stroke; stroke: var(--${P}-halo, var(--u-canvas)); stroke-width: 5px; stroke-linejoin: round; }
      .${P}-onbody { --${P}-halo: var(--${P}-bodyfill); }
      .${P}-k { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P}-kb { fill: var(--u-blue-ink); }
      .${P}-t { font: 400 30px/1 var(--sans); fill: var(--u-ink); }
      .${P}-d { font: 400 22px/1 var(--sans); fill: var(--u-ink-2); }
      .${P}-rail { fill: var(--u-ink); }
      .${P}-scene .${P}-railt { font: 400 20px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; fill: var(--u-canvas); stroke: none; }
      .${P}-trolley { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
      .${P}-chain { fill: none; stroke: var(--u-ink-2); stroke-width: 7; stroke-dasharray: 12 5; transform-box: fill-box; transform-origin: top; transition: transform .8s cubic-bezier(.45,0,.3,1); }
      .${P}-cop .${P}-chain { transition-delay: .35s; }
      .${P}-s1 .${P}-cop .${P}-chain, .${P}-cla .${P}-chain { transform: scaleY(${CHAIN_K}); }
      .${P}-cla .${P}-chain { transition-delay: 2s; }
      .${P}-s1 .${P}-cla .${P}-chain { transform: none; }
      .${P}-hook { fill: none; stroke: var(--u-ink); stroke-width: 5; }
      .${P}-body { fill: var(--${P}-bodyfill); stroke: var(--u-ink); stroke-width: 5; stroke-linejoin: round; }
      .${P}-hull { fill: none; stroke: var(--u-ink); stroke-width: 5; stroke-linejoin: round; }
      .${P}-bay { fill: var(--u-canvas); stroke: var(--u-blue-ink); stroke-width: 4; stroke-dasharray: 14 8; }
      .${P}-glass { fill: color-mix(in srgb, var(--u-blue-ink) 40%, var(--u-ink)); }
      .${P}-tyre { fill: var(--u-ink); }
      .${P}-hub { fill: var(--u-canvas); }
      .${P}-ground { stroke: var(--u-ink-3); stroke-width: 3; }
      .${P}-belt { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
      .${P}-beltl { fill: none; stroke: var(--u-ink); stroke-width: 2; stroke-dasharray: 10 8; }
      .${P}-leg { stroke: var(--u-ink); stroke-width: 9; }
      .${P}-blk { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; transition: fill .4s, stroke .4s; }
      .${P}-fin { fill: var(--u-ink-3); transition: fill .4s; }
      .${P}-name { font: 400 38px/1 var(--display); fill: var(--u-ink); }
      .${P}-tag { font: 400 20px/1 var(--mono); letter-spacing: .08em; fill: var(--u-ink-2); }
      .${P}-x, .${P}-y { transition: transform .8s cubic-bezier(.45,0,.3,1); }
      .${P}-cop .${P}-y { transition-delay: .35s; }
      .${P}-cop.${P}-x { transition: transform .8s cubic-bezier(.45,0,.3,1) 1.15s; }
      .${P}-cla .${P}-y { transition-delay: 2s; }
      .${P}-cla { opacity: 0; visibility: hidden; transition: transform .8s cubic-bezier(.45,0,.3,1) 1.15s, opacity .3s 1s, visibility 0s 1s; }
      .${P}-s1 .${P}-cla { opacity: 1; visibility: visible; }
      .${P}-s1 .${P}-cop .${P}-blk { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-dasharray: 12 8; transition-delay: 2s; }
      .${P}-s1 .${P}-cop text { opacity: .5; transition: opacity .5s 2s; }
      .${P}-s1 .${P}-cop .${P}-fin { fill: none; stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 4 4; transition-delay: 2s; }
      .${P}-s2 .${P}-cla .${P}-blk { fill: color-mix(in srgb, var(--u-orange) 14%, var(--u-canvas)); stroke: var(--u-orange); }
      .${P}-s2 .${P}-cla .${P}-fin { fill: var(--u-orange); }
      .${P}-guard { fill: var(--u-blue-ink); }
      .${P}-lamp { fill: var(--u-mustard); stroke: var(--u-ink); stroke-width: 2; }
      .${P}-guardo { fill: var(--u-canvas); stroke: var(--u-blue-ink); stroke-width: 4; }
      .${P}-bolt { fill: var(--u-canvas); stroke: var(--u-blue-ink); stroke-width: 3; }
      .${P}-hose { fill: none; stroke: var(--u-blue-ink); stroke-width: 7; stroke-linecap: round; }
      .${P}-pinned { transition: filter .5s; }
      .${P}-s1 .${P}-pinned { filter: drop-shadow(0 0 16px var(--u-blue)) drop-shadow(0 0 4px var(--u-blue)); transition-delay: 2.9s; }
      .${P}-pinned .${P}-bolt { transform-box: fill-box; transform-origin: center; }
      .${P}-s1 .${P}-pinned .${P}-bolt { fill: var(--u-blue); transition: fill .2s 2.9s; animation: ${P}-clunk .5s ease-out 2.9s; }
      @keyframes ${P}-clunk { 0%, 100% { transform: scale(1); } 35% { transform: scale(2.1); } }
      .${P}-legend { opacity: 0; transition: opacity .45s; }
      .${P}-s1 .${P}-station { animation: ${P}-away 2.9s step-end; }
      @keyframes ${P}-away { 0% { visibility: hidden; } 100% { visibility: visible; } }
      .${P}-lead { fill: none; stroke: var(--u-blue-ink); stroke-width: 3; stroke-dasharray: 6 6; }
      .${P}-s1 .${P}-legend { opacity: 1; transition-delay: 3s; }
      .${P}-legk { font: 700 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-blue-ink); }
      .${P}-pipe { fill: none; stroke: var(--u-ink-2); stroke-width: 10; stroke-linecap: round; }
      .${P}-flow { fill: none; stroke: var(--u-green); stroke-width: 10; stroke-linecap: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.1s cubic-bezier(.45,0,.3,1) .5s; }
      .${P}-s2 .${P}-flow { stroke-dashoffset: 0; }
      .${P}-s2 .${P}-gate { fill: color-mix(in srgb, var(--u-green) 12%, var(--u-canvas)); stroke: var(--u-green); transition: fill .4s 1.4s, stroke .4s 1.4s; }
      .${P}-checked { font: 400 20px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-green-ink); opacity: 0; transition: opacity .35s; }
      .${P}-s2 .${P}-checked { opacity: 1; transition-delay: 1.5s; }
      .${P}-out { fill: none; stroke: var(--u-green); stroke-width: 4; opacity: 0; transition: opacity .3s; }
      .${P}-s2 .${P}-out { opacity: 1; transition-delay: 1.6s; }
      .${P}-headg { fill: var(--u-green); }
      .${P}-pr { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 3; stroke-dasharray: 8 6; transition: fill .4s, stroke .4s; }
      .${P}-prt { font: 400 25px/1 var(--sans); fill: var(--u-ink-2); transition: fill .4s; }
      .${P}-s2 .${P}-pr { filter: drop-shadow(0 0 12px color-mix(in srgb, var(--u-green) 70%, transparent)); fill: color-mix(in srgb, var(--u-green) 16%, var(--u-canvas)); stroke: var(--u-green); stroke-dasharray: none; transition-delay: 1.8s; }
      .${P}-s2 .${P}-prt { fill: var(--u-green-ink); transition-delay: 1.8s; }
      .${P}-spark { fill: none; stroke: var(--u-orange); stroke-width: 5; stroke-linecap: round; opacity: 0; transition: opacity .3s .2s; }
      .${P}-s2 .${P}-spark { opacity: 1; }
      .${P}-s2 .${P}-cla .${P}-shake { animation: ${P}-shake .14s linear 0s 6; }
      @keyframes ${P}-shake { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(0, -4px); } 75% { transform: translate(0, 3px); } }
      .${P}-card { position: absolute; left: 60px; top: 680px; width: 350px; height: 160px; box-sizing: border-box; padding: 20px 24px;
        border: 3px solid var(--u-ink); border-radius: 14px; background: var(--u-canvas); }
      .${P}-file { font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-2); }
      .${P}-lines { position: relative; height: 46px; margin-top: 26px; overflow: hidden; border-radius: 8px; background: color-mix(in srgb, var(--u-blue) 10%, var(--u-canvas)); }
      .${P}-line { position: absolute; left: 12px; top: 0; height: 46px; display: flex; align-items: center; font: 400 30px/1 var(--mono); color: var(--u-ink);
        transition: transform .45s cubic-bezier(.3,.8,.25,1), opacity .45s; }
      .${P}-line b { font-weight: 400; color: var(--u-blue-ink); }
      .${P}-new { transform: translateY(100%); opacity: 0; }
      .${P}-s1 .${P}-old { transform: translateY(-100%); opacity: 0; }
      .${P}-s1 .${P}-new { transform: none; opacity: 1; transition-delay: .1s; }
      .${P}-one { margin-top: 18px; font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-blue-ink); }
      .${P}-ev { position: absolute; left: 0; top: -50px; z-index: 5; display: flex; align-items: center; gap: 8px; transform: scale(1.3); transform-origin: left bottom;
        font: 400 14px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-2); }
      .${P}-still * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const text = (x, y, cls, str, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || "start" }, str);
    const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
    const bolt = (cx, cy) => s("circle", { cx, cy, r: 7, class: `${P}-bolt` });

    // an engine block hangs from a trolley; the outer group rolls along the rail, the inner group rises and drops
    const engine = (cls, name, tag, dx, dy) => {
      const y = s("g", { class: `${P}-y` },
        s("path", { d: `M${EW / 2 - 14} 0a14 14 0 0 1 28 0`, class: `${P}-hook` }),
        s("g", { class: `${P}-shake` },
          ...Array.from({ length: 7 }, (_, i) => rect(24 + i * 52, 0, 36, 26, `${P}-fin`, 4)),
          rect(0, 22, EW, EH - 22, `${P}-blk`, 14),
          text(28, 84, `${P}-name`, name),
          text(28, 122, `${P}-tag`, tag)));
      const x = s("g", { class: `${P}-x ${cls}` },
        s("path", { d: `M${EW / 2} ${CHAIN_TOP - BAY[1]}V-6`, class: `${P}-chain` }),
        y,
        rect(EW / 2 - 34, RAIL_Y - BAY[1] + 4, 68, 30, `${P}-trolley`, 6));
      return { x, y, dx, dy, set(px, py) { x.style.transform = `translate(${BAY[0] + px}px, ${BAY[1]}px)`; y.style.transform = `translateY(${py}px)`; } };
    };
    const cop = engine(`${P}-cop`, "GitHub Copilot", "engine: copilot · default");
    const cla = engine(`${P}-cla`, "Claude Code", "engine: claude");

    const scene = s("svg", { class: `${P}-scene`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {},
        s("marker", { id: uid("ahg"), viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
          s("path", { d: "M0 0L10 5L0 10z", class: `${P}-headg` }))),
      // the car rides the previous slide's assembly belt into this station
      s("line", { x1: 1280, y1: 1000, x2: 1880, y2: 1000, class: `${P}-ground` }),
      ...[360, 820, 1240].map(x => s("line", { x1: x, y1: 1020, x2: x, y2: 1048, class: `${P}-leg` })),
      rect(300, 1000, 980, 24, `${P}-belt`),
      s("path", { d: "M316 1012H1266", class: `${P}-beltl` }),
      // the exhaust runs under the floor to the rear gate, behind the wheels
      s("path", { d: `M760 895V${PIPE_Y}H${GATE_X}`, class: `${P}-pipe` }),
      s("path", { d: `M760 895V${PIPE_Y}H${GATE_X + 100}`, class: `${P}-flow`, pathLength: 1 }),
      rect(430, 720, 1040, 185, `${P}-body`, 44),
      s("path", { d: "M1005 724L1120 586Q1132 572 1150 572H1296Q1318 572 1326 590L1392 724Z", class: `${P}-body`, style: "stroke: none" }),
      s("path", { d: "M1005 720L1120 586Q1132 572 1150 572H1296Q1318 572 1326 590L1390 720", class: `${P}-hull` }),
      rect(480, 716, 495, 189, `${P}-bay ${P}-pinned`, 6),
      s("text", { x: 716, y: 702, class: `${P}-k ${P}-kb ${P}-station` }, "Agent station"),
      s("path", { d: "M436 812H458V846H436Z", class: `${P}-lamp` }),
      s("path", { d: "M1036 724L1140 600H1300L1360 724Z", class: `${P}-glass` }),
      ...[600, 1330].flatMap(cx => [s("circle", { cx, cy: 936, r: 62, class: `${P}-tyre` }), s("circle", { cx, cy: 936, r: 23, class: `${P}-hub` })]),
      rect(120, RAIL_Y - 17, 1760, 34, `${P}-rail`, 4),
      text(140, RAIL_Y + 7, `${P}-railt`, "GitHub Actions · same rails"),
      // bolted to the workflow: firewall bulkhead behind the engine, read-only repo line, safe-outputs gate
      s("g", { class: `${P}-pinned` },
        rect(973, 668, 32, 237, `${P}-guard`, 4),
        ...[692, 772, 852].map(y => bolt(989, y)),
        s("path", { d: "M989 668V578", class: `${P}-hose`, style: "stroke-width: 4" })),
      text(989, 530, `${P}-k ${P}-kb`, "Firewall", "middle"),
      text(989, 560, `${P}-d`, "allow-list", "middle"),
      s("g", { class: `${P}-pinned` },
        s("path", { d: "M1050 816H906", class: `${P}-hose` }),
        rect(1050, 770, 266, 92, `${P}-guardo`, 14),
        bolt(1066, 786), bolt(1066, 846),
        s("path", { d: "M1088 812V802a14 14 0 0 1 28 0V812", class: `${P}-hose`, style: "stroke-width: 4" }),
        rect(1080, 810, 44, 32, `${P}-guard`, 5),
        text(1136, 808, `${P}-t ${P}-onbody`, "Repo"),
        text(1136, 840, `${P}-d ${P}-onbody`, "read-only token")),
      s("g", { class: `${P}-pinned` },
        rect(GATE_X, PIPE_Y - 46, GW, 92, `${P}-guardo ${P}-gate`, 14),
        bolt(GATE_X + 14, PIPE_Y + 32), bolt(GATE_X + GW - 14, PIPE_Y + 32),
        text(GATE_X + GW / 2, PIPE_Y - 6, `${P}-k ${P}-kb`, "Safe outputs", "middle"),
        text(GATE_X + GW / 2, PIPE_Y + 26, `${P}-d`, "gate", "middle")),
      text(GATE_X + GW / 2, PIPE_Y - 62, `${P}-checked`, "✓ checked", "middle"),
      s("path", { d: `M${GATE_X + GW} ${PIPE_Y}H1732`, class: `${P}-out`, "marker-end": url("ahg") }),
      rect(1740, PIPE_Y - 50, 150, 100, `${P}-pr`),
      text(1815, PIPE_Y - 8, `${P}-prt`, "Pull", "middle"),
      text(1815, PIPE_Y + 28, `${P}-prt`, "request", "middle"),
      s("g", { class: `${P}-legend` },
        s("path", { d: "M999 622L1240 496V766M1240 496H1400L1620 897", class: `${P}-lead` }),
        text(1060, 448, `${P}-legk`, "Bolted to the workflow"),
        s("circle", { cx: 1040, cy: 440, r: 9, class: `${P}-bolt`, style: "fill: var(--u-blue)" }),
        text(1030, 482, `${P}-d`, "Same parts for every engine.")),
      cop.x, cla.x,
      ...[[540, -16], [610, 0], [670, 14]].map(([x, dx]) => s("line", { x1: x, y1: BAY[1] - 12, x2: x + dx, y2: BAY[1] - 40, class: `${P}-spark` })));

    const ev = h("div", { class: `${P}-ev` }, window.CracktroDeck.evidence({
      kind: "markdown",
      title: "Copilot is the default engine; one engine: line picks another",
      file: "docs/src/content/docs/reference/engines.md",
      lines: [
        "| Engine | Selection | Get started | Technical reference |",
        "| --- | --- | --- | --- |",
        "| GitHub Copilot (default) | `engine: copilot` or omit `engine` | [Copilot setup](/gh-aw/engines/copilot/) | [Copilot reference](/gh-aw/reference/engines/copilot/) |",
        "| Claude Code | `engine: claude` | [Claude setup](/gh-aw/engines/claude/) | [Claude reference](/gh-aw/reference/engines/claude/) |",
        "| OpenAI Codex | `engine: codex` | [Codex setup](/gh-aw/engines/codex/) | [Codex reference](/gh-aw/reference/engines/codex/) |",
        "| Gemini CLI (deprecated) | `engine: gemini` | [Gemini setup](/gh-aw/engines/gemini/) | [Gemini reference](/gh-aw/reference/engines/gemini/) |",
        "| Pi | `engine: pi` | [Pi setup](/gh-aw/engines/pi/) | [Pi reference](/gh-aw/reference/engines/pi/) |",
      ],
      first: 14,
      mark: [16, 17],
      note: "The engine is one frontmatter field in the workflow file. Copilot is the default; Claude Code, OpenAI Codex and Pi are other built-in engines.",
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/engines.md?plain=1#L14-L20",
    }), h("span", {}, "Docs"));
    const card = h("div", { class: `${P}-card` },
      h("div", { class: `${P}-file` }, "Workflow frontmatter"),
      h("div", { class: `${P}-lines` },
        h("div", { class: `${P}-line ${P}-old` }, "engine:\u00a0", h("b", {}, "copilot")),
        h("div", { class: `${P}-line ${P}-new` }, "engine:\u00a0", h("b", {}, "claude"))),
      h("div", { class: `${P}-one` }, "One line changes"),
      ev);

    const root = frame(`u-process ${P}`, eyebrow("GitHub Agentic Workflows"),
      h("h2", { class: `u-h ${P}-h` },
        h("span", {}, "Swap Copilot for Claude in one line."),
        h("span", { class: "u-em" }, "The firewall, token and gate stay bolted on.")),
      scene, card);

    const paint = k => {
      root.classList.toggle(`${P}-s1`, k >= 1);
      root.classList.toggle(`${P}-s2`, k >= 2);
      cop.set(k >= 1 ? PARK_DX : 0, k >= 1 ? -LIFT : 0);
      cla.set(k >= 1 ? 0 : WAIT_DX, k >= 1 ? 0 : -LIFT);
    };
    paint(0);
    const SAY = [
      "Side view of a car facing left on an assembly-line belt, its engine bay open under an overhead hoist rail labelled GitHub Actions, same rails. GitHub Copilot, the default engine, sits in the bay on the hoist chain. Bolted to the car in blue: a firewall drawn as a dashed blue frame around the engine bay, labelled agent station, and a bulkhead between the bay and the cabin, labelled allow-list, a locked Repo line marked read-only token whose hose runs through the firewall to the engine, and a Safe outputs gate on the exhaust at the rear. Beyond the gate a dashed pull request box waits, unlit. A card at the left shows the workflow frontmatter line: engine: copilot.",
      "The frontmatter line flips from engine: copilot to engine: claude. The hoist lifts Copilot out of the bay and rolls it away to the right; Claude Code rolls in from the left and drops into the same bay. The firewall, the read-only repo line and the safe-outputs gate never move; their bolts clunk tight and they glow blue under one label above the car, bolted to the workflow, same parts for every engine, with dashed leader lines to the firewall, the repo line and the gate. Copilot stays parked on the rail as a dashed ghost.",
      "Claude Code fires, outlined in orange with sparks. Its output runs green along the exhaust, through the safe-outputs gate, which turns green and reads checked, and the pull request lights up and glows: the only way out.",
    ];
    return {
      group: "process",
      notes:
        "What: The engine is one line in the workflow file. Copilot is the default; change engine: copilot to engine: claude and the same Actions run hoists in Claude Code. Codex and Pi work the same way. Credentials, models and network allow-list entries can change with the engine.\nWhy: The guardrails belong to the workflow, not the engine: the agent runs behind a firewall, reads the repository with a read-only token, and a separate safe-outputs job checks every write. So trying a new agent is not a new platform or a new security review. Billing: Actions minutes pay for the runner; inference bills with the engine (Copilot AI Credits, or the provider's own account).\nWhen: Right after the empty CI/CD stations. Press once to flip the line and watch the swap; point at the blue parts that stay in place. Press again to show the output leaving only as a pull request, then ask what goes on inside that engine.",
      el: root,
      ...stepper(2, {
        onStep(k, n, o) {
          const via = how(k, n, o);
          const instant = via !== "next" || window.CracktroDeck.reducedMotion();
          root.classList.toggle(`${P}-still`, instant);
          paint(k);
        },
        describe: k => SAY[k],
      }),
    };
  },
});
