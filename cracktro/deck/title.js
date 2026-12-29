// Title: a conceptual factory turns intent into proposed changes and reviewed pull requests.
window.CracktroDeck.slide({
  id: "title",
  scope: true,
  css: `
    .slide.s-title .s-title-h.s-title-sm { top: 96px; font-size: 68px; line-height: 1.08; }
    .slide.s-title .s-title-h.s-title-sm .line { display: inline; }
    .s-title-kicker.s-title-event { left: auto; right: 96px; display: flex; align-items: center; gap: 12px; }
    .s-title-event svg { fill: var(--u-green); shape-rendering: crispEdges; }
    .s-title-act { position: absolute; left: 88px; top: 206px; margin: 0; font: 400 64px/1.1 var(--display);
      font-variation-settings: "wght" 500, "wdth" 100; letter-spacing: -.01em; color: var(--u-ink); white-space: nowrap; }
    .s-title-act b { font-weight: inherit; font-variation-settings: "wght" 700, "wdth" 100; color: var(--u-green-ink); }
    .s-title-kicker { --s-title-in: var(--title-kicker, var(--s-title-cue-start, 1)); }
    .s-title-act { --s-title-in: var(--title-action, var(--s-title-cue-start, 1)); }
    .s-title-cue { --s-title-in: var(--title-cue, var(--s-title-cue-start, 1)); }
    .s-title-kicker, .s-title-act, .s-title-cue {
      opacity: var(--s-title-in); transform: translateY(calc(18px * (1 - var(--s-title-in))));
    }
    .s-title-lbl { font: 400 20px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; fill: var(--u-ink-2); }
    .s-title-belt { fill: var(--u-ink); }
    .s-title-tread { stroke: var(--u-canvas); stroke-width: 4; stroke-dasharray: 16 20; fill: none; }
    .s-title-roller { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
    .s-title-card rect { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 3; }
    .s-title-card circle { fill: none; stroke: var(--u-green); stroke-width: 3; }
    .s-title-card circle.s-title-pip { fill: var(--u-green); stroke: none; }
    .s-title-card text { font: 500 23px/1 var(--sans); fill: var(--u-ink); }
    .s-title-card text.s-title-kind { font: 400 17px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-title-gate { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 3; }
    .s-title-gate-rule { stroke: var(--u-rule); stroke-width: 2; }
    .s-title-gate-t { font: 400 17px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-2); }
    .s-title-gate-head { fill: var(--u-purple-ink); }
    .s-title-gate-arrow { fill: var(--u-green); }
    .s-title-lamp { fill: none; stroke: var(--u-ink-3); stroke-width: 2.5; }
    .s-title-lamp.on { fill: var(--u-green-1); stroke: var(--u-green-ink); }
    .s-title-tick { fill: none; stroke: var(--u-green-ink); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
      visibility: hidden; }
    .s-title-tick.on { visibility: visible; }
    .s-title-critter > * { stroke: var(--u-canvas); stroke-width: 3; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
    .s-title-tag rect { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 3; }
    .s-title-tag line { stroke: var(--u-purple); stroke-width: 3; }
    .s-title-tag circle { fill: var(--u-canvas); stroke: var(--u-purple); stroke-width: 3; }
    .s-title-tag text { font: 500 22px/1 var(--sans); fill: var(--u-ink); }
    .s-title-tag text.s-title-tag-k { font: 400 17px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; fill: var(--u-purple-ink); }
    .s-title-merge { fill: none; stroke: var(--u-purple); stroke-width: 3; stroke-linecap: round; }
    .s-title-machine { fill: var(--u-canvas); stroke: var(--u-blue); stroke-width: 4; }
    .s-title-machine-pipe { fill: none; stroke: var(--u-blue); stroke-width: 8; stroke-linejoin: round; }
    .s-title-machine-head { font: 500 21px/1 var(--mono); letter-spacing: .06em; fill: var(--u-blue); }
    .s-title-machine-text { font: 500 24px/1 var(--sans); fill: var(--u-ink); }
    .s-title-output { fill: var(--u-canvas); stroke: var(--u-green-ink); stroke-width: 3; }
    .s-title-output-text { font: 500 24px/1 var(--sans); fill: var(--u-ink); }
    .s-title-output-label { font: 400 17px/1 var(--mono); letter-spacing: .1em; fill: var(--u-green-ink); }
  `,
  build: ({ h, s, resetIndex, letters }) => {
    // ---------- GSAP easings and a minimal tween track ----------
    const expo = p => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
    // `init` until the first tween; each tween eases from the previous value to `to`, in time order (GSAP `to`).
    const track = (t, init, tweens) => {
      let v = init;
      for (const [start, dur, to] of tweens) {
        if (t < start) break;
        v = t >= start + dur ? to : v + (to - v) * expo((t - start) / dur);
      }
      return v;
    };

    // ---------- hero: a factory line inside the Universe hero band ----------
    // The band is drawn in local units (LW x LH) and scaled by K so the factory line dominates the stage.
    const BAND = { x: 64, y: 386, w: 1792, h: 614 };
    const K = BAND.h / 472, LW = BAND.w / K, LH = 472;
    const BELT_Y = 392, BELT_END = 1310;
    const GATE = { x: 536, w: 332, y: 146 };
    const EXIT_X = GATE.x + GATE.w;
    const CARD = { w: 240, h: 104 };
    const V = 420; // belt speed, px per second
    const GAP = 0.64; // seconds between cards
    const T0 = 0.4; // when the first card's nose reaches the gate
    const tg = j => T0 + GAP * j; // card j's nose reaches the gate mouth
    const PENDING = 6; // card waiting on merge in the held frame
    const END = tg(PENDING + 1) - 0.06;

    const SHAPE = {
      ducky: "M453.32 453.297H841.977C841.026 433.828 837.558 418.62 824.435 403.865C809.635 387.207 790.619 373.109 781.825 351.963C754.695 286.642 826.293 244.713 867.566 210.307C890.594 191.11 884.587 163.096 884.587 163.096C884.587 163.096 911.083 136.057 905.96 117.291C900.838 98.5242 883.771 108.769 883.771 108.769C883.771 108.769 833.433 151.424 792.908 151.424C792.908 151.424 732.778 0 606.49 0H453.32V453.297Z",
      mona: "M906.579 241.403C906.579 209.831 892.005 190.475 873.828 176.695C877.409 173.907 879.517 169.329 878.814 164.298C877.998 158.541 873.284 153.894 867.55 153.146C859.753 152.149 853.09 158.019 852.704 165.567C846.063 163.187 840.261 162.031 836.454 161.646C834.822 161.487 833.439 160.445 832.804 158.903C825.144 140.295 774.805 27.3792 680.565 27.3792C638.227 27.3792 619.845 30.9149 590.562 40.7968C589.407 41.1821 588.092 41.5674 587.027 41.0007L582.584 35.5158C565.518 14.4828 544.802 0 496.503 0H453.281V453.297C453.281 453.297 637.501 453.297 692.962 453.297C885.795 393.553 906.579 282.359 906.579 241.403Z",
    };
    const D = "ducky", M = "mona";

    // Merged features: the site's tessellation, three columns of three critters stacked on the belt after the gate.
    // [characters top to bottom, colour]; drawn right to left, as on the site, so heads overlap right-hand neighbours.
    const COLS = [[[M, D, M], "var(--u-pink)"], [[D, M, D], "var(--u-green-1)"], [[M, D, M], "var(--u-purple)"]];
    const CH = 100, CW = 180, SX = 88, PX = EXIT_X + 16;
    const SLOT = [[0, -1.98], [0.18, -0.99], [0.36, 0]];
    const slotXY = (c, k) => [PX + c * SX + SLOT[k][0] * CW, BELT_Y - CH + SLOT[k][1] * CH];
    const colGroups = COLS.map(([chars, color], c) => s("g", {}, chars.map((ch, k) => {
      const [x, y] = slotXY(c, k);
      return s("svg", { x, y, width: CW, height: CH, viewBox: "0 0 907 454", preserveAspectRatio: "none", overflow: "visible",
        fill: color, class: "s-title-critter" },
        s("rect", { width: 454, height: 453.297 }), s("path", { d: SHAPE[ch] }));
    })));

    // Intent cards: plain requests on the belt; the labels are examples, not counts.
    const INTENTS = [["Issue", "Triage new issues"], ["Prompt", "Fix the flaky test"], ["Schedule", "Update the docs"],
      ["Issue", "Explain CI failure"], ["Schedule", "Bump dependencies"], ["Prompt", "Add missing tests"],
      ["Schedule", "Close stale issues"], ["Issue", "Tidy the changelog"], ["Prompt", "Speed up the build"]];
    const cardEls = INTENTS.map(([kind, text]) => s("g", { class: "s-title-card" },
      s("rect", { width: CARD.w, height: CARD.h, rx: 12 }),
      s("circle", { cx: 32, cy: 34, r: 11 }), s("circle", { class: "s-title-pip", cx: 32, cy: 34, r: 4 }),
      s("text", { class: "s-title-kind", x: 56, y: 40 }, kind),
      s("text", { x: 18, y: 80 }, text)));
    const placeCards = t => cardEls.forEach((el, j) => {
      const x = GATE.x - CARD.w + V * (t - tg(j));
      el.style.visibility = x > -CARD.w && x < GATE.x ? "visible" : "hidden";
      el.setAttribute("transform", `translate(${x} ${BELT_Y - CARD.h - 4})`);
    });

    // Belt, rollers and the tread that shows it moving.
    const tread = s("line", { class: "s-title-tread", x1: 0, y1: BELT_Y + 12, x2: BELT_END, y2: BELT_Y + 12 });
    const belt = s("g", {},
      s("rect", { class: "s-title-belt", x: -20, y: BELT_Y, width: BELT_END + 20, height: 24, rx: 12 }), tread,
      Array.from({ length: Math.floor(BELT_END / 80) }, (_, i) => s("circle", { class: "s-title-roller", cx: 40 + i * 80, cy: BELT_Y + 44, r: 13 })));

    // The review gate sits on the belt; checks, review and merge lamps light as each card passes through.
    const LAMPS = ["Checks", "Review", "Merge"];
    const CHW = GATE.w / LAMPS.length;
    const statusTop = GATE.y + 42, mouthY = BELT_Y - CARD.h - 22;
    const lampEls = LAMPS.map((name, i) => {
      const cx = GATE.x + CHW * (i + 0.5), cy = statusTop + 50;
      const lamp = s("circle", { class: "s-title-lamp", cx, cy, r: 12 });
      const tick = s("path", { class: "s-title-tick", d: `M${cx - 5} ${cy}l3.5 3.5l6.5-7` });
      return { lamp, tick, g: s("g", {}, lamp, tick,
        s("text", { class: "s-title-gate-t", x: cx, y: statusTop + 24, "text-anchor": "middle" }, name),
        i ? s("line", { class: "s-title-gate-rule", x1: GATE.x + CHW * i, y1: statusTop, x2: GATE.x + CHW * i, y2: mouthY }) : null) };
    });
    const gateRule = y => s("line", { class: "s-title-gate-rule", x1: GATE.x + 2, y1: y, x2: EXIT_X - 2, y2: y });
    const gate = s("g", {},
      s("rect", { class: "s-title-gate", x: GATE.x, y: GATE.y, width: GATE.w, height: BELT_Y - GATE.y, rx: 12 }),
      s("text", { class: "s-title-gate-t s-title-gate-head", x: GATE.x + GATE.w / 2, y: GATE.y + 27, "text-anchor": "middle" }, "Pull request"),
      gateRule(statusTop), lampEls.map(l => l.g), gateRule(mouthY),
      s("path", { class: "s-title-gate-arrow", transform: `translate(${GATE.x + GATE.w / 2 - 28} ${(mouthY + BELT_Y) / 2 - 28})`,
        d: "M24 0h8v8h8v8h8v8h8v8h-8v8h-8v8h-8v8h-8V36H0V20h24z" }));
    const LIT = [0.1, 0.24, 0.38];
    // At the hold, checks and review pass but the merge waits.
    const drawLamps = t => {
      let j = -1;
      for (let i = 0; i <= PENDING; i++) if (t >= tg(i) + LIT[0]) j = i;
      lampEls.forEach((l, i) => {
        const on = j >= 0 && t >= tg(j) + LIT[i] && (j < PENDING || i < LAMPS.length - 1);
        l.lamp.classList.toggle("on", on);
        l.tick.classList.toggle("on", on);
      });
    };

    // Intent label over the queue; the merge glyph marks the output tag.
    const mergeIcon = (x, y) => s("g", { class: "s-title-merge", transform: `translate(${x} ${y})` },
      s("circle", { cx: 5, cy: 4, r: 4 }), s("circle", { cx: 5, cy: 24, r: 4 }), s("circle", { cx: 21, cy: 14, r: 4 }),
      s("path", { d: "M5 8v12M5 8c0 6 6 6 12 6" }));
    const labels = s("text", { class: "s-title-lbl", x: 32, y: 48 }, "Intent in");
    // Label an example merged feature with the intent it came from.
    const [tagX, tagY] = slotXY(COLS.length - 1, 0);
    const tag = s("g", { class: "s-title-tag", transform: `translate(${tagX - 56} ${tagY - 58})` },
      s("line", { x1: 170, y1: 44, x2: 170, y2: 90 }),
      s("circle", { cx: 170, cy: 90, r: 6 }),
      s("rect", { width: 340, height: 44, rx: 22 }),
      mergeIcon(18, 8),
      s("text", { class: "s-title-tag-k", x: 50, y: 29 }, "Merged"),
      s("text", { x: 136, y: 30 }, INTENTS[PENDING - 1][1]));

    const machine = s("g", {},
      s("path", { class: "s-title-machine-pipe", d: `M90 244v${BELT_Y - 244}M356 244v${BELT_Y - 244}M120 80V60h205v20` }),
      s("rect", { class: "s-title-machine", x: 48, y: 80, width: 350, height: 164, rx: 12 }),
      s("text", { class: "s-title-machine-head", x: 70, y: 115 }, "AGENTIC WORKFLOW"),
      s("line", { class: "s-title-gate-rule", x1: 48, y1: 132, x2: 398, y2: 132 }),
      s("text", { class: "s-title-machine-text", x: 70, y: 173 }, "Turns intent into a"),
      s("text", { class: "s-title-machine-text", x: 70, y: 207 }, "proposed change"));
    const output = s("g", {},
      s("text", { class: "s-title-lbl", x: 928, y: 48 }, "Reviewed changes out"),
      ["Tests added", "Docs updated", "Build fixed"].map((text, i) => s("g", { transform: `translate(930 ${80 + i * 95})` },
        s("rect", { class: "s-title-output", width: 335, height: 78, rx: 10 }),
        s("text", { class: "s-title-output-label", x: 18, y: 27 }, "MERGED"),
        s("text", { class: "s-title-output-text", x: 18, y: 59 }, text))));

    const drawHero = t => {
      const tb = Math.min(t, END);
      tread.setAttribute("stroke-dashoffset", -V * tb);
      placeCards(tb);
      drawLamps(tb);
    };

    const rule = (x1, y1, x2, y2) => s("line", { class: "s-title-rule", x1, y1, x2, y2 });
    const art = s("svg", { class: "s-title-art", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, s("clipPath", { id: "s-title-clip" }, s("rect", { width: LW, height: LH }))),
      s("g", { transform: `translate(${BAND.x} ${BAND.y}) scale(${K})`, "clip-path": "url(#s-title-clip)" },
        s("rect", { class: "s-title-band", width: LW, height: LH }), machine, belt,
        s("g", {}, cardEls), output, gate, labels),
      rule(0, 72, 1920, 72), rule(0, BAND.y, 1920, BAND.y), rule(0, BAND.y + BAND.h, 1920, BAND.y + BAND.h),
      rule(BAND.x, 0, BAND.x, 1080), rule(BAND.x + BAND.w, 0, BAND.x + BAND.w, 1080),
      rule(960, 0, 960, 72), rule(960, BAND.y + BAND.h, 960, 1080));

    // ---------- wordmark: the UNIVERSE'26 logo entrance, letter by letter ----------
    resetIndex();
    const word2 = letters("mindset");
    const dot = h("span", { class: "s-title-g" }, ".");
    word2.append(h("span", { class: "ch s-title-dot" }, dot));
    const heading = h("p", { class: "s-title-h s-title-sm" }, letters("The factory"), " ", word2);
    // Each letter becomes a green bar plus a glyph, so the glyph can scale while the bar keeps its own transform.
    const parts = [...heading.querySelectorAll(".ch:not(.s-title-dot)")].map(el => {
      const bar = h("i", { class: "s-title-bar", "aria-hidden": "true" });
      const glyph = h("span", { class: "s-title-g" }, el.textContent);
      el.replaceChildren(bar, glyph);
      return [bar, glyph];
    });
    const vis = (el, on) => { el.style.visibility = on ? "visible" : "hidden"; };
    const drawWord = t => {
      parts.forEach(([bar, glyph], i) => {
        const at = 0.075 * i;
        vis(bar, t >= at && t < at + 0.2);
        bar.style.transform = `scaleY(${track(t, 0.1, [[at, 0.2, 1]])})`;
        vis(glyph, t >= at + 0.2);
        glyph.style.transform = `scale(${track(t, 0.5, [[at + 0.2, 0.7, 1]])})`;
      });
      const at = 0.075 * parts.length + 0.2;
      vis(dot, t >= at);
      dot.style.transform = `translateY(${track(t, 100, [[at, 1, 0]])}%)`;
    };

    const titleEl = h("section", { class: "slide s-title" },
      art,
      h("p", { class: "s-title-kicker" }, "GitHub Agentic Workflows"),
      h("p", { class: "s-title-kicker s-title-event" },
        s("svg", { width: 18, height: 18, viewBox: "0 0 18 18", "aria-hidden": "true", focusable: "false" },
          s("path", { d: "M12 0h6v6h-6zM0 6h6v6H0zM6 12h6v6H6z" })),
        "GitHub Universe ’26"),
      heading,
      h("h1", { class: "s-title-act" }, "Turn intent into reviewed changes. ", h("b", {}, "Build the factory.")),
      h("p", { class: "s-title-cue" }, "Press → to start"));

    const worker = window.location.protocol !== "file:";
    const bezier = [.2, .9, .2, 1];
    let scene;
    const draw = sec => {
      if (scene === sec) return;
      scene = sec;
      drawWord(sec);
      drawHero(sec);
    };
    draw(END);
    return {
      group: "intro",
      notes: "What: The factory mindset turns intent into reviewed changes.\nWhy: An agentic workflow proposes a change; checks and human review remain at the pull-request gate. The cards are examples, not measured output.\nWhen: Let the line run and hold on the pending merge, then press → to start.",
      el: titleEl,
      ...(worker ? {
        graph: { signals: {
          "title-kicker": { delay: 800, duration: 700, bezier },
          "title-action": { delay: 1500, duration: 800, bezier },
          "title-cue": { delay: 2400, duration: 800, bezier },
          "title-scene": { duration: Math.round(END * 1000) },
        } },
        enter() {
          const still = window.CracktroDeck.reducedMotion();
          titleEl.style.setProperty("--s-title-cue-start", still ? "1" : "0");
          draw(still ? END : 0);
        },
        tick(_, frame) { draw(frame.values["--title-scene"] * END); },
      } : {}),
    };
  },
});
