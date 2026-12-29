// Thesis: the same code tiles, placed one at a time by hand, are pulled into a process (a press whose plate holds the
// mosaic). Each intent dropped into the hopper rebuilds the plate row by row and prints one pull request carrying that
// mosaic; you review it. Checked PRs pile into a tower beside the press; a rejected one goes back up to the intent lane.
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
      .${P}-box { position: absolute; left: 1104px; top: 136px; width: 752px; height: 800px; }
      .${P}-frame { position: absolute; left: 112px; top: 120px; width: 528px; height: 528px; box-sizing: border-box;
        border: 2px dashed var(--u-muted); transition: opacity .5s; }
      .${P}.is-built .${P}-frame { opacity: 0; }
      .${P}-t { position: absolute; left: 0; top: 0; width: 66px; height: 66px; background: var(--u-c); transform-origin: 0 0; z-index: 3;
        transition: transform .6s cubic-bezier(.2,.9,.2,1), opacity .4s, filter .4s; will-change: transform; }
      .${P}-t.is-loose { filter: saturate(.3) brightness(1.2); }
      .${P}-w { --u-c: #ffffff; box-sizing: border-box; border: 2px solid var(--u-rule); display: grid; place-items: center;
        font: 400 36px/1 var(--mono); color: #000000; z-index: 5; }
      .${P}-pk { --u-c: var(--u-pink); } .${P}-mg { --u-c: var(--u-pink-br); }
      .${P}-gd { --u-c: var(--u-green); } .${P}-gb { --u-c: var(--u-green-2); }
      .${P}-pu { --u-c: var(--u-purple); } .${P}-bk { --u-c: var(--u-purple-dk); }
      .${P}-or { --u-c: var(--u-orange); } .${P}-br { --u-c: var(--u-orange-dk); } .${P}-mu { --u-c: var(--u-mustard); }
      .${P}-you { position: absolute; left: 0; top: 0; gap: 6px; background: var(--u-canvas); z-index: 4;
        transition: transform .55s cubic-bezier(.2,.9,.2,1), opacity .3s; }
      .${P}-caret { width: 3px; height: 20px; background: var(--u-ink); animation: ${P}-blink 1s steps(2, jump-none) 8; }
      .${P}.is-built .${P}-you { opacity: 0; }
      @keyframes ${P}-blink { from { transform: scaleY(1); } to { transform: scaleY(.3); } }
      .${P}-press { position: absolute; left: 0; top: 130px; width: 320px; height: 510px; box-sizing: border-box; border-radius: 16px;
        background: var(--u-ink); z-index: 2; transform-origin: 50% 100%; opacity: 0; transition: opacity .4s .65s; }
      .${P}.is-built .${P}-press { opacity: 1; }
      .${P}-press > b { position: absolute; left: 28px; top: 26px; font: 400 22px/1 var(--mono); letter-spacing: .14em;
        text-transform: uppercase; color: var(--u-canvas); font-weight: 400; }
      .${P}-plate { position: absolute; left: 22px; top: 64px; width: 276px; height: 276px; box-sizing: border-box; border-radius: 6px;
        background: var(--u-canvas); }
      .${P}-tune { position: absolute; left: 28px; top: 372px; background: var(--u-canvas); }
      .${P}-slot { position: absolute; right: -2px; top: 428px; width: 16px; height: 60px; border-radius: 4px 0 0 4px; background: var(--u-canvas); }
      .${P}-hop { position: absolute; left: 24px; top: 0; z-index: 1; background: var(--u-canvas); opacity: 0; }
      .${P}-scan { position: absolute; left: 14px; top: 0; width: 292px; height: 4px; background: var(--u-blue); opacity: 0; z-index: 4; }
      .${P}-pr { position: absolute; left: 0; top: 0; width: 360px; height: 52px; box-sizing: border-box; display: flex; align-items: center;
        gap: 12px; padding: 0 12px 0 6px; border: 2px solid var(--u-muted); border-radius: 8px; background: var(--u-canvas); z-index: 1;
        font: 400 19px/1 var(--mono); color: var(--u-ink); white-space: nowrap; opacity: 0; transition: border-color .25s, color .25s; }
      .${P}-pr > span { flex: 1; overflow: hidden; text-overflow: ellipsis; }
      .${P}-pr > span > em { font-style: normal; letter-spacing: .08em; }
      .${P}-mini { display: grid; grid-template-columns: repeat(8, 5px); grid-auto-rows: 5px; flex: none; }
      .${P}-mini > i { background: var(--u-c); }
      .${P}-mini > i.${P}-w { border: 0; }
      .${P}-pr svg { width: 22px; height: 22px; flex: none; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round;
        stroke-linejoin: round; visibility: hidden; }
      .${P}-pr.is-ok { border-color: var(--u-green); color: var(--u-green-ink); }
      .${P}-pr.is-back { border-color: var(--u-orange); color: var(--u-orange-ink); }
      .${P}-pr.is-ok .${P}-ok, .${P}-pr.is-back .${P}-bk-i { visibility: visible; }
      .${P}-pr.is-ok > span, .${P}-pr.is-back > span { color: var(--u-ink); }
      .${P}-rev { position: absolute; left: 372px; top: 660px; background: var(--u-canvas); opacity: 0; transition: opacity .4s .6s; }
      .${P}.is-built .${P}-rev { opacity: 1; }
      .${P}-mode { position: absolute; left: 0; top: 760px; width: 752px; margin: 0; font: 400 22px/1.4 var(--mono); letter-spacing: .12em;
        text-transform: uppercase; color: var(--u-ink); }
      .${P}-still .${P}-t, .${P}-still .${P}-you, .${P}-still .${P}-rev, .${P}-still .${P}-pr, .${P}-still .${P}-frame,
      .${P}-still .${P}-press, .${P}-still .${P}-h > span { transition: none !important; }
      .${P}-still .${P}-caret { animation: none; }
      @media (prefers-reduced-motion: reduce) {
        .${P}-t, .${P}-you, .${P}-rev, .${P}-pr, .${P}-frame, .${P}-press, .${P}-h > span { transition: none !important; }
        .${P}-caret { animation: none; }
      }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    // The Universe mosaic from the source slide (pink, greens, purple and black, burnt orange, mustard) with white
    // code-glyph tiles. It is what you build by hand, and the first thing the process prints.
    const MAP = ["MPPMPPMP", "PPWPPMPP", "GgGGgWGg", "gGGgGGgG", "UUKUWUUK", "OoOOOoWO", "YOYYoYYY", "YYYWYYYY"];
    const HUE = { M: "mg", P: "pk", G: "gd", g: "gb", U: "pu", K: "bk", O: "or", o: "br", Y: "mu", W: "w" };
    const GL = "=()<=;{}";
    const CELL = 66, MINI = 33;
    const HX = 112, HY = 120; // hand frame origin
    const PX = 22 + 0, PY = 130 + 64; // plate origin inside the press (art coordinates)
    const HAND = 10;
    const MORPH = 1500, CYC = 1500;
    const INTENTS = ["add dark mode", "fix flaky test", "update docs", "triage issue", "bump deps", "speed up CI",
      "add retry", "clarify error", "fix typo", "add a11y labels"];
    const BACK = new Set([3, 7]); // illustrative: some PRs fail review and go back to intent
    const TOT = INTENTS.length;
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    // Every intent rebuilds the plate into a different mosaic: same parts, new feature.
    const FAM = [["M", "P"], ["G", "g"], ["U", "K"], ["O", "o"], ["Y", "O"]];
    const PAT = [MAP.map(r => [...r])];
    for (let i = 1; i < TOT; i++) {
      const rows = [];
      let f = Math.floor(rnd() * FAM.length);
      for (let r = 0; r < 8; r++) {
        if (r % 2 === 0 && rnd() < .7) f = (f + 1 + Math.floor(rnd() * 2)) % FAM.length;
        const [a, b] = FAM[f];
        const w = rnd() < .6 ? Math.floor(rnd() * 8) : -1;
        rows.push([...Array(8)].map((_, c) => (c === w ? "W" : rnd() < .7 ? a : b)));
      }
      PAT.push(rows);
    }

    const tiles = [];
    MAP.forEach((row, r) => [...row].forEach((ch, c) => {
      const el = h("i", { class: `${P}-t` });
      tiles.push({
        el, r, c, ch: "",
        pile: `translate(${Math.round(HX + 1.2 * c * CELL - 0.2 * 231 + (-8 + rnd() * 16))}px, ${Math.round(HY + 1.2 * r * CELL + (-8 + rnd() * 16))}px) rotate(${Math.round(-22 + rnd() * 44)}deg)`,
        hand: `translate(${HX + c * CELL + Math.round(-5 + rnd() * 10)}px, ${HY + r * CELL + Math.round(-5 + rnd() * 10)}px) rotate(${Math.round(-5 + rnd() * 10)}deg)`,
        plate: `translate(${PX + 6 + c * MINI}px, ${PY + 6 + r * MINI}px) scale(.5)`,
      });
    }));
    const paintTile = (t, ch) => {
      if (t.ch === ch) return;
      t.ch = ch;
      t.el.className = `${P}-t ${P}-${HUE[ch]}`;
      t.el.textContent = ch === "W" ? GL[(t.r + t.c) % GL.length] : "";
    };
    tiles.forEach(t => paintTile(t, MAP[t.r][t.c]));
    tiles.slice(0, HAND).forEach(t => (t.el.style.zIndex = 4));

    const check = () => s("svg", { class: `${P}-ok`, viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false" },
      s("path", { d: "M3 8.5l3.2 3.2L13 4.8", "data-cracktro-arrow": "ignore" }));
    const back = () => s("svg", { class: `${P}-bk-i`, viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false" },
      s("path", { d: "M6 3.5L2.5 7 6 10.5M3 7h6.5a3.5 3.5 0 0 1 0 7H8", "data-cracktro-arrow": "ignore" }));
    const mini = rows => h("b", { class: `${P}-mini` }, rows.flatMap(row => row.map(ch => h("i", { class: `${P}-${HUE[ch]}` }))));
    const cards = INTENTS.map((txt, i) => h("div", { class: `${P}-pr` }, mini(PAT[i]), h("span", {}, h("em", {}, "PR "), txt),
      BACK.has(i) ? back() : check()));
    const towerK = []; // tower slot of each card: checked PRs before it
    let k = 0;
    INTENTS.forEach((_, i) => { towerK.push(k); if (!BACK.has(i)) k++; });

    const you = h("span", { class: `u-pill ${P}-you` }, "you", h("i", { class: `${P}-caret` }));
    const hop = h("span", { class: `u-pill u-blue ${P}-hop` }, "intent");
    const scan = h("i", { class: `${P}-scan` });
    const press = h("div", { class: `${P}-press` }, h("b", {}, "Your process"), h("i", { class: `${P}-plate` }),
      h("span", { class: `u-pill ${P}-tune` }, "you tune it"), h("i", { class: `${P}-slot` }));
    const rev = h("span", { class: `u-pill ${P}-rev` }, "you review");
    const mode = h("p", { class: `${P}-mode` });
    const art = h("div", { class: `${P}-box`, role: "img" },
      h("i", { class: `${P}-frame` }), press, hop, cards, tiles.map(t => t.el), scan, you, rev, mode);
    const root = frame(`u-process ${P}`, eyebrow(),
      h("div", { class: `${P}-col` },
        h("h2", { class: `u-h ${P}-h` },
          h("span", {}, "Stop placing code by hand."), " ",
          h("span", { class: "u-em" }, "Build the process that turns intent into reviewed PRs."))),
      art);
    const slideEl = root.firstChild;

    const ease = u => (u <= 0 ? 0 : u >= 1 ? 1 : 1 - (1 - u) ** 3);
    const at = (el, x, y, o) => { el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`; el.style.opacity = String(o); };
    const TX = 372, TB = 640, PITCH = 58;
    const tY = i => TB - 52 - towerK[i] * PITCH;
    const SX = 0, SY = 130 + 432; // card emerges at the slot, from behind the press
    const LX = 0, LY = 0; // the intent lane above the press, where rejected PRs wait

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
      you.style.transform = `translate(${HX + cur.c * CELL - 6}px, ${HY - 64}px)`;
    };
    // The process run at time `run` after the morph: one PR per intent, then hold.
    const run1 = run => {
      const cur = Math.floor(run / CYC);
      const f = run / CYC - cur;
      const live = cur >= 0 && cur < TOT;
      // plate: rows rebuild to the current intent's mosaic as the scan passes
      const sweep = live ? Math.max(0, Math.min(1, (f - .2) / .35)) : 0;
      const row = Math.floor(sweep * 8);
      tiles.forEach(t => {
        const p = cur >= TOT ? TOT - 1 : cur < 0 ? 0 : t.r < row || f >= .55 ? cur : Math.max(0, cur - 1);
        paintTile(t, PAT[p][t.r][t.c]);
      });
      scan.style.opacity = live && f > .2 && f < .55 ? "1" : "0";
      scan.style.transform = `translateY(${PY + 4 + sweep * 266}px)`;
      press.style.transform = live && f > .55 && f < .65 ? "scaleY(.975)" : "";
      // intent drops into the hopper, then waits idle at the end
      if (live && f < .25) { hop.textContent = INTENTS[cur]; at(hop, 24, 40 + ease(f / .25) * 80, f > .18 ? 0 : 1); }
      else if (!live && cur >= TOT) { hop.textContent = "intent"; at(hop, 24, 72, 1); }
      else at(hop, 24, 40, 0);
      let lastBack = -1;
      cards.forEach((card, i) => {
        const u = (run - i * CYC) / CYC;
        if (BACK.has(i) && u >= 1.25) lastBack = i;
        card.classList.toggle("is-ok", u >= .85 && !BACK.has(i));
        card.classList.toggle("is-back", u >= .85 && BACK.has(i));
        if (u < .6) { at(card, SX, SY, 0); return; }
        const m = ease((u - .6) / .25);
        if (!BACK.has(i) || u < 1) { at(card, SX + (TX - SX) * m, SY + (tY(i) - SY) * m, 1); return; }
        const b = ease((u - 1) / .25);
        at(card, TX + (LX - TX) * b, tY(i) + (LY - tY(i)) * b, 1);
      });
      // only the latest rejected PR stays in the intent lane
      BACK.forEach(i => { if (i < lastBack) cards[i].style.opacity = "0"; });
    };
    const paint = jump => {
      slideEl.classList.toggle("is-built", step > 0);
      scan.style.opacity = "0";
      press.style.transform = "";
      if (step === 0) {
        tiles.forEach(t => paintTile(t, MAP[t.r][t.c]));
        cards.forEach(c => { c.classList.remove("is-ok", "is-back"); at(c, SX, SY, 0); });
        at(hop, 24, 40, 0);
        placed = -1;
        place(reduced() || jump === "still" ? HAND : 0);
        mode.textContent = "By hand · one tile at a time";
        art.setAttribute("aria-label", "Illustrative. Loose code tiles lie around a mosaic frame; a person places them into it one at a time, slightly crooked.");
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
        art.setAttribute("aria-label", "Illustrative. The same tiles are pulled into the plate of a press labelled your process. Each intent dropped in rebuilds the plate row by row into a new mosaic and prints a pull request carrying it. You tune the process and review each PR: checked PRs pile into a tall tower beside the press; a rejected one goes back up to the intent lane.");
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
      "Stop placing code by hand. A person places code tiles into the mosaic one at a time; the rest lie loose.",
      "Build the process that turns intent into reviewed PRs. The same tiles snap into the plate of a press labelled your process. Each intent rebuilds the plate row by row and prints a pull request; you review it. Checked PRs pile into a tall tower; a rejected one goes back to the intent lane.",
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
        "What: The thesis: stop hand-placing code and build the process that turns intent into reviewed pull requests, which is how features become trusted.\nWhy: Illustrative, not measured: the same tiles you placed one at a time become the plate of a press; each intent prints a new PR, you tune the press and review its output.\nWhen: After trust-your-process, read the first line while the tiles go in by hand, press → to pull them into the press, and let the tower of reviewed PRs grow before advancing.",
      el: root,
      ...st,
      tick(t) {
        if (reduced() || slideEl.classList.contains(`${P}-still`)) return;
        const dt = t - t0;
        if (step === 0) { place(Math.max(0, Math.min(HAND, Math.floor((dt - 500) / 1100) + 1))); return; }
        run1(dt - MORPH);
      },
    };
  },
});
