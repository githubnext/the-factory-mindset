window.CracktroDeck.slide({
  id: "agents-on-actions",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame, uid, url }) => {
    const P = "s-agents-on-actions";
    // side view, slide pixels (1920 x 1080): overhead hoist rail, open engine bay, firewall bulkhead, rear gate
    // colour: orange = the part that changes, blue = the parts that stay, green = the output
    const RAIL_Y = 326, LIFT = 272;
    const BAY = [590, 652], EW = 460, EH = 230;
    const CHAIN_TOP = RAIL_Y + 34, CHAIN_K = (BAY[1] - LIFT - CHAIN_TOP) / (BAY[1] - CHAIN_TOP);
    const PARK_DX = 806, WAIT_DX = -480;
    const PIPE_Y = 945;
    // the way out stacks beside the car: gate at the exhaust, pull request above it, clear of the toolbar corner
    const GATE_X = 1486, OUT_W = 370, OUT_X = GATE_X + OUT_W / 2, GATE_Y = 868, GATE_H = 116, PR_Y = 648, PR_H = 136;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
      .${P}-h > span { display: block; white-space: nowrap; }
      .${P} { --${P}-bodyfill: color-mix(in srgb, var(--u-ink) 5%, var(--u-canvas)); --${P}-hot: color-mix(in srgb, var(--u-orange) 18%, var(--u-canvas)); }
      .${P}-scene { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; pointer-events: none; }
      .${P}-t { font: 400 32px/1 var(--sans); fill: var(--u-blue-ink); }
      .${P}-gt { font: 400 44px/1 var(--display); letter-spacing: -.02em; fill: var(--u-blue-ink); }
      .${P}-d { font: 400 26px/1 var(--sans); fill: var(--u-ink-2); }
      .${P}-rail { fill: var(--u-ink); }
      .${P}-railt { font: 400 28px/1 var(--sans); fill: var(--u-canvas); }
      .${P}-trolley { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
      .${P}-chain { fill: none; stroke: var(--u-ink-2); stroke-width: 7; stroke-dasharray: 12 5; transform-box: fill-box; transform-origin: top; transition: transform .8s cubic-bezier(.45,0,.3,1); }
      .${P}-cop .${P}-chain { transition-delay: .35s; }
      .${P}-s1 .${P}-cop .${P}-chain, .${P}-cla .${P}-chain { transform: scaleY(${CHAIN_K}); }
      .${P}-cla .${P}-chain { transition-delay: 2s; }
      .${P}-s1 .${P}-cla .${P}-chain { transform: none; }
      .${P}-hook { fill: none; stroke: var(--u-ink); stroke-width: 5; }
      .${P}-body { fill: var(--${P}-bodyfill); stroke: var(--u-ink); stroke-width: 5; stroke-linejoin: round; }
      .${P}-hull { fill: none; stroke: var(--u-ink); stroke-width: 5; stroke-linejoin: round; }
      .${P}-bay { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
      .${P}-glass { fill: var(--u-ink-2); }
      .${P}-tyre { fill: var(--u-ink); }
      .${P}-hub { fill: var(--u-canvas); }
      .${P}-belt { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
      .${P}-leg { stroke: var(--u-ink); stroke-width: 9; }
      .${P}-blk { fill: var(--${P}-hot); stroke: var(--u-orange); stroke-width: 6; stroke-dasharray: 2000 0; transition: fill .4s, stroke .4s; }
      .${P}-fin { fill: var(--u-orange); transition: fill .4s; }
      .${P}-ico { fill: var(--u-ink); }
      .${P}-name { font: 400 42px/1 var(--display); letter-spacing: -.02em; fill: var(--u-ink); }
      .${P}-x, .${P}-y { transition: transform .8s cubic-bezier(.45,0,.3,1); }
      .${P}-cop .${P}-y { transition-delay: .35s; }
      .${P}-cop.${P}-x { transition: transform .8s cubic-bezier(.45,0,.3,1) 1.15s; }
      .${P}-cla .${P}-y { transition-delay: 2s; }
      .${P}-cla { opacity: 0; visibility: hidden; transition: transform .8s cubic-bezier(.45,0,.3,1) 1.15s, opacity .3s 1s, visibility 0s 1s; }
      .${P}-s1 .${P}-cla { opacity: 1; visibility: visible; }
      .${P}-s1 .${P}-cop .${P}-blk { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 4; stroke-dasharray: 12 8; transition: fill .4s 2s, stroke .4s 2s, stroke-width 0s 2s, stroke-dasharray 0s 2s; }
      .${P}-s1 .${P}-cop .${P}-fin { fill: var(--u-canvas); transition-delay: 2s; }
      .${P}-inner { transition: opacity .5s; }
      .${P}-s1 .${P}-cop .${P}-inner { opacity: .5; transition-delay: 2s; }
      /* step 2 is about the output: the engine keeps its place and gives up the highlight */
      .${P}-card { transition: opacity .5s; }
      .${P}-s2 .${P}-card { opacity: .4; }
      .${P}-s2 .${P}-cop .${P}-y { opacity: .4; transition: transform .8s cubic-bezier(.45,0,.3,1), opacity .5s; }
      .${P}-s2 .${P}-cla .${P}-blk { fill: var(--u-canvas); stroke: var(--u-ink); }
      .${P}-s2 .${P}-cla .${P}-fin { fill: var(--u-ink); }
      .${P}-s2 .${P}-cla .${P}-shake { animation: ${P}-shake .14s linear 0s 6; }
      @keyframes ${P}-shake { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(0, -4px); } 75% { transform: translate(0, 3px); } }
      .${P}-guard { fill: var(--u-blue-ink); }
      .${P}-guardo { fill: var(--u-canvas); stroke: var(--u-blue-ink); stroke-width: 5; }
      .${P}-bolt { fill: var(--u-canvas); stroke: var(--u-blue-ink); stroke-width: 3; transform-box: fill-box; transform-origin: center; }
      .${P}-hose { fill: none; stroke: var(--u-blue-ink); stroke-width: 7; stroke-linecap: round; }
      /* the bolts hold in place as the new engine lands */
      .${P}-s1 .${P}-bolt { animation: ${P}-clunk .5s ease-out 2.8s; }
      .${P}-s2 .${P}-bolt { animation: none; }
      @keyframes ${P}-clunk { 0%, 100% { transform: scale(1); } 35% { transform: scale(2); } }
      .${P}-pipe { fill: none; stroke: var(--u-ink-2); stroke-width: 12; stroke-linecap: round; }
      .${P}-flow { fill: none; stroke: var(--u-green); stroke-width: 12; stroke-linecap: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; opacity: 0; transition: stroke-dashoffset 1.1s cubic-bezier(.45,0,.3,1) .5s, opacity .01s .5s; }
      .${P}-s2 .${P}-flow { stroke-dashoffset: 0; opacity: 1; }
      .${P}-s2 .${P}-gate { fill: color-mix(in srgb, var(--u-green) 16%, var(--u-canvas)); stroke: var(--u-green); transition: fill .4s 1.4s, stroke .4s 1.4s; }
      .${P}-checked { font: 400 32px/1 var(--sans); fill: var(--u-green-ink); opacity: 0; transition: opacity .35s; }
      .${P}-s2 .${P}-checked { opacity: 1; transition-delay: 1.5s; }
      .${P}-out { fill: none; stroke: var(--u-green); stroke-width: 6; opacity: 0; transition: opacity .3s; }
      .${P}-headg { fill: var(--u-green); opacity: 0; transition: opacity .3s; }
      .${P}-s2 .${P}-out, .${P}-s2 .${P}-headg { opacity: 1; transition-delay: 1.6s; }
      .${P}-pr { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 4; stroke-dasharray: 8 6; transition: fill .4s, stroke .4s; }
      .${P}-prt { font: 400 44px/1 var(--display); letter-spacing: -.02em; fill: var(--u-ink-2); transition: fill .4s; }
      .${P}-s2 .${P}-pr { fill: var(--u-green); stroke: var(--u-green); stroke-dasharray: none; transition-delay: 1.8s; }
      .${P}-s2 .${P}-prt { fill: var(--u-canvas); transition-delay: 1.8s; }
      .${P}-card { position: absolute; left: 64px; top: 622px; width: 440px; height: 212px; box-sizing: border-box; padding: 20px 18px;
        border: 4px solid var(--u-ink); border-radius: 14px; background: var(--u-canvas); }
      .${P}-file { font: 400 24px/28px var(--sans); color: var(--u-ink-2); }
      .${P}-lines { position: relative; height: 66px; margin-top: 14px; overflow: hidden; border-radius: 8px; background: var(--${P}-hot); }
      .${P}-line { position: absolute; left: 14px; top: 0; height: 66px; display: flex; align-items: center; font: 400 39px/1 var(--mono); color: var(--u-ink);
        transition: transform .45s cubic-bezier(.3,.8,.25,1), opacity .45s; }
      .${P}-new { transform: translateY(100%); opacity: 0; }
      .${P}-s1 .${P}-old { transform: translateY(-100%); opacity: 0; }
      .${P}-s1 .${P}-new { transform: none; opacity: 1; transition-delay: .1s; }
      .${P}-s2 .${P}-lines { background: var(--${P}-bodyfill); }
      .${P}-also { margin-top: 10px; font: 400 24px/29px var(--sans); color: var(--u-ink); opacity: 0; transition: opacity .4s; }
      .${P}-s1 .${P}-also { opacity: 1; transition-delay: 2.9s; }
      .${P}-ev { position: absolute; right: 14px; top: 12px; z-index: 5; display: flex; align-items: center; gap: 8px; transform: scale(1.15); transform-origin: right top;
        font: 400 20px/1 var(--sans); color: var(--u-ink-2); }
      .${P}-still * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const aw = window.CracktroDeck.aw;
    const text = (x, y, cls, str, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || "start" }, str);
    const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
    const bolt = (cx, cy) => s("circle", { cx, cy, r: 7, class: `${P}-bolt` });

    // an engine block hangs from a trolley; the outer group rolls along the rail, the inner group rises and drops
    const engine = (cls, icon, name, tag, dx, dy) => {
      const y = s("g", { class: `${P}-y` },
        s("path", { d: `M${EW / 2 - 14} 0a14 14 0 0 1 28 0`, class: `${P}-hook` }),
        s("g", { class: `${P}-shake` },
          ...Array.from({ length: 7 }, (_, i) => rect(26 + i * 60, 0, 48, 34, `${P}-fin`, 4)),
          rect(0, 28, EW, EH - 28, `${P}-blk`, 16),
          s("g", { class: `${P}-inner` },
            s("g", { class: `${P}-ico` }, aw.icon(icon, 82, 128, 100, null)),
            text(152, 124, `${P}-name`, name),
            text(152, 166, `${P}-d`, tag))));
      const x = s("g", { class: `${P}-x ${cls}` },
        s("path", { d: `M${EW / 2} ${CHAIN_TOP - BAY[1]}V-6`, class: `${P}-chain` }),
        y,
        rect(EW / 2 - 34, RAIL_Y - BAY[1] + 6, 68, 30, `${P}-trolley`, 6));
      return { x, y, dx, dy, set(px, py) { x.style.transform = `translate(${BAY[0] + px}px, ${BAY[1]}px)`; y.style.transform = `translateY(${py}px)`; } };
    };
    const cop = engine(`${P}-cop`, "copilot", "GitHub Copilot", "Default engine");
    const cla = engine(`${P}-cla`, "claude", "Claude Code", "Same bay");

    const scene = s("svg", { class: `${P}-scene`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      // the car rides the previous slide's assembly belt into this station
      ...[570, 860, 1300].map(x => s("line", { x1: x, y1: 1020, x2: x, y2: 1048, class: `${P}-leg` })),
      rect(510, 999, 880, 22, `${P}-belt`),
      // the exhaust runs under the floor to the rear gate, behind the wheels
      s("path", { d: `M820 890V${PIPE_Y}H${GATE_X}`, class: `${P}-pipe` }),
      s("path", { d: `M820 890V${PIPE_Y}H${GATE_X}`, class: `${P}-flow`, pathLength: 1 }),
      rect(536, 744, 926, 160, `${P}-body`, 40),
      s("path", { d: "M1112 746L1196 640Q1206 628 1222 628H1348Q1366 628 1374 642L1428 746Z", class: `${P}-body`, style: "stroke: none" }),
      s("path", { d: "M1112 744L1196 640Q1206 628 1222 628H1348Q1366 628 1374 642L1426 744", class: `${P}-hull` }),
      s("path", { d: "M1144 742L1212 654H1346L1392 742Z", class: `${P}-glass` }),
      rect(574, 744, 488, 148, `${P}-bay`, 6),
      ...[640, 1330].flatMap(cx => [s("circle", { cx, cy: 937, r: 61, class: `${P}-tyre` }), s("circle", { cx, cy: 937, r: 23, class: `${P}-hub` })]),
      rect(64, RAIL_Y - 21, 1792, 42, `${P}-rail`, 4),
      text(84, RAIL_Y + 10, `${P}-railt`, "GitHub Actions"),
      // the parts that stay: firewall bulkhead behind the engine, read-only repo line, safe-outputs gate
      s("path", { d: "M1126 818H1052", class: `${P}-hose` }),
      rect(1064, 658, 34, 246, `${P}-guard`, 4),
      ...[686, 760, 876].map(y => bolt(1081, y)),
      text(1081, 645, `${P}-t`, "Firewall", "middle"),
      rect(1122, 768, 300, 102, `${P}-guardo`, 14),
      s("g", { class: `${P}-guard` }, aw.icon("lock", 1164, 819, 44, null)),
      text(1200, 811, `${P}-t`, "Repo token"),
      text(1200, 846, `${P}-d`, "read-only"),
      rect(GATE_X, GATE_Y, OUT_W, GATE_H, `${P}-guardo ${P}-gate`, 14),
      ...[[18, 18], [OUT_W - 18, 18], [18, GATE_H - 18], [OUT_W - 18, GATE_H - 18]].map(([dx, dy]) => bolt(GATE_X + dx, GATE_Y + dy)),
      text(OUT_X, GATE_Y + 54, `${P}-gt`, "Safe outputs", "middle"),
      text(OUT_X, GATE_Y + 94, `${P}-d`, "gate", "middle"),
      text(OUT_X + 26, GATE_Y - 26, `${P}-checked`, "✓ checked"),
      s("path", { d: `M${OUT_X} ${GATE_Y - 4}V${PR_Y + PR_H + 26}`, class: `${P}-out` }),
      s("path", { d: `M${OUT_X} ${PR_Y + PR_H + 4}l-17 30h34z`, class: `${P}-headg` }),
      rect(GATE_X, PR_Y, OUT_W, PR_H, `${P}-pr`, 16),
      s("g", { class: `${P}-prt` }, aw.icon("pr", GATE_X + 56, PR_Y + PR_H / 2, 54, null)),
      text(GATE_X + 98, PR_Y + PR_H / 2 + 15, `${P}-prt`, "Pull request"),
      cop.x, cla.x);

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
      h("div", { class: `${P}-file` }, "In the workflow file"),
      h("div", { class: `${P}-lines` },
        h("div", { class: `${P}-line ${P}-old` }, "engine: copilot"),
        h("div", { class: `${P}-line ${P}-new` }, "engine: claude")),
      h("div", { class: `${P}-also` }, "Credentials, models and network allow-list may change too."),
      ev);

    const root = frame(`u-process ${P}`, eyebrow("GitHub Agentic Workflows"),
      h("h2", { class: `u-h u-h-s ${P}-h` },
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
      "Side view of a car on an assembly-line belt, its engine bay open under an overhead hoist rail labelled GitHub Actions. GitHub Copilot, the default engine, sits in the bay on the hoist chain, in orange, the colour of what changes. In blue, the parts that stay: a firewall bulkhead behind the engine, a locked read-only repo token wired through it, and a safe outputs gate on the exhaust. Above the gate a dashed pull request box waits. A card shows the workflow line engine: copilot.",
      "The line flips to engine: claude. The hoist lifts Copilot out of the bay and parks it to the right as a dashed ghost; Claude Code rolls in from the left and drops into the same bay. The firewall, the repo token and the safe outputs gate never move. A note on the card: credentials, models and network allow-list may change too.",
      "Claude Code runs. The workflow card and the parked Copilot engine dim. Output flows green along the exhaust to the large safe outputs gate, which turns green and reads checked, and the pull request above it lights up: the only way out.",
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
