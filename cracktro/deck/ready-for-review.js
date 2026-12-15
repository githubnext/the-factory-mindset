window.CracktroDeck.slide({
  id: "ready-for-review",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-rfr";
    const aw = window.CracktroDeck.aw;
    const LAST = 4;
    const CSS = `
      .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
      .${P}-h > span { display: block; white-space: nowrap; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--sans); fill: var(--u-ink); }
      .${P} .${P}-t { font-size: 30px; }
      .${P} .${P}-t2 { font-size: 22px; }
      .${P} .${P}-t3 { font-size: 24px; }
      .${P} .${P}-m { font: 400 15px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P} .${P}-mb { fill: var(--u-blue-ink); } .${P} .${P}-mp { fill: var(--u-purple-ink); } .${P} .${P}-mg { fill: var(--u-green-ink); }
      .${P}-card { fill: var(--u-canvas); stroke: var(--u-c, var(--u-ink)); stroke-width: 2; transition: fill .5s; }
      .${P}-icp { fill: var(--u-purple-ink); } .${P}-icg { fill: var(--u-green-ink); }
      .${P}-wire { fill: none; stroke: var(--u-ink-3); stroke-width: 2; }
      .${P}-head { fill: var(--u-ink-3); }
      /* the one pull request: a dashed grey Draft that flips to a solid green Ready */
      .${P}-pr { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 12 9; transition: stroke .4s, stroke-width .4s; }
      .${P}-ready .${P}-pr { stroke: var(--u-green); stroke-width: 3; stroke-dasharray: none; }
      .${P}-pric { fill: var(--u-ink-3); transition: fill .4s; }
      .${P}-ready .${P}-pric { fill: var(--u-green-ink); }
      .${P}-pill { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 5; transition: stroke .4s, fill .4s; }
      .${P}-ready .${P}-pill { stroke: var(--u-green); stroke-dasharray: none; fill: #dcf5e3; }
      .${P}-btn { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; transition: fill .2s, stroke .2s; }
      .${P}-press .${P}-btn { fill: var(--u-blue); fill-opacity: .16; stroke: var(--u-blue); stroke-width: 3; }
      .${P}-ready .${P}-btn { stroke: var(--u-green); }
      .${P}-d, .${P}-r { transition: opacity .3s; }
      .${P}-r, .${P}-ready .${P}-d { opacity: 0; }
      .${P}-ready .${P}-r { opacity: 1; }
      /* reviewers: purple bars whose fill is the review in progress */
      .${P}-bar { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; }
      .${P}-fill { fill: var(--u-purple); opacity: .16; }
      .${P}-ok { fill: none; stroke: var(--u-c, var(--u-ink)); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transition: opacity .3s; }
      .${P}-ok.on { opacity: 1; }
      /* PR Sous Chef: one pip per review pass, then converged; the loop sends the PR back to the reviewers */
      .${P}-pip { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 2; transition: fill .3s; }
      .${P}-pip.on { fill: var(--u-purple); }
      .${P}-cv0, .${P}-cv1 { transition: opacity .3s; }
      .${P}-cv1, .${P}-converged .${P}-cv0 { opacity: 0; }
      .${P}-converged .${P}-cv1 { opacity: 1; }
      .${P}-loop { fill: none; stroke: var(--u-purple); stroke-width: 3; stroke-linecap: round; }
      .${P}-headp { fill: var(--u-purple); }
      .${P}-dot { fill: var(--u-purple); stroke: var(--u-canvas); stroke-width: 3; opacity: 0; }
      .${P}-dot.on { opacity: 1; }
      .${P}-done .${P}-fin { fill: #dcf5e3; }
      .${P}-ring { fill: none; stroke: var(--u-green); stroke-width: 3; }
      /* progressive reveal: each group appears at its step, after its delay */
      .${P}-rv { opacity: 0; transition: opacity .45s; }
      .${P}-rv.on { opacity: 1; }
      .${P}-peak .${P}-br { fill: none; stroke: var(--u-blue); stroke-width: 3; }
      .${P}-brh { fill: var(--u-blue); }
      .${P} .${P}-num { font: 400 160px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; fill: var(--u-accent); }
      .${P} .${P}-lede { font-size: 40px; fill: var(--u-ink); }
      .${P} .${P}-src { font: 400 16px/1 var(--mono); letter-spacing: .06em; fill: var(--u-ink-2); }
      .${P}-ev { position: absolute; left: 800px; top: 306px; z-index: 5; }
      .${P}-inst, .${P}-inst * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const tx = (x, y, cls, text, anchor) => s("text", { x, y, class: cls, "text-anchor": anchor || null }, text);
    const rect = (x, y, width, height, cls, rx = 12) => s("rect", { x, y, width, height, rx, class: cls });
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));
    const tick = (x, y) => `M${x} ${y} l7 7 l13 -14`;
    const arrow = (d, extra) => s("path", { d, class: `${P}-wire`, "marker-end": `url(#${P}-ah)`, ...(extra || {}) });
    // a revealed group: shown at step k, `at` ms after the step starts
    const rv = (k, at, ...kids) => s("g", { class: `${P}-rv`, "data-k": k, "data-at": at }, ...kids);

    // A: the one pull request. Draft (dashed grey, "-d" labels) until it is marked ready for review, then the same
    // card turns Ready (solid green, "-r" labels): a state change, not a new box
    const pr = rv(0, 0,
      rect(64, 340, 360, 280, `${P}-pr`, 16),
      icon("pr", 112, 388, 30, `${P}-pric`),
      tx(138, 399, `${P}-t`, "Pull request"),
      rect(96, 424, 150, 40, `${P}-pill`, 20),
      tx(171, 450, `${P}-m ${P}-d`, "Draft", "middle"),
      tx(171, 450, `${P}-m ${P}-mg ${P}-r`, "Ready", "middle"),
      tx(96, 500, `${P}-m ${P}-d`, "The agent is still working"),
      tx(96, 500, `${P}-m ${P}-mg ${P}-r`, "Open for review"),
      rect(96, 532, 296, 56, `${P}-btn`, 10),
      tx(244, 568, `${P}-t2 ${P}-d`, "Ready for review", "middle"),
      tx(244, 568, `${P}-t2 ${P}-r`, "Marked ready for review", "middle"));
    const FLIP_PRESS = 300, FLIP_AT = 800;

    // B: five reviewers in parallel; each fills at its own pace (ms) and ticks when done
    const REV = [["Code", 1300], ["Tests", 1900], ["Security", 2300], ["Maintainability", 1600], ["Specs", 2000]];
    const BAR = { x: 528, w: 272, h: 46, y0: 352, gap: 56, at: 500 };
    const yc = i => BAR.y0 + i * BAR.gap + BAR.h / 2;
    const fills = REV.map((_, i) => rect(BAR.x, BAR.y0 + i * BAR.gap, 0, BAR.h, `${P}-fill`, 10));
    const oks = REV.map((_, i) => s("path", { d: tick(BAR.x + BAR.w - 36, yc(i) - 2), class: `${P}-ok` }));
    const reviewers = rv(1, FLIP_AT + 150,
      REV.map((_, i) => arrow(`M424 480 C 464 480, 480 ${yc(i)}, 520 ${yc(i)}`)),
      s("g", { class: "u-purple" },
        tx(BAR.x, 334, `${P}-m ${P}-mp`, "Parallel agent reviewers"),
        REV.map(([name], i) => s("g", {},
          rect(BAR.x, BAR.y0 + i * BAR.gap, BAR.w, BAR.h, `${P}-bar`, 10),
          fills[i],
          tx(BAR.x + 20, yc(i) + 8, `${P}-t3`, name),
          oks[i]))));

    // C: PR Sous Chef eats the reviews (fan in), applies them and sends the PR back to the reviewers round the
    // feedback loop; one pip per pass, then converged
    const PASSES = 3, LOOP_AT = 400, PASS_AT = 700, PASS_MS = 1100;
    const pips = Array.from({ length: PASSES }, (_, i) => rect(1038 + i * 32, 516, 20, 20, `${P}-pip`, 4));
    const chef = rv(2, 0,
      REV.map((_, i) => arrow(`M800 ${yc(i)} C 852 ${yc(i)}, 880 480, 932 480`)),
      s("g", { class: "u-purple" },
        rect(940, 360, 280, 240, `${P}-card`, 16),
        icon("tasklist", 1080, 404, 36, `${P}-icp`),
        tx(1080, 462, `${P}-t`, "PR Sous Chef", "middle"),
        tx(1080, 494, `${P}-m ${P}-mp`, "Applies the reviews", "middle"),
        pips,
        tx(1080, 574, `${P}-m ${P}-mp ${P}-cv0`, "Review passes", "middle"),
        tx(1080, 574, `${P}-m ${P}-mg ${P}-cv1`, "Converged", "middle")));
    // the loop: Sous Chef's bottom back up into the reviewer lanes (cubic; the dot rides it once per pass)
    const LP = [[1080, 604], [1080, 724], [664, 724], [664, 632]];
    const bez = u => [0, 1].map(j => {
      const v = 1 - u;
      return v * v * v * LP[0][j] + 3 * v * v * u * LP[1][j] + 3 * v * u * u * LP[2][j] + u * u * u * LP[3][j];
    });
    const loopDot = s("circle", { r: 9, class: `${P}-dot`, cx: LP[0][0], cy: LP[0][1] });
    const loop = rv(2, LOOP_AT,
      s("path", { d: `M${LP[0].join(" ")} C ${LP.slice(1).map(p => p.join(" ")).join(", ")}`, class: `${P}-loop`, "marker-end": `url(#${P}-ahp)` }),
      tx(872, 740, `${P}-m ${P}-mp`, "Back to the reviewers until it converges", "middle"),
      loopDot);

    // D: the clean PR with its evidence, then the only human on the slide: Mona meets a clean pull request
    const EVID = ["Reviews applied", "Tests pass", "Evidence linked"];
    const evOks = EVID.map((_, i) => s("path", { d: tick(1326, 492 + i * 34), class: `${P}-ok` }));
    const clean = rv(3, 0,
      arrow("M1220 480 L1292 480"),
      s("g", { class: "u-green" },
        rect(1300, 360, 260, 240, `${P}-card ${P}-fin`, 16),
        icon("pr", 1430, 396, 36, `${P}-icg`),
        tx(1430, 452, `${P}-t`, "Clean PR", "middle"),
        EVID.map((e, i) => tx(1356, 506 + i * 34, `${P}-m`, e)),
        evOks));
    const EV_AT = 500, EV_GAP = 300;
    const clipId = `${P}-clip`;
    const human = rv(3, EV_AT + EV_GAP * 3,
      arrow("M1560 480 L1690 480"),
      s("defs", {}, s("clipPath", { id: clipId, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: ".5", cy: ".5", r: ".5" }))),
      s("circle", { cx: 1740, cy: 480, r: 38, class: `${P}-ring` }),
      s("image", { href: aw.avatars.mona, x: 1704, y: 444, width: 72, height: 72, "clip-path": `url(#${clipId})`, "aria-hidden": "true" }),
      tx(1740, 556, `${P}-t3`, "You review & merge", "middle"),
      tx(1740, 584, `${P}-m ${P}-mg`, "A clean PR", "middle"));

    // the peak: the measured span from ready for review to merge, one accented number
    const peak = rv(4, 0, s("g", { class: `${P}-peak` },
      s("path", { d: "M244 628 L244 770 L1740 770 L1740 604", class: `${P}-br`, "marker-end": `url(#${P}-ahb)` }),
      tx(1490, 758, `${P}-m ${P}-mb`, "Ready for review → merged", "middle"),
      tx(64, 926, `${P}-num`, "1.8 h"),
      tx(440, 836, `${P}-lede`, "median from ready for review to merge"),
      tx(440, 876, `${P}-src`, "MEASURED · github/gh-aw PRs merged 15 Oct – 13 Nov 2026 · snapshot 14 Nov 2026"),
      tx(440, 904, `${P}-src`, "One repository, not a controlled comparison · n = 678 reviewed PRs")));

    const marker = (id, w, cls) => s("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: w, markerHeight: w, orient: "auto" }, s("path", { d: "M0 0L10 5L0 10z", class: cls, "data-cracktro-arrow": "ignore" }));
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, marker(`${P}-ah`, 7, `${P}-head`), marker(`${P}-ahp`, 5, `${P}-headp`), marker(`${P}-ahb`, 5, `${P}-brh`)),
      pr, reviewers, chef, loop, clean, human, peak);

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
    const evSlot = h("div", { class: `${P}-ev ${P}-rv`, "data-k": 1, "data-at": FLIP_AT + 450 }, evBtn);

    const root = frame(`u-process ${P}`, eyebrow("Ready for review"),
      h("h2", { class: `u-h u-h-s ${P}-h` }, h("span", {}, "Agents review first."), h("span", { class: "u-em" }, "Humans meet a clean pull request.")),
      svg, evSlot);
    const slideEl = root.firstChild;
    const rvEls = [...root.querySelectorAll(`.${P}-rv`)];

    const REV_AT = FLIP_AT + BAR.at;
    const STEP_END = [0, REV_AT + Math.max(...REV.map(r => r[1])), PASS_AT + PASS_MS * PASSES + 300, EV_AT + EV_GAP * 3 + 450, 450];
    let step = 0, now = 0, t0 = 0, settled = true;
    const draw = () => {
      const el = settled ? Infinity : now - t0;
      rvEls.forEach(g => {
        const k = +g.dataset.k;
        g.classList.toggle("on", k < step || (k === step && el >= +g.dataset.at));
      });
      const since = k => (step > k ? Infinity : step < k ? -1 : el);
      // the flip: the button is pressed, the same card turns from Draft to Ready, and that event starts the reviewers
      slideEl.classList.toggle(`${P}-press`, since(1) >= FLIP_PRESS && since(1) < FLIP_AT);
      slideEl.classList.toggle(`${P}-ready`, since(1) >= FLIP_AT);
      REV.forEach(([, dur], i) => {
        const u = Math.max(0, Math.min(1, (since(1) - REV_AT) / dur));
        fills[i].setAttribute("width", (BAR.w * u).toFixed(1));
        oks[i].classList.toggle("on", u >= 1);
      });
      // review passes: the dot rides the loop back to the reviewers once per pass; a pip lights as each pass returns
      const p = since(2) - PASS_AT;
      pips.forEach((pip, i) => pip.classList.toggle("on", p >= PASS_MS * (i + 1)));
      slideEl.classList.toggle(`${P}-converged`, p >= PASS_MS * PASSES);
      const riding = p >= 0 && p < PASS_MS * PASSES;
      loopDot.classList.toggle("on", riding);
      const [x, y] = bez(riding ? (p % PASS_MS) / PASS_MS : 0);
      loopDot.setAttribute("cx", x.toFixed(1));
      loopDot.setAttribute("cy", y.toFixed(1));
      evOks.forEach((o, i) => o.classList.toggle("on", since(3) >= EV_AT + EV_GAP * i));
      slideEl.classList.toggle(`${P}-done`, since(3) >= EV_AT);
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
      "Illustrative flow. One pull request, opened by an agent as a draft: a dashed grey card labelled Draft, the agent still working, and a Ready for review button. Everything to the right is still empty.",
      "The button is pressed and the pull request is marked ready for review. The same card changes state: the dashed grey Draft becomes a solid green Ready, open for review. That state change is the trigger: it fans out to five agent reviewers working in parallel, shown as purple bars: code, tests, security, maintainability and specs. Each bar fills at its own pace and ticks when its review is done.",
      "The reviews flow into PR Sous Chef, a purple agent node that applies them. A purple feedback loop runs from PR Sous Chef back to the reviewers: a dot rides it once per review pass, three pass marks light one by one, and the label turns to converged.",
      "Out comes a clean pull request, green, with its evidence: reviews applied, tests pass, evidence linked. Only now does a human appear: Mona, who reviews and merges a clean pull request.",
      "The peak, measured: a blue bracket spans from the ready card to the human, ready for review to merged, and the number reads 1.8 hours, the median from ready for review to merge on github/gh-aw, for pull requests merged 15 October to 13 November 2026, snapshot 14 November 2026. One repository, not a controlled comparison.",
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
        "What: Illustrative flow of one pull request: marking the agent's draft ready for review flips the same card from Draft to Ready; five agent reviewers check it in parallel; PR Sous Chef takes their reviews, applies them and sends the PR back round a feedback loop for another review pass until it converges; a clean PR with evidence reaches the human. The peak is measured on github/gh-aw (PRs merged 15 Oct - 13 Nov 2026, snapshot 14 Nov 2026): median 1.8 h from ready for review to merge; one repository, not a controlled comparison. Same window, off the slide: 938 of 1,263 merged PRs were checked by agents first, with 1,337 reviews and 965 Copilot fix commits. PR Sous Chef is a real gh-aw workflow (.github/workflows/pr-sous-chef.md) that runs every 5 minutes and nudges the Copilot coding agent to answer open review threads; gh-aw's reviewers (e.g. PR Code Quality Reviewer, Test Quality Sentinel) start on ready_for_review. The five lanes follow the pptx; the three passes are illustrative.\nWhy: Agents run the review passes and close their own loop, so a person spends their review on a clean pull request, not on nits.\nWhen: After the prompt-to-workflow slide opens a pull request; press once per stage, pause as the Draft-to-Ready flip starts the reviewers and on the loop, stop on 1.8 h, then hand off to feedback loops.",
      el: root,
      ...st,
      remaining() { return settled || step === 0 ? 0 : Math.max(0, STEP_END[step] - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
