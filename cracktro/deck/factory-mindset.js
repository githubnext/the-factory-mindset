// Thesis: six lines of code set as tiles, one at a time and crooked, by hand; then the same tiles become the plate of a
// press, your process. Each intent dropped in prints one large, crisp copy on a pull request, a person reviews it, and the
// checked sheets stack into a tower. One sheet is sent back, the process is tuned, and its reprint passes.
// Illustrative only: no counts are data. Everything is driven by the deck clock; stills show the held final frame.
window.CracktroDeck.slide({
  id: "factory-mindset",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-factory-mindset";
    const CSS = `
      .${P}-col { position: absolute; left: 64px; top: 176px; width: 980px; }
      .${P}-h { font-size: 84px; line-height: 1.06; }
      .${P}-h > span { display: block; }
      .${P}-h > span + span { margin-top: 36px; transition: opacity .6s .35s; }
      .${P}:not(.is-built) .${P}-h > .u-em { opacity: 0; }
      .${P}-box { position: absolute; left: 930px; top: 136px; width: 926px; height: 850px; }
      .${P}-frame { position: absolute; left: 60px; top: 60px; width: 800px; height: 600px; box-sizing: border-box;
        border: 3px dashed var(--u-muted); transition: opacity .5s; }
      .${P}.is-built .${P}-frame { opacity: 0; }
      .${P}-t { position: absolute; left: 0; top: 0; width: 96px; height: 96px; transform-origin: 0 0; z-index: 5; font-size: 66px;
        transition: transform .6s cubic-bezier(.2,.9,.2,1), opacity .4s; will-change: transform; }
      .${P}-c { display: grid; place-items: center; box-sizing: border-box; background: var(--u-c); color: var(--u-canvas);
        font-family: var(--mono); font-style: normal; font-weight: 600; line-height: 1; }
      .${P}-c.is-punct { background: var(--u-canvas); color: var(--u-ink); box-shadow: inset 0 0 0 .05em var(--u-ink); }
      .${P}-t.is-loose { background: color-mix(in srgb, var(--u-c) 42%, var(--u-canvas)); }
      .${P}-t.is-loose.is-punct { background: var(--u-canvas); color: var(--u-ink-3); box-shadow: inset 0 0 0 .05em var(--u-muted); }
      .${P}-you { position: absolute; left: 0; top: 0; gap: 6px; background: var(--u-canvas); z-index: 6;
        transition: transform .4s cubic-bezier(.2,.9,.2,1), opacity .3s; }
      .${P}-caret { width: 3px; height: 20px; background: var(--u-ink); animation: ${P}-blink 1s steps(2, jump-none) 8; }
      .${P}.is-built .${P}-you { opacity: 0; }
      @keyframes ${P}-blink { from { transform: scaleY(1); } to { transform: scaleY(.3); } }
      .${P}-shop { opacity: 0; transition: opacity .4s .65s; }
      .${P}.is-built .${P}-shop { opacity: 1; }
      .${P}-press { position: absolute; left: 0; top: 150px; width: 344px; height: 636px; box-sizing: border-box; border-radius: 16px 16px 0 0;
        background: var(--u-ink); z-index: 4; color: var(--u-canvas); text-align: center; }
      .${P}-press > b { position: absolute; left: 0; right: 0; top: 24px; font: 500 38px/1 var(--sans); }
      .${P}-press > b:last-child { top: 556px; font-size: 32px; }
      .${P}-plate { position: absolute; left: 20px; top: 88px; width: 304px; height: 232px; border-radius: 6px; background: var(--u-canvas); }
      .${P}-knob { position: absolute; left: 107px; top: 392px; width: 130px; height: 130px; box-sizing: border-box; border: 6px solid var(--u-canvas);
        border-radius: 50%; }
      .${P}-knob::after { content: ""; position: absolute; left: 52px; top: 8px; width: 14px; height: 44px; border-radius: 7px; background: var(--u-green-1); }
      .${P}-hopper { position: absolute; left: 72px; top: 104px; width: 200px; height: 47px; background: var(--u-ink);
        clip-path: polygon(0 0, 100% 0, 82% 100%, 18% 100%); z-index: 4; }
      .${P}-hop { position: absolute; left: 0; top: 0; width: 344px; text-align: center; font: 500 34px/1 var(--sans); color: var(--u-blue-ink); z-index: 3; opacity: 0; }
      .${P}-pr { position: absolute; left: 0; top: 0; width: 336px; height: 312px; box-sizing: border-box; padding: 6px; border: 3px solid var(--u-ink);
        border-radius: 8px; background: var(--u-canvas); opacity: 0; }
      .${P}-sheet { display: grid; grid-template-columns: repeat(8, 40px); grid-auto-rows: 40px; font-size: 27px; }
      .${P}-sheet > i { width: 38px; height: 38px; }
      .${P}-lab { position: absolute; left: 12px; right: 58px; bottom: 14px; font: 500 28px/1 var(--sans); color: var(--u-ink); white-space: nowrap; }
      .${P}-pr svg { position: absolute; right: 8px; bottom: 5px; width: 42px; height: 42px; fill: none; stroke: currentColor; stroke-width: 2.4;
        stroke-linecap: round; stroke-linejoin: round; visibility: hidden; }
      .${P}-pr.is-ok { border-color: var(--u-green); color: var(--u-green-ink); }
      .${P}-pr.is-back { border-color: var(--u-orange); color: var(--u-orange-ink); }
      .${P}-pr.is-ok .${P}-ok, .${P}-pr.is-back .${P}-bk-i { visibility: visible; }
      .${P}-man { position: absolute; left: 0; top: 0; width: 926px; height: 850px; z-index: 7; overflow: visible; fill: var(--u-ink); }
      .${P}-man text { font: 500 34px/1 var(--sans); text-anchor: middle; }
      .${P}-arm { fill: none; stroke: var(--u-ink); stroke-width: 26; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-mode { position: absolute; left: 0; top: 806px; width: 926px; margin: 0; font: 400 22px/1.4 var(--mono); letter-spacing: .12em;
        text-transform: uppercase; color: var(--u-ink); }
      .${P}:not(.is-built) .${P}-mode { top: 696px; left: 60px; }
      .${P}-still .${P}-t, .${P}-still .${P}-you, .${P}-still .${P}-frame,
      .${P}-still .${P}-shop, .${P}-still .${P}-h > span { transition: none !important; }
      .${P}-still .${P}-caret { animation: none; }
      @media (prefers-reduced-motion: reduce) {
        .${P}-t, .${P}-you, .${P}-frame, .${P}-shop, .${P}-h > span { transition: none !important; }
        .${P}-caret { animation: none; }
      }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    // The code mosaic, one character per tile: what you set by hand, and what the press prints.
    const CODE = ["if(ok){", "  ship()", "}else{", "  fix()", "  test()", "}"];
    const HUES = { if: "purple", else: "purple", ok: "orange-dk", ship: "green", fix: "green", test: "green" };
    const CHARS = CODE.flatMap((line, r) => [...line.matchAll(/[a-z]+|[^a-z\s]/g)].flatMap(m =>
      [...m[0]].map((ch, j) => ({ ch, r, c: m.index + j, hue: HUES[m[0]] }))));
    const glyph = ({ ch, hue }, cls = "") => h("i", { class: `${P}-c ${hue ? "" : "is-punct"} ${cls}`, style: hue ? `--u-c: var(--u-${hue})` : "" }, ch);
    const CELL = 100, HX = 62, HY = 62; // hand frame
    const PX = 28, PY = 150 + 96, PLATE = 36; // press plate, art coordinates
    const HAND = 13, SET_MS = 700, MORPH = 1500, CYC = 2400;
    const INTENTS = ["add dark mode", "fix flaky test", "update docs", "bump deps"];
    // press runs in order: which intent, and whether its first print is sent back (illustrative)
    const RUNS = [[0], [1], [2, true], [2], [3]];
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const jit = a => Math.round(-a + rnd() * 2 * a);
    const tiles = CHARS.map(o => ({
      el: glyph(o, `${P}-t`), ...o,
      pile: `translate(${HX + o.c * CELL + jit(20)}px, ${HY + o.r * CELL + 14 + jit(22)}px) rotate(${jit(24)}deg)`,
      hand: `translate(${HX + o.c * CELL + jit(5)}px, ${HY + o.r * CELL + jit(6)}px) rotate(${jit(6)}deg)`,
      plate: `translate(${PX + o.c * PLATE}px, ${PY + o.r * PLATE}px) scale(.36)`,
    }));

    tiles.forEach(t => t.el.setAttribute("data-cracktro-overlap", "ignore")); // crooked and loose on purpose
    const mark = (cls, d) => s("svg", { class: `${P}-${cls}`, viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false" },
      s("path", { d, "data-cracktro-arrow": "ignore" }));
    const cards = INTENTS.map((txt, i) => h("div", { class: `${P}-pr`, style: `z-index: ${i === 3 ? 3 : i}` },
      h("div", { class: `${P}-sheet`, "data-cracktro-overlap": "ignore" }, CHARS.map(o => { const el = glyph(o); el.style.gridArea = `${o.r + 1} / ${o.c + 1}`; return el; })),
      h("span", { class: `${P}-lab` }, `PR ${txt}`),
      mark("ok", "M3 8.5l3.2 3.2L13 4.8"), mark("bk-i", "M6 3.5L2.5 7 6 10.5M3 7h6.5a3.5 3.5 0 0 1 0 7H8")));

    const you = h("span", { class: `u-pill ${P}-you` }, "you", h("i", { class: `${P}-caret` }));
    const hop = h("span", { class: `${P}-hop` });
    const hopper = h("i", { class: `${P}-hopper ${P}-shop` });
    const knob = h("i", { class: `${P}-knob` });
    const press = h("div", { class: `${P}-press ${P}-shop` }, h("b", {}, "Your process"), h("i", { class: `${P}-plate` }), knob, h("b", {}, "You tune it"));
    const SHOULDER = [826, 510], REST = [780, 670];
    const arm = s("path", { class: `${P}-arm` });
    const hand = s("circle", { r: 20 });
    const man = s("svg", { class: `${P}-man ${P}-shop`, viewBox: "0 0 926 850", "aria-hidden": "true", focusable: "false" },
      s("rect", { x: 0, y: 784, width: 926, height: 4 }),
      s("text", { x: 846, y: 330 }, "You review"),
      s("circle", { cx: 860, cy: 402, r: 46 }), s("path", { d: "M800 786V530a62 62 0 0 1 124 0V786Z" }), arm, hand);
    const mode = h("p", { class: `${P}-mode` });
    const art = h("div", { class: `${P}-box`, role: "img" },
      h("i", { class: `${P}-frame` }), hopper, press, hop, cards, tiles.map(t => t.el), man, you, mode);
    const root = frame(`u-process ${P}`, eyebrow(),
      h("div", { class: `${P}-col` },
        h("h2", { class: `u-h ${P}-h` },
          h("span", {}, "Stop placing code by hand."), " ",
          h("span", { class: "u-em" }, "Build the process that turns intent into reviewed PRs."))),
      art);
    const slideEl = root.firstChild;

    const ease = u => (u <= 0 ? 0 : u >= 1 ? 1 : 1 - (1 - u) ** 3);
    const span = (ms, a, b) => ease((ms - a) / (b - a));
    // Sheets start hidden behind the press and slide straight out to their level in the tower.
    const X_IN = 4, X_OUT = 410, topOf = i => 470 - i * 100;
    const reach = (i, u) => {
      const x = REST[0] + (X_OUT + 348 - REST[0]) * u, y = REST[1] + (topOf(i) + 290 - REST[1]) * u;
      arm.setAttribute("d", `M${SHOULDER}L${x.toFixed(1)} ${y.toFixed(1)}`);
      hand.setAttribute("cx", x.toFixed(1)); hand.setAttribute("cy", y.toFixed(1));
    };

    let step = 0, t0 = 0, placed = -1;
    const reduced = () => window.CracktroDeck.reducedMotion();
    const now = () => window.CracktroDeck.now();
    const place = n => {
      if (n === placed) return;
      placed = n;
      tiles.forEach((t, i) => {
        t.el.style.transitionDelay = "0ms";
        t.el.style.transform = i < n ? t.hand : t.pile;
        t.el.classList.toggle("is-loose", i >= n);
      });
      const cur = tiles[Math.max(0, Math.min(n, HAND) - 1)];
      you.style.transform = `translate(${HX + cur.c * CELL}px, ${HY + (cur.r + 1) * CELL + 6}px)`;
    };
    // The process run at `run` ms after the morph: intent in, press, sheet out, review; then hold on the last approval.
    const run1 = run => {
      const cur = Math.floor(run / CYC), live = cur >= 0 && cur < RUNS.length, ms = live ? run - cur * CYC : 0;
      const [job, sentBack] = live ? RUNS[cur] : [];
      hopper.style.transform = live && ms > 450 && ms < 620 ? "translateY(26px)" : "";
      hop.textContent = live ? INTENTS[job] : "";
      hop.style.transform = `translateY(${Math.round(20 + span(ms, 150, 450) * 96)}px)`;
      hop.style.opacity = live && ms < 450 ? "1" : "0";
      const tuned = cur > 2 ? 1 : cur === 2 ? span(ms, 1900, 2300) : 0;
      knob.style.transform = `rotate(${(-50 + 100 * tuned).toFixed(1)}deg)`;
      cards.forEach((card, i) => {
        const last = RUNS.findLastIndex(r => r[0] === i), mine = live && job === i;
        let x = X_IN, ok = cur > last, bad = false;
        if (ok) x = X_OUT;
        if (mine) {
          x = X_IN + (X_OUT - X_IN) * span(ms, 620, 1100);
          ok = !sentBack && ms >= 1450;
          bad = !!sentBack && ms >= 1450;
          if (sentBack) x -= (X_OUT - X_IN) * span(ms, 1800, 2200);
        }
        card.style.opacity = ok || (mine && ms > 620 && !(sentBack && ms > 2200)) ? "1" : "0";
        card.style.transform = `translate(${x.toFixed(1)}px, ${topOf(i)}px)`;
        card.classList.toggle("is-ok", ok);
        card.classList.toggle("is-back", bad);
      });
      if (live) reach(job, span(ms, 1100, 1450) - span(ms, 1600, 1900) * (cur === RUNS.length - 1 ? 0 : 1));
      else reach(INTENTS.length - 1, cur < 0 ? 0 : 1);
    };
    const paint = jump => {
      slideEl.classList.toggle("is-built", step > 0);
      if (step === 0) {
        run1(-MORPH);
        placed = -1;
        place(reduced() || jump === "still" ? HAND : 0);
        mode.textContent = "By hand · one tile at a time";
        art.setAttribute("aria-label", "Illustrative. Tiles, one character each, spell six lines of code inside a dashed frame; a person sets them one at a time, slightly crooked, and the rest still lie loose.");
      } else {
        placed = -1;
        tiles.forEach(t => {
          // all tiles move together so the grid contracts into the plate without tiles crossing
          t.el.style.transitionDelay = "0ms";
          t.el.style.transform = t.plate;
          t.el.classList.remove("is-loose");
        });
        run1(reduced() || jump === "still" ? Infinity : -MORPH);
        mode.textContent = "Illustrative · intent in, reviewed PRs out";
        art.setAttribute("aria-label", "Illustrative. The same tiles are pulled into the plate of a press labelled your process, with a dial: you tune it. Each intent dropped in prints one large crisp copy of the code on a pull request. A person beside the tower reaches out and reviews each sheet. Four checked sheets stack up: add dark mode, fix flaky test, update docs, bump deps. Update docs was sent back once and passed after the dial was turned.");
      }
    };
    const go = (n, via) => {
      step = n;
      t0 = now();
      slideEl.classList.toggle(`${P}-still`, via !== "next" || reduced());
      paint(via);
      if (via === "enter" && !reduced()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
    };
    const SAY = [
      "Stop placing code by hand. Six lines of code are set by hand, one crooked tile per character; the rest lie loose.",
      "Build the process that turns intent into reviewed PRs. The same tiles snap into the plate of a press labelled your process. Each intent prints one crisp copy on a pull request and a person reviews it. Four checked sheets stack into a tower; one was sent back, the process was tuned, and its reprint passed.",
    ];
    const st = stepper(1, {
      onStep: (k2, n, o) => {
        const via = how(k2, n, o);
        // entering backwards lands on the held final frame; entering forwards plays the hand placement
        go(k2, via === "still" || (via === "enter" && k2 > 0) ? "still" : via === "enter" ? "enter" : "next");
      },
      describe: k2 => SAY[k2],
    });
    return {
      group: "thesis",
      notes:
        "What: The thesis: stop hand-placing code and build the process that turns intent into reviewed pull requests, which is how features become trusted.\nWhy: Illustrative, not measured: the same tiles you placed one at a time become the plate of a press; each intent prints a PR, you tune the press and review its output. One sheet goes back, the dial turns, and the reprint passes.\nWhen: After trust-your-process, read the first line while the tiles go in by hand, press → to pull them into the press, and let the tower of reviewed PRs grow before advancing.",
      el: root,
      ...st,
      tick(t) {
        if (reduced() || slideEl.classList.contains(`${P}-still`)) return;
        const dt = t - t0;
        if (step === 0) { place(Math.max(0, Math.min(HAND, Math.floor((dt - 500) / SET_MS) + 1))); return; }
        run1(dt - MORPH);
      },
    };
  },
});
