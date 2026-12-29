// Title: one oversized factory. An intent card goes in on the left, a pull-request gate checks it, one merged change leaves.
window.CracktroDeck.slide({
  id: "title",
  scope: true,
  css: `
    .slide.s-title .s-title-h.s-title-sm { top: 96px; font-size: 68px; line-height: 1.08; }
    .slide.s-title .s-title-h.s-title-sm .line { display: inline; }
    .s-title-kicker.s-title-event { left: auto; right: 96px; display: flex; align-items: center; gap: 12px; }
    .s-title-event svg { fill: var(--u-green); shape-rendering: crispEdges; }
    .s-title-act { position: absolute; left: 88px; top: 204px; margin: 0; font: 400 57px/1.1 var(--display);
      font-variation-settings: "wght" 500, "wdth" 100; letter-spacing: -.01em; color: var(--u-ink); white-space: nowrap; }
    .s-title-act b { font-weight: inherit; font-variation-settings: "wght" 700, "wdth" 100; color: var(--u-green-ink); }
    .s-title-kicker { --s-title-in: var(--title-kicker, var(--s-title-cue-start, 1)); }
    .s-title-act { --s-title-in: var(--title-action, var(--s-title-cue-start, 1)); }
    .s-title-cue { --s-title-in: var(--title-cue, var(--s-title-cue-start, 1)); }
    .s-title-kicker, .s-title-act, .s-title-cue {
      opacity: var(--s-title-in); transform: translateY(calc(18px * (1 - var(--s-title-in))));
    }
    .s-title-plant { fill: var(--u-ink); fill-rule: evenodd; }
    .s-title-inside { fill: color-mix(in srgb, var(--u-blue) 24%, var(--u-canvas)); }
    .s-title-slat { fill: var(--u-canvas); }
    .s-title-smoke { fill: var(--u-green); shape-rendering: crispEdges; }
    .s-title-belt { fill: var(--u-ink); stroke: var(--u-canvas); stroke-width: 6; }
    .s-title-tread { stroke: var(--u-canvas); stroke-width: 5; stroke-dasharray: 26 30; fill: none; }
    .s-title-load rect { stroke-width: 7; }
    .s-title-load text { font: 400 68px/1 var(--display); font-variation-settings: "wght" 600, "wdth" 100;
      letter-spacing: -.02em; fill: var(--u-ink); }
    .s-title-intent rect { fill: var(--u-canvas); stroke: var(--u-blue); }
    .s-title-change rect { fill: var(--u-canvas); stroke: var(--u-ink); }
    .s-title-change.is-merged rect { fill: var(--u-green-1); stroke: var(--u-green-ink); }
    .s-title-change .s-title-icon { fill: var(--u-ink); }
    .s-title-change text { opacity: 0; }
    .s-title-change.is-merged text { opacity: 1; }
    .s-title-gate { fill: var(--u-purple); }
    .s-title-gate-face { fill: var(--u-canvas); }
    .s-title-gate-head { font: 400 58px/1 var(--display); font-variation-settings: "wght" 700, "wdth" 100;
      letter-spacing: -.01em; fill: var(--u-canvas); }
    .s-title-gate-t { font: 400 28px/1 var(--mono); letter-spacing: .02em; text-transform: uppercase; fill: var(--u-ink); }
    .s-title-gate-arrow { fill: var(--u-green); }
    .s-title-lamp { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 4; }
    .s-title-lamp.on { fill: var(--u-green-1); stroke: var(--u-green-ink); }
    .s-title-tick { fill: none; stroke: var(--u-green-ink); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round;
      visibility: hidden; }
    .s-title-tick.on { visibility: visible; }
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

    // ---------- hero: one factory silhouette, one belt, one change ----------
    // The plant is a single path with two holes (door, gate mouth); loads are drawn behind it, so its walls hide them.
    const BELT_Y = 806, BELT_H = 28, GROUND = 1000;
    const PLANT = { x: 356, r: 1540 };
    const DOOR = { r: 720, y: 540 };
    const GATE = { x: 880, w: 520, y: 428, mouth: 616 };
    const CARD = { w: 296, h: 172 };
    const V = 460; // belt speed, px per second
    const END = 5.2;
    const HOLD_IN = 250; // the next intent card stops halfway through the door
    const HOLD_OUT = 1580; // the merged change stops clear of the plant

    const saw = [[640, 316], [924, 316], [1208, 316]];
    const plant = s("path", { class: "s-title-plant", d:
      `M${PLANT.x} ${GROUND}V${BELT_Y}H${DOOR.r}V${DOOR.y}H${PLANT.x}V430` +
      saw.map(([x, y]) => `L${x} ${y}V430`).join("") +
      `H1290V300H1362V430H1420V140H1516V430H${PLANT.r}V${GROUND}Z` +
      `M${GATE.x + 20} ${GATE.mouth}V${BELT_Y}H${GATE.x + GATE.w - 20}V${GATE.mouth}Z` });

    // Interior light, the half-raised shutter and one row of lit panes.
    const inside = s("rect", { class: "s-title-inside", x: PLANT.x, y: DOOR.y, width: DOOR.r - PLANT.x, height: BELT_Y - DOOR.y });
    const shutter = s("g", {}, [0, 1, 2].map(i =>
      s("rect", { class: "s-title-slat", x: PLANT.x + 14, y: DOOR.y - 82 + i * 25, width: DOOR.r - PLANT.x - 28, height: 14 })));

    // Smoke from the tall stack: Universe pixel clusters that grow as they drift.
    const PX = 20;
    const puff = (x, y, rows) => rows.flatMap((row, j) => [...row].map((c, i) => c === "#" &&
      s("rect", { x: x + i * PX, y: y + j * PX, width: PX, height: PX })));
    const smoke = s("g", { class: "s-title-smoke" },
      puff(1540, 130, ["#"]), puff(1580, 100, ["##", "##"]),
      puff(1644, 100, [".##.", "####", "####", ".##."]), puff(1746, 92, [".###.", "#####", "#####", ".###."]));

    const load = (cls, label, icon) => s("g", { class: `s-title-load ${cls}` },
      s("rect", { x: 0, y: 0, width: CARD.w, height: CARD.h, rx: 22 }),
      icon, s("text", { x: icon ? 178 : CARD.w / 2, y: 108, "text-anchor": "middle" }, label));
    const intents = [0, 1].map(() => load("s-title-intent", "Intent"));
    const change = load("s-title-change", "Merged", null);
    const place = (el, x) => el.setAttribute("transform", `translate(${x.toFixed(1)} ${BELT_Y - CARD.h - 4})`);

    const tread = s("line", { class: "s-title-tread", x1: 0, y1: BELT_Y + BELT_H / 2, x2: 1920, y2: BELT_Y + BELT_H / 2 });
    const belt = s("g", {},
      s("rect", { class: "s-title-belt", x: -20, y: BELT_Y, width: 1960, height: BELT_H }), tread);

    const lampEls = ["Checks", "Review", "Merge"].map((name, i) => {
      const cx = GATE.x + GATE.w * (i + 0.5) / 3 + (i - 1) * -8, cy = GATE.y + 124;
      const lamp = s("circle", { class: "s-title-lamp", cx, cy, r: 22 });
      const tick = s("path", { class: "s-title-tick", d: `M${cx - 10} ${cy}l7 7l13 -14` });
      return { lamp, tick, g: s("g", {}, lamp, tick,
        s("text", { class: "s-title-gate-t", x: cx, y: GATE.y + 180, "text-anchor": "middle" }, name)) };
    });
    const gate = s("g", {},
      s("path", { class: "s-title-gate", "fill-rule": "evenodd",
        d: `M${GATE.x} ${GATE.y}h${GATE.w}V${BELT_Y}h-20V${GATE.mouth}H${GATE.x + 20}V${BELT_Y}h-20Z` }),
      s("rect", { class: "s-title-gate-face", x: GATE.x + 20, y: GATE.y + 88, width: GATE.w - 40, height: GATE.mouth - GATE.y - 86 }),
      s("text", { class: "s-title-gate-head", x: GATE.x + GATE.w / 2, y: GATE.y + 64, "text-anchor": "middle" }, "Pull request"),
      lampEls.map(l => l.g));
    const arrow = s("path", { class: "s-title-gate-arrow", transform: `translate(${GATE.x + GATE.w / 2 - 70} ${GATE.mouth + 36}) scale(2.5)`,
      d: "M24 0h8v8h8v8h8v8h8v8h-8v8h-8v8h-8v8h-8V36H0V20h24z" });

    // The change waits at the gate while its three lamps light, then turns green and leaves.
    const WAIT_X = GATE.x + (GATE.w - CARD.w) / 2;
    const ARRIVE = 1.9, LIT = [2.2, 2.6, 3.0], LEAVE = 3.2;
    const drawHero = t => {
      const tb = Math.min(t, END);
      tread.setAttribute("stroke-dashoffset", -V * tb);
      place(intents[0], -CARD.w + V * tb);
      place(intents[1], Math.min(HOLD_IN, -CARD.w - V * 2.9 + V * tb));
      const x = tb < LEAVE ? WAIT_X - V * Math.max(0, ARRIVE - tb) : Math.min(HOLD_OUT, WAIT_X + V * (tb - LEAVE));
      place(change, x);
      change.style.visibility = x > DOOR.r ? "visible" : "hidden";
      intents[0].style.visibility = -CARD.w + V * tb < DOOR.r ? "visible" : "hidden";
      change.classList.toggle("is-merged", tb >= LIT[2]);
      arrow.style.visibility = x > GATE.x + GATE.w - 20 ? "visible" : "hidden";
      lampEls.forEach((l, i) => [l.lamp, l.tick].forEach(el => el.classList.toggle("on", tb >= LIT[i])));
    };

    const rule = (x1, y1, x2, y2) => s("line", { class: "s-title-rule", x1, y1, x2, y2 });
    const art = s("svg", { class: "s-title-art", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      rule(0, 72, 1920, 72), rule(960, 0, 960, 72), rule(0, 1000, 1920, 1000), rule(960, 1000, 960, 1080),
      smoke, arrow, inside, intents, change, plant, shutter, gate, belt);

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
      notes: "What: The factory mindset turns intent into reviewed changes.\nWhy: An agentic workflow proposes a change; checks and human review remain at the pull-request gate. The picture is conceptual, not measured output.\nWhen: Let one intent card go in and one merged change come out; when the next card stops in the doorway, press → to start.",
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
