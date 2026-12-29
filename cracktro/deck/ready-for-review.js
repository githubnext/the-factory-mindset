window.CracktroDeck.slide({
  id: "ready-for-review",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame, uid, url }) => {
    const P = "s-rfr";
    const aw = window.CracktroDeck.aw;
    const LAST = 4;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
      .${P}-h > span { display: block; white-space: nowrap; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-t3 { font-size: 24px; }
      .${P} .${P}-m { font: 400 17px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mp { fill: var(--u-purple-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); }
      .${P} .${P}-mi { fill: var(--u-ink-2); }
      .${P} .${P}-halo { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; }
      .${P} .${P}-cnt { font: 400 112px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
      .${P} .${P}-cg { fill: var(--u-green-ink); }
      .${P}-rail { stroke: var(--u-ink-3); stroke-opacity: .4; stroke-width: 2; stroke-dasharray: 2 8; stroke-linecap: round; }
      .${P}-railp { stroke: var(--u-purple); stroke-opacity: .5; }
      .${P}-trail { fill: none; stroke: var(--u-ink-3); stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }
      .${P}-trailp { stroke: var(--u-purple); }
      .${P}-trailg { stroke: var(--u-green); }
      .${P}-ball { fill: var(--u-ink); stroke: var(--u-canvas); stroke-width: 3; opacity: 0; }
      .${P}-ball.on { opacity: 1; }
      /* touches: each one pops in when the pull request reaches it */
      .${P}-hit { opacity: 0; transform: scale(.35); transform-box: fill-box; transform-origin: center; transition: opacity .3s, transform .4s cubic-bezier(.3,1.6,.5,1); }
      .${P}-hit.on { opacity: 1; transform: none; }
      .${P}-ring { fill: var(--u-canvas); stroke: var(--u-ink-2); stroke-width: 3; }
      .${P}-ringg { stroke: var(--u-green); stroke-width: 4; }
      .${P}-auth { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 3; }
      .${P}-rev { fill: var(--u-purple); }
      .${P}-revi { fill: var(--u-canvas); }
      .${P}-chef { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 3; }
      .${P}-chefi { fill: var(--u-purple-ink); }
      .${P}-ok { fill: none; stroke: var(--u-green-ink); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
      /* the one pull request: a dashed grey Draft pill that flips to a solid green Ready */
      .${P}-pill { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 7 6; transition: stroke .4s, fill .4s; }
      .${P}-press .${P}-pill { stroke: var(--u-blue); stroke-width: 3; stroke-dasharray: none; fill: color-mix(in srgb, var(--u-blue) 14%, var(--u-canvas)); }
      .${P}-ready .${P}-pill { stroke: var(--u-green); stroke-width: 3; stroke-dasharray: none; fill: color-mix(in srgb, var(--u-green) 14%, var(--u-canvas)); }
      .${P}-d, .${P}-r { transition: opacity .3s; }
      .${P}-r, .${P}-ready .${P}-d { opacity: 0; }
      .${P}-ready .${P}-r { opacity: 1; }
      .${P}-laneA { transition: opacity .6s; }
      .${P}-peak .${P}-laneA { opacity: .35; }
      .${P}-rv { opacity: 0; transition: opacity .45s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-br { fill: none; stroke: var(--u-blue); stroke-width: 3; }
      .${P}-brh { fill: var(--u-blue); }
      .${P} .${P}-num { font: 400 160px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; fill: var(--u-accent); }
      .${P} .${P}-lede { font-size: 40px; fill: var(--u-ink); }
      .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .06em; fill: var(--u-ink-2); }
      .${P}-ev { position: absolute; left: 520px; top: 552px; z-index: 5; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const mark = (cls, ...kids) => s("g", { class: `${P}-hit ${cls || ""}`, "data-cr-chart-mark": "" }, ...kids);
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);
    const mona = (x, y, r, ring) => [
      s("circle", { cx: x, cy: y, r: r + 2, class: `${P}-ring ${ring || ""}` }),
      s("image", { href: aw.avatars.mona, x: x - r, y: y - r, width: 2 * r, height: 2 * r, "clip-path": url("clip"), "aria-hidden": "true" }),
    ];

    // Two rallies on the same grid of review rounds (x is rounds, not time). Illustrative: no measured baseline exists.
    const SEG = 420, X = [400, 540, 690, 840, 990, 1140, 1290, 1440];
    const A = { top: 380, bot: 470 }, B = { top: 620, bot: 710, mid: 665 };
    const polyLen = pts => pts.slice(1).reduce((L, p, i) => L + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
    const along = (pts, u) => {
      const n = pts.length - 1, f = Math.max(0, Math.min(1, u)) * n, i = Math.min(n - 1, Math.floor(f)), v = f - i;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * v, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * v];
    };
    const trail = (pts, cls) => {
      const L = polyLen(pts);
      return { L, el: s("polyline", { points: pts.map(p => p.join(",")).join(" "), class: `${P}-trail ${cls || ""}`, "stroke-dasharray": `${L} ${L}`, "stroke-dashoffset": L }) };
    };

    // Lane A, before: the PR bounces between its author and a person; every other touch is a human review round
    const ptsA = X.map((x, i) => [x, i % 2 ? A.top : A.bot]);
    const HUMAN = ["nits", "tests?", "re-review", "merge"];
    const trA = trail(ptsA);
    const hitsA = ptsA.map(([x, y], i) => i % 2
      ? mark("", ...mona(x, y, 24), tx(x, y - 38, `${P}-m ${P}-mi`, HUMAN[(i - 1) / 2], "middle"))
      : mark("", s("circle", { cx: x, cy: y, r: 9, class: `${P}-auth` })));
    const cntA = tx(1560, A.bot, `${P}-cnt`, "0");
    const laneA = s("g", { "data-cr-chart": "", class: `${P}-laneA` },
      tx(64, 336, `${P}-m ${P}-mi`, "Before · illustrative"),
      tx(320, A.top + 8, `${P}-t3`, "Human reviewer", "end"),
      tx(320, A.bot + 8, `${P}-t3`, "Author", "end"),
      [A.top, A.bot].map(y => s("line", { x1: 380, x2: 1460, y1: y, y2: y, class: `${P}-rail` })),
      trA.el, hitsA, cntA,
      tx(1650, A.top + 34, `${P}-t3`, "human"),
      tx(1650, A.top + 66, `${P}-t3`, "review rounds"));

    // Lane B, agents first: the same PR flips Draft to Ready, then rallies between five agent reviewers and PR Sous Chef
    const ptsB = [[460, B.mid], ...X.slice(1, 6).map((x, i) => [x, i % 2 ? B.bot : B.top])];
    const exitB = [ptsB[ptsB.length - 1], [1440, B.mid]];
    const trB = trail(ptsB, `${P}-trailp`), trX = trail(exitB, `${P}-trailg`);
    const hitsB = ptsB.slice(1).map(([x, y], i) => i % 2
      ? mark("", s("rect", { x: x - 21, y: y - 21, width: 42, height: 42, rx: 10, class: `${P}-chef` }), icon("tasklist", x, y, 24, `${P}-chefi`))
      : mark("", [-36, -18, 0, 18, 36].map(dx => s("circle", { cx: x + dx, cy: y, r: dx ? 9 : 13, class: `${P}-rev` })),
        i === 4 ? [s("path", { d: `M${x - 68} ${y - 32} l7 7 l13 -14`, class: `${P}-ok` }), tx(x + 12, y - 24, `${P}-m ${P}-mg`, "converged", "middle")] : null));
    const humanB = mark("", ...mona(1440, B.mid, 38, `${P}-ringg`));
    const cntB = tx(1560, B.bot, `${P}-cnt ${P}-cg`, "0");
    const pill = s("g", {},
      s("rect", { x: 340, y: B.mid - 20, width: 120, height: 40, rx: 20, class: `${P}-pill` }),
      tx(400, B.mid + 6, `${P}-m ${P}-d`, "Draft", "middle"),
      tx(400, B.mid + 6, `${P}-m ${P}-mg ${P}-r`, "Ready", "middle"));
    const laneB = s("g", { "data-cr-chart": "" },
      rv(1, 0,
        tx(64, 576, `${P}-m ${P}-mp`, "Agents review first · illustrative"),
        tx(320, B.top + 8, `${P}-t3`, "5 agent reviewers", "end"),
        tx(320, B.bot + 8, `${P}-t3`, "PR Sous Chef", "end"),
        [B.top, B.bot].map(y => s("line", { x1: 380, x2: 1160, y1: y, y2: y, class: `${P}-rail ${P}-railp` })),
        cntB, tx(1650, B.top + 34, `${P}-t3`, "human"), tx(1650, B.top + 66, `${P}-t3`, "touch")),
      trB.el, trX.el, hitsB, humanB,
      rv(3, 700, tx(1420, 754, `${P}-m ${P}-mg ${P}-halo`, "Clean PR · review & merge", "end")),
      rv(1, 0, pill));

    // the peak: the measured span from ready for review to merge, one accented number
    const peak = rv(4, 0,
      s("path", { d: "M400 690 L400 800 L1440 800 L1440 716", class: `${P}-br`, "marker-end": url("ahb") }),
      tx(920, 830, `${P}-m ${P}-mb`, "Measured span: ready for review → merged · lanes count rounds, not time", "middle"),
      tx(250, 1000, `${P}-num`, "1.8 h"),
      tx(640, 912, `${P}-lede`, "median from ready for review to merge"),
      tx(640, 952, `${P}-src`, "MEASURED · github/gh-aw PRs merged 15 Oct – 13 Nov 2026 · snapshot 14 Nov 2026"),
      tx(640, 980, `${P}-src`, "n = 678 agent-reviewed PRs · one repository · no baseline without agents, not a controlled comparison"));

    const ball = s("circle", { r: 10, class: `${P}-ball` });
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {},
        s("clipPath", { id: uid("clip"), clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" })),
        s("marker", { id: uid("ahb"), viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
          s("path", { d: "M0 0L10 5L0 10z", class: `${P}-brh`, "data-cracktro-arrow": "ignore" }))),
      laneA, laneB, peak, ball);

    const DUR_A = SEG * (ptsA.length - 1), FLIP_PRESS = 250, FLIP_AT = 700, RALLY_AT = 900, DUR_B = SEG * (ptsB.length - 1), DUR_X = 700;
    const evBtn = window.CracktroDeck.evidence({
      kind: "yaml",
      title: "A reviewer starts when the PR is ready for review",
      file: ".github/workflows/pr-code-quality-reviewer.md",
      lines: [
        'name: "PR Code Quality Reviewer"',
        "description: Comprehensive code quality review covering bugs, performance, style, naming, and best practices — consolidates Grumpy Code Reviewer and PR Nitpick Reviewer",
        "on:",
        "  pull_request:",
        "    types: [ready_for_review]",
      ],
      first: 4,
      mark: [8],
      note: "gh-aw's code quality reviewer is an agentic workflow triggered by ready_for_review, so agents review before a human is asked.",
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/.github/workflows/pr-code-quality-reviewer.md?plain=1#L4-L8",
    });
    const evSlot = h("div", { class: `${P}-ev ${P}-rv`, "data-k": 2, "data-at": FLIP_AT }, evBtn);

    const root = frame(`u-process ${P}`, eyebrow("Ready for review"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Agents play the review rounds,"), " ", h("span", { class: "u-em" }, "so a person steps in once.")),
      svg, evSlot);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const STEP_END = [DUR_A + 400, 500, RALLY_AT + DUR_B + 400, DUR_X + 500, 450];
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      const since = k => (step > k ? Infinity : step < k ? -1 : el);
      rvEls.forEach(g => {
        const k = +g.dataset.k;
        g.classList.toggle("on", k < step || (k === step && el >= +g.dataset.at));
      });
      // a rally: trail drawn and touches lit up to the ball; returns the ball position while it is in play
      const rally = (pts, tr, hits, t, dur, first) => {
        const u = t < 0 ? 0 : Math.min(1, t / dur);
        tr.el.setAttribute("stroke-dashoffset", (tr.L * (1 - u)).toFixed(1));
        tr.el.style.visibility = u > 0 ? "" : "hidden";
        let n = 0;
        hits.forEach((g, i) => { const on = t >= 0 && u * (pts.length - 1) >= i + first - 0.001; g.classList.toggle("on", on); n += on; });
        return t >= 0 && u < 1 ? along(pts, u) : null;
      };
      const ta = since(0);
      const posA = rally(ptsA, trA, hitsA, ta, DUR_A, 0);
      cntA.textContent = String(hitsA.filter((g, i) => i % 2 && g.classList.contains("on")).length);
      // press 2 flips the same pill from Draft to Ready; that event starts the agents' rally
      const t2 = since(2);
      slideEl.classList.toggle(`${P}-press`, t2 >= FLIP_PRESS && t2 < FLIP_AT);
      slideEl.classList.toggle(`${P}-ready`, t2 >= FLIP_AT);
      const posB = rally(ptsB, trB, hitsB, t2 - RALLY_AT, DUR_B, 1);
      const tx3 = since(3);
      const posX = rally(exitB, trX, [], tx3, DUR_X, 1);
      humanB.classList.toggle("on", tx3 >= DUR_X);
      cntB.textContent = tx3 >= DUR_X ? "1" : "0";
      // the measured peak takes focus: the illustrative before lane steps back
      slideEl.classList.toggle(`${P}-peak`, since(4) >= 0);
      const pos = posX || posB || posA;
      ball.classList.toggle("on", !!pos);
      if (pos) { ball.setAttribute("cx", pos[0].toFixed(1)); ball.setAttribute("cy", pos[1].toFixed(1)); }
    };
    const show = (k, still) => {
      step = k;
      t0 = now = window.CracktroDeck.now();
      settled = !!still;
      slideEl.classList.toggle(`${P}-inst`, settled);
      draw();
      if (settled) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-inst`); }
    };
    const SAY = [
      "Before, illustrative: one pull request bounces like a rally ball between its author, the bottom rail, and a human reviewer, the top rail. Every time it reaches the top, Mona's face pops up with the round: nits, tests?, re-review, merge. The counter on the right climbs to 4 human review rounds.",
      "A second lane appears below, agents review first, also illustrative: rails for 5 agent reviewers and PR Sous Chef, a counter reading 0 human touches, and the same pull request as a dashed grey pill labelled Draft.",
      "Ready for review is pressed: the same pill flips from a dashed grey Draft to a solid green Ready, and that flip starts the rally between agents. The pull request bounces between a row of five purple reviewer dots and PR Sous Chef, which applies their reviews, for three review passes, until the last row ticks converged. The human counter still reads 0.",
      "Only now does the pull request leave the agents: a green line carries it to a single large Mona, labelled clean PR, review and merge. The counter turns to 1 human touch, against 4 in the lane above.",
      "The peak, measured: the illustrative before lane fades back, and a blue bracket marks the span from the Ready pill to Mona, ready for review to merged, noting that the lanes count rounds, not time. The number reads 1.8 hours, the median on github/gh-aw for 678 agent-reviewed pull requests merged 15 October to 13 November 2026, snapshot 14 November 2026. One repository, no baseline without agents, not a controlled comparison.",
    ];
    const st = stepper(LAST, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        show(k, via !== "next" || window.CracktroDeck.reducedMotion());
        if (via === "enter" && o.direction > 0 && !window.CracktroDeck.reducedMotion()) settled = false;
      },
      describe: k => SAY[k],
    });
    return {
      group: "review",
      notes:
        "What: Two illustrative rallies on the same grid of review rounds. Before: the pull request bounces between author and a human reviewer, four human rounds. Agents first: marking it ready for review flips the same PR from Draft to Ready and starts a rally between five agent reviewers and PR Sous Chef, which applies their reviews until it converges; a person touches it once, to review and merge a clean PR. The rounds and counts are illustrative, not measured. Measured on github/gh-aw (PRs merged 15 Oct - 13 Nov 2026, snapshot 14 Nov 2026): median 1.8 h from ready for review to merge, n = 678 agent-reviewed PRs; one repository, no baseline without agents, not a controlled comparison. Same window, off the slide: 938 of 1,263 merged PRs were checked by agents first, with 1,337 reviews and 965 Copilot fix commits. PR Sous Chef is a real gh-aw workflow (.github/workflows/pr-sous-chef.md) that nudges the Copilot coding agent to answer review threads; reviewers such as PR Code Quality Reviewer start on ready_for_review.\nWhy: Agents trade the review rounds among themselves, so a person spends one look on a clean pull request instead of four on nits.\nWhen: After the prompt-to-workflow slide opens a pull request; press once per stage, let the top rally count to four, pause on the Draft-to-Ready flip, stop on 1.8 h and say there is no baseline, then hand off to feedback loops.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
