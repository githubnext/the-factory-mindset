window.CracktroDeck.slide({
  id: "factory-mindset",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame, art }) => {
    const P = "s-factory-mindset";
    const CSS = `
      .${P}-col { position: absolute; left: 64px; top: 184px; width: 1000px; }
      .${P}-h { font-size: 88px; line-height: 1.06; }
      .${P}-h > span { display: block; }
      .${P}-h > span + span { margin-top: 40px; transition: opacity .6s .35s; }
      .${P}:not(.is-built) .${P}-h > .u-em { opacity: 0; }
      .${P}-box { position: absolute; left: 1176px; top: 240px; width: 528px; height: 528px; }
      .${P}-frame { position: absolute; inset: 0; border: 2px dashed var(--u-muted); transition: opacity .5s; }
      .${P}.is-built .${P}-frame { opacity: 0; }
      .${P}-t { position: absolute; left: 0; top: 0; width: 66px; height: 66px; background: var(--u-c);
        transition: transform .55s cubic-bezier(.2,.9,.2,1), opacity .4s, filter .4s; will-change: transform; }
      .${P}-t.is-loose { opacity: .45; filter: saturate(.35); }
      .${P}-t.is-hot { filter: brightness(1.3); transition-duration: .55s, .4s, .15s; }
      .${P}-w { --u-c: #ffffff; box-sizing: border-box; border: 2px solid var(--u-rule); display: grid; place-items: center;
        font: 400 36px/1 var(--mono); color: var(--u-ink); }
      .${P}-pk { --u-c: var(--u-pink); } .${P}-mg { --u-c: var(--u-pink-br); }
      .${P}-gd { --u-c: var(--u-green); } .${P}-gb { --u-c: var(--u-green-2); }
      .${P}-pu { --u-c: var(--u-purple); } .${P}-bk { --u-c: var(--u-purple-dk); }
      .${P}-or { --u-c: var(--u-orange); } .${P}-br { --u-c: var(--u-orange-dk); } .${P}-mu { --u-c: var(--u-mustard); }
      .${P}-you { position: absolute; left: 0; top: 0; gap: 6px; background: var(--u-canvas); z-index: 2;
        transition: transform .55s cubic-bezier(.2,.9,.2,1), opacity .3s; }
      .${P}-caret { width: 3px; height: 20px; background: var(--u-ink); animation: ${P}-blink 1s steps(2, jump-none) 8; }
      .${P}.is-built .${P}-you { opacity: 0; }
      .${P}-rev { position: absolute; left: 0; top: 568px; height: 48px; box-sizing: border-box; opacity: 0; transition: opacity .4s .5s; }
      .${P}.is-built .${P}-rev { opacity: 1; }
      .${P}-in { position: absolute; left: 0; top: -72px; transition: opacity .3s; }
      .${P}-scan { position: absolute; left: -16px; top: 0; width: 560px; height: 4px; background: var(--u-ink); opacity: 0; z-index: 2; }
      .${P}-out { position: absolute; left: 0; top: 568px; width: 680px; height: 48px; }
      .${P}-pr { position: absolute; left: 0; top: 0; width: 120px; height: 48px; box-sizing: border-box; display: flex;
        align-items: center; justify-content: center; gap: 8px; border: 2px solid var(--u-green); border-radius: 8px; width: 112px;
        background: var(--u-canvas); font: 400 20px/1 var(--mono); letter-spacing: .08em; color: var(--u-green-ink);
        opacity: 0; transform: translate(0, -36px); transition: transform .45s cubic-bezier(.2,.9,.2,1), opacity .45s; }
      .${P}-pr svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
        animation: ${P}-pop .25s .45s both; }
      .${P}-pr { animation: ${P}-ok .3s .45s both; }
      .${P}-pr.is-back { border-color: var(--u-orange); color: var(--u-orange-ink); animation-name: ${P}-back; }
      @keyframes ${P}-ok { from { border-color: var(--u-muted); color: var(--u-ink); } }
      @keyframes ${P}-back { from { border-color: var(--u-muted); color: var(--u-ink); } }
      @keyframes ${P}-pop { from { transform: scale(0); } }
      .${P}-mode { position: absolute; left: 0; top: 708px; width: 528px; margin: 0; font: 400 22px/1.4 var(--mono); letter-spacing: .12em;
        text-transform: uppercase; color: var(--u-ink); }
      .${P}-still .${P}-t, .${P}-still .${P}-you, .${P}-still .${P}-rev, .${P}-still .${P}-pr, .${P}-still .${P}-frame { transition: none !important; }
      .${P}-still .${P}-caret, .${P}-still .${P}-pr, .${P}-still .${P}-pr svg { animation: none; }
      @media (prefers-reduced-motion: reduce) {
        .${P}-t, .${P}-you, .${P}-rev, .${P}-pr, .${P}-frame { transition: none !important; }
        .${P}-caret, .${P}-pr, .${P}-pr svg { animation: none; }
      }
      @keyframes ${P}-blink { from { transform: scaleY(1); } to { transform: scaleY(.3); } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    // The Universe mosaic from the source slide: pink band on top, greens, purple and black, burnt orange, mustard
    // at the bottom, with white tiles holding code glyphs.
    const MAP = ["MPPMPPMP", "PPWPPMPP", "GgGGgWGg", "gGGgGGgG", "UUKUWUUK", "OoOOOoWO", "YOYYoYYY", "YYYWYYYY"];
    const HUE = { M: "mg", P: "pk", G: "gd", g: "gb", U: "pu", K: "bk", O: "or", o: "br", Y: "mu" };
    const GLYPHS = ["=", "(", ")", "<", "="];
    const CELL = 66;
    const CYCLE = 1600;
    const SPREAD = 1.3;
    const HAND = 10; // tiles a person places before the slide holds: the top row and a little more
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    let glyph = 0;
    const tiles = [];
    MAP.forEach((row, r) => [...row].forEach((ch, c) => {
      const el = ch === "W"
        ? h("i", { class: `${P}-t ${P}-w` }, GLYPHS[glyph++])
        : h("i", { class: `${P}-t ${P}-${HUE[ch]}` });
      tiles.push({
        el, r, c,
        // loose parts on the bench: the grid spread out and knocked crooked, so the snap is a contraction and no tile
        // ever hides another
        pile: `translate(${Math.round(SPREAD * c * CELL - (SPREAD - 1) * 231 + (-8 + rnd() * 16))}px, ${Math.round(SPREAD * r * CELL + (-8 + rnd() * 16))}px) rotate(${Math.round(-22 + rnd() * 44)}deg)`,
        hand: `translate(${c * CELL + Math.round(-5 + rnd() * 10)}px, ${r * CELL + Math.round(-5 + rnd() * 10)}px) rotate(${Math.round(-5 + rnd() * 10)}deg)`,
        grid: `translate(${c * CELL}px, ${r * CELL}px)`,
      });
    }));
    // hand-placed tiles stack above the pile; glyph tiles stay readable above both
    tiles.slice(0, HAND).forEach(t => (t.el.style.zIndex = 1));
    tiles.filter(t => t.el.classList.contains(`${P}-w`)).forEach(t => (t.el.style.zIndex = 1));
    const you = h("span", { class: `u-pill ${P}-you` }, "you", h("i", { class: `${P}-caret` }));
    const rev = h("span", { class: `u-pill ${P}-rev` }, "you review");
    const intent = h("span", { class: `u-pill u-blue ${P}-in` }, "intent");
    const scan = h("i", { class: `${P}-scan` });
    const out = h("div", { class: `${P}-out` });
    const mode = h("p", { class: `${P}-mode` });
    const art = h("div", { class: `${P}-box`, role: "img" },
      h("i", { class: `${P}-frame` }), tiles.map(t => t.el), scan, intent, you, rev, out, mode);
    const root = frame(`u-process ${P}`, eyebrow(),
      h("div", { class: `${P}-col` },
        h("h2", { class: `u-h ${P}-h` },
          h("span", {}, "Stop manually translating intent into code."), " ",
          h("span", { class: "u-em" }, "Engineer processes that create trusted features."))),
      art);
    const slideEl = root.firstChild;
    // a checkmark glyph, not an arrowhead: opt out of the arrows.mjs geometry check
    const check = () => s("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false" }, s("path", { d: "M3 8.5l3.2 3.2L13 4.8", "data-cracktro-arrow": "ignore" }));
    const back = () => s("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false" }, s("path", { d: "M6 3.5L2.5 7 6 10.5M3 7h6.5a3.5 3.5 0 0 1 0 7H8" }));

    let step = 0, t0 = 0, placed = -1, emitted = 0, chips = [], base = 200;
    const SHOW = 3;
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
      you.style.transform = `translate(${cur.c * CELL - 6}px, -132px)`;
    };
    const slot = (chip, k) => {
      chip.style.opacity = k < 0 || k >= SHOW ? "0" : "1";
      chip.style.transform = k < 0 ? `translate(${base}px, -36px)` : `translate(${base + k * 128}px, 0)`;
    };
    const emit = n => {
      if (n === emitted) return;
      if (n < emitted) { out.replaceChildren(); chips = []; emitted = 0; }
      while (emitted < n) {
        // the reviewer sends some back: the gate is what makes the output trusted
        const sent = (emitted + 1) % 4 === 3;
        const chip = h("span", { class: `${P}-pr${sent ? " is-back" : ""}` }, sent ? back() : check(), "PR");
        out.append(chip);
        chips.unshift(chip);
        if (!slideEl.classList.contains(`${P}-still`)) void chip.offsetWidth; // start from above the row, then slide in
        emitted++;
      }
      chips.forEach((chip, k) => slot(chip, k));
      chips.splice(SHOW + 1).forEach(chip => chip.remove());
    };
    let hot = -1;
    const heat = row => {
      if (row === hot) return;
      hot = row;
      tiles.forEach(t => t.el.classList.toggle("is-hot", t.r === row));
    };
    const paint = () => {
      slideEl.classList.toggle("is-built", step > 0);
      heat(-1);
      scan.style.opacity = "0";
      intent.style.transform = "";
      intent.style.opacity = step > 0 ? "1" : "0";
      if (step === 0) {
        emit(0);
        placed = -1;
        place(reduced() ? HAND : 0);
        mode.textContent = "By hand · one tile at a time";
        art.setAttribute("aria-label", "Loose code tiles lie around a mosaic frame; a person places them into it one at a time, slightly crooked.");
      } else {
        placed = -1;
        tiles.forEach(t => {
          t.el.style.transitionDelay = `${(t.r * 8 + t.c) * 16}ms, 0ms, 0ms`;
          t.el.style.transform = t.grid;
          t.el.classList.remove("is-loose");
        });
        base = (rev.offsetWidth || 180) + 20;
        emit(reduced() ? 4 : 0);
        mode.textContent = "By process · intent in, PRs out";
        art.setAttribute("aria-label", "The same tiles form an ordered factory grid: intent goes in at the top, the scan rebuilds the code row by row, and each change comes out as a pull request at your review gate: most get a check, some are sent back.");
      }
    };
    const go = (n, jump) => {
      step = n;
      t0 = now();
      slideEl.classList.toggle(`${P}-still`, !!jump || reduced());
      paint();
      if (jump && !reduced()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
    };
    const SAY = [
      "Stop manually translating intent into code. A person places code tiles into the mosaic by hand, one at a time; the rest lie loose.",
      "Engineer processes that create trusted features. The same tiles snap into an ordered factory grid. Intent goes in at the top and the scan rebuilds the code row by row; each change comes out as a pull request at your review gate, where most get a check and some are sent back.",
    ];
    const st = stepper(1, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        if (via !== "still") { go(k, via === "enter"); return; }
        step = k;
        slideEl.classList.add(`${P}-still`);
        scan.style.opacity = "0";
        heat(-1);
        intent.style.transform = "";
        intent.style.opacity = step > 0 ? "1" : "0";
        if (step === 0) place(HAND);
        else emit(Math.max(emitted, 4));
      },
      describe: k => SAY[k],
    });
    return {
      group: "thesis",
      notes:
        "What: The thesis: stop hand-translating intent into code and engineer the process that turns intent into trusted, reviewed features.\nWhy: The illustrative mosaic shows the shift: the same pieces, placed one at a time by hand, then assembled by a process that keeps shipping reviewed PRs.\nWhen: After the empty CI/CD rail, read the first line, press → to snap the tiles into the factory and reveal the second line, then advance to the Design the line band, the first of three mindset shifts.",
      el: root,
      ...st,
      tick(t) {
        if (reduced()) return;
        const dt = t - t0;
        if (step === 0) { place(Math.max(0, Math.min(HAND, Math.floor((dt - 500) / 1100) + 1))); return; }
        const loops = window.CracktroDeck.animationLoops();
        const run = Math.max(0, dt - 1400);
        const n = Math.min(loops, Math.floor(run / CYCLE));
        const f = n >= loops ? 0 : (run % CYCLE) / CYCLE;
        emit(dt < 1400 ? 0 : n + (f > 0.8 ? 1 : 0));
        const live = dt >= 1400 && n < loops;
        intent.style.transform = live ? `translate(${Math.min(f / 0.25, 1) * 200}px, ${Math.min(f / 0.25, 1) * 56}px)` : "";
        intent.style.opacity = live && f > 0.2 && f < 0.95 ? "0" : "1";
        scan.style.opacity = live && f > 0.2 && f < 0.8 ? "1" : "0";
        const sweep = Math.max(0, Math.min(1, (f - 0.2) / 0.6));
        scan.style.transform = `translateY(${sweep * 524}px)`;
        heat(live && f > 0.2 && f < 0.8 ? Math.min(7, Math.floor(sweep * 524 / CELL)) : -1);
      },
    };
  },
});
