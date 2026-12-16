window.CracktroDeck.slide({
  id: "automation-ci-cd",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-acd";
    const TX = 214, Y1 = 500, Y2 = 910;
    const STOPS = [["Build", 700], ["Test", 1000], ["Deploy", 1300]];
    const X0 = 380, XE = 1560;
    const CSS = `
      .${P} { --u-accent: var(--u-pink); --u-accent-ink: var(--u-pink-ink); }
      .${P} .${P}-t { font-size: 80px; line-height: 1.08; }
      .${P}-t > span { display: block; }
      .${P} .${P}-t > .u-em { color: var(--u-pink); opacity: 0; transition: opacity .6s .15s; }
      .${P}.is-gap .${P}-t > .u-em { opacity: 1; }
      .${P}-art { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; pointer-events: none; }
      .${P}-ah { fill: var(--u-ink); }
      .${P}-ah2 { fill: var(--u-ink-3); }
      .${P}-br { stroke: var(--u-ink-3); stroke-width: 2; fill: none; }
      .${P}-dash { stroke: var(--u-ink-3); stroke-dasharray: 10 8; }
      .${P}-slot { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 6; }
      .${P}-pulse { fill: var(--u-green); }
      .${P}-lab { position: absolute; margin: 0; font: 400 20px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase;
        white-space: nowrap; color: var(--u-ink-2); }
      .${P} .${P}-trig { position: absolute; left: 64px; top: ${Y1 - 20}px; width: 300px; box-sizing: border-box; justify-content: center;
        padding: 8px 0; color: var(--u-blue-ink); }
      .${P}-st { position: absolute; top: 416px; width: 300px; margin: 0 0 0 -150px; text-align: center;
        font: 400 48px/1 var(--display); font-variation-settings: "wght" 400, "wdth" var(--u-dwdth); letter-spacing: -0.02em; }
      .${P} .${P}-n { position: absolute; width: 28px; height: 28px; margin: -16px 0 0 -16px; transition: background .3s, border-color .3s; }
      .${P} .${P}-n.is-lit { --u-c: var(--u-green); background: var(--u-green); }
      .${P} .${P}-out { position: absolute; left: ${XE + 16}px; top: ${Y1 - 20}px; color: var(--u-green-ink); transition: background .3s, color .3s; }
      .${P} .${P}-out.on { color: var(--u-canvas); }
      .${P}-gap, .${P}-rail { opacity: 0; transition: opacity .6s; }
      .${P} .${P}-main { transition: opacity .6s, background .3s, border-color .3s, color .3s; }
      .${P}.is-gap .${P}-main { opacity: .4; }
      .${P}-big { position: absolute; margin: 0; white-space: nowrap; color: var(--u-ink);
        font: 400 44px/1 var(--display); font-variation-settings: "wght" 400, "wdth" var(--u-dwdth); letter-spacing: -0.02em; }
      .${P}.is-gap .${P}-gap, .${P}.is-rail .${P}-rail { opacity: 1; }
      .${P}-cards { position: absolute; left: ${X0}px; top: 680px; display: flex; gap: 28px; margin: 0; padding: 0; list-style: none; }
      .${P} .${P}-card { padding: 18px 30px; font: 400 32px/1.2 var(--sans); white-space: nowrap; color: var(--u-ink);
        opacity: 0; transform: translateY(-24px); transition: opacity .45s, transform .45s cubic-bezier(.2,.9,.2,1);
        transition-delay: calc(var(--i) * 90ms + .2s); }
      .${P}.is-gap .${P}-card { opacity: 1; transform: none; }
      .${P}.is-rail .${P}-card { opacity: .5; transition-delay: 0s; }
      .${P} .${P}-lab.${P}-pink { color: var(--u-pink-ink); }
      .${P} .${P}-pr { position: absolute; left: ${XE + 16}px; top: ${Y2 - 20}px; color: var(--u-green-ink); }
      .${P}-still, .${P}-still *, .motion-off .${P} * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const head = (id, cls) => s("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
      s("path", { class: cls, d: "M0 0L10 5L0 10z", "data-cracktro-arrow": "ignore" }));
    const xs = [X0, ...STOPS.map(st => st[1]), XE];
    const segs = xs.slice(1).map((x, i) => s("path", {
      class: "u-wire", d: `M${i ? xs[i] + 18 : xs[i]} ${Y1}H${x - 18}`, "marker-end": `url(#${P}-ah)` }));
    const pulse = s("circle", { class: `${P}-pulse`, cx: X0, cy: Y1, r: 10, opacity: 0 });
    const art = s("svg", { class: `${P}-art`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, head(`${P}-ah`, `${P}-ah`), head(`${P}-ah2`, `${P}-ah2`)),
      s("g", { class: `${P}-main` }, segs, pulse,
        s("path", { class: `${P}-br`, d: `M${X0} 532v12H1710v-12` })),
      s("g", { class: `${P}-rail` },
        s("path", { class: `u-wire ${P}-dash`, d: `M${TX} 524V${Y2}H${XE - 4}`, "marker-end": `url(#${P}-ah2)` }),
        STOPS.map(([, x]) => s("rect", { class: `${P}-slot`, x: x - 28, y: Y2 - 28, width: 56, height: 56, rx: 8 }))));
    const nodes = STOPS.map(([, x]) => h("span", { class: `u-node ${P}-n ${P}-main`, style: { left: `${x}px`, top: `${Y1}px` } }));
    const shipped = h("span", { class: `u-pill u-green ${P}-out ${P}-main` }, "Shipped");
    const title = h("h2", { class: `u-h ${P}-t` },
      h("span", {}, "CI/CD already runs the script."), " ", h("span", { class: "u-em" }, "It stops where judgment starts."));
    const WORK = ["Triage issues", "Fix docs drift", "Chase flaky tests"];
    const root = frame(`u-process ${P}`, eyebrow("Automation today · CI/CD"), title, art,
      h("p", { class: `${P}-lab`, style: { left: "64px", top: "444px" } }, "Trigger"),
      h("span", { class: `u-pill u-blue ${P}-trig` }, "push to main"),
      STOPS.map(([name, x]) => h("p", { class: `${P}-st ${P}-main`, style: { left: `${x}px` } }, name)),
      nodes, shipped,
      h("p", { class: `${P}-lab ${P}-main`, style: { left: `${X0}px`, top: "562px" } }, "Scripted · same steps every run · nobody types them"),
      h("p", { class: `${P}-lab ${P}-gap ${P}-pink`, style: { left: `${X0}px`, top: "640px" } }, "Still by hand · needs judgment"),
      h("ul", { class: `${P}-cards`, "aria-label": "Still by hand" },
        WORK.map((w, i) => h("li", { class: `u-card u-pink ${P}-card`, "--i": i }, w))),
      h("p", { class: `${P}-big ${P}-rail`, style: { left: `${X0}px`, top: "824px" } }, "Same Actions rails: triggers, runners, permissions"),
      h("span", { class: `u-pill u-green ${P}-pr ${P}-rail` }, "PR · you review"));
    const slideEl = root.firstChild;

    const reduced = () => window.CracktroDeck.reducedMotion();
    const TRAVEL = 1800, PERIOD = 2600, DELAY = 400;
    let step = 0, t0 = 0, lit = 0;
    const light = n => {
      lit = n;
      nodes.forEach((el, i) => el.classList.toggle("is-lit", i < n));
      shipped.classList.toggle("on", n > STOPS.length);
    };
    const paint = () => {
      slideEl.classList.toggle("is-gap", step >= 1);
      slideEl.classList.toggle("is-rail", step >= 2);
    };
    const go = (n, jump) => {
      step = n;
      slideEl.classList.toggle(`${P}-still`, !!jump || reduced());
      paint();
      if (jump && !reduced()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
    };
    const SAY = [
      "CI/CD already runs the script. A push to main triggers a pipeline: build, test, deploy, then Shipped. A pulse runs the line and each station turns green. Under it: scripted, same steps every run, nobody types them.",
      "It stops where judgment starts. The pipeline fades back and three pink cards drop in below it, marked still by hand, needs judgment: triage issues, fix docs drift, chase flaky tests.",
      "A dashed rail branches from the same trigger, labelled same Actions rails: triggers, runners, permissions. Its three stations are empty, and it ends in a pull request you review.",
    ];
    const st = stepper(2, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        if (via === "still") {
          step = k;
          slideEl.classList.add(`${P}-still`);
          pulse.setAttribute("opacity", 0);
          light(STOPS.length + 1);
          paint();
          return;
        }
        if (via === "enter") {
          t0 = window.CracktroDeck.now();
          light(o.direction < 0 || reduced() ? STOPS.length + 1 : 0);
          pulse.setAttribute("opacity", 0);
        }
        go(k, via === "enter");
      },
      describe: k => SAY[k],
    });
    return {
      group: "process",
      notes:
        "What: CI/CD on GitHub Actions is the automation this room already runs: a push to main triggers build, test and deploy, the same scripted steps every run. Illustrative and qualitative; no measured claims.\nWhy: It grounds the quote's automation stage in something familiar, then shows its limit: work that needs judgment (triage, docs drift, flaky tests, cleanup, review prep) is still done by hand.\nWhen: First in the Agents are Power Tools band, after its header; let the pulse ship, press → for the leftover work, press → for the empty rail, and leave what runs on it to the thesis slide.",
      el: root,
      ...st,
      tick(t) {
        if (reduced()) return;
        const dt = t - t0 - DELAY;
        const loops = window.CracktroDeck.animationLoops();
        const n = Math.floor(Math.max(0, dt) / PERIOD);
        const f = (Math.max(0, dt) % PERIOD) / TRAVEL;
        if (dt < 0 || n >= loops || f > 1) {
          pulse.setAttribute("opacity", 0);
          if (n >= loops && lit <= STOPS.length) light(STOPS.length + 1);
          return;
        }
        const x = X0 + f * (XE - X0);
        pulse.setAttribute("cx", Math.round(x));
        pulse.setAttribute("opacity", 1);
        const reached = xs.slice(1).filter(v => x >= v - 4).length;
        if (reached > lit) light(reached);
      },
    };
  },
});
