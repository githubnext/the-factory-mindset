// Title: one factory, one gate, one reviewer. A ragged intent card goes in on the left and stops in front of a person at
// the pull-request gate; checks pass, the person raises an approval, the card goes crisp and leaves on the right, merged.
window.CracktroDeck.slide({
  id: "title",
  scope: true,
  css: `
    .slide.s-title .s-title-h.s-title-sm { top: 88px; font-size: 127px; line-height: 1.08; white-space: nowrap; }
    .slide.s-title .s-title-h.s-title-sm .line { display: inline; }
    .s-title-kicker.s-title-event { left: auto; right: 96px; display: flex; align-items: center; gap: 12px; }
    .s-title-event svg { fill: var(--u-green); shape-rendering: crispEdges; }
    .s-title-act { position: absolute; left: 88px; top: 236px; margin: 0; font: 400 70px/1.1 var(--display);
      font-variation-settings: "wght" 700, "wdth" 100; letter-spacing: -.02em; color: var(--u-ink); white-space: nowrap; }
    .s-title-act b { font-weight: inherit; color: var(--u-green-ink); }
    .s-title-kicker { --s-title-in: var(--title-kicker, var(--s-title-cue-start, 1)); }
    .s-title-act { --s-title-in: var(--title-action, var(--s-title-cue-start, 1)); }
    .s-title-cue { --s-title-in: var(--title-cue, var(--s-title-cue-start, 1)); }
    .s-title-kicker, .s-title-act, .s-title-cue {
      opacity: var(--s-title-in); transform: translateY(calc(18px * (1 - var(--s-title-in))));
    }
    .s-title-plant { fill: var(--u-ink); fill-rule: evenodd; }
    .s-title-inside { fill: color-mix(in srgb, var(--u-blue) 24%, var(--u-canvas)); }
    .s-title-smoke { fill: var(--u-green); shape-rendering: crispEdges; }
    .s-title-belt { fill: var(--u-ink); stroke: var(--u-canvas); stroke-width: 6; }
    .s-title-tread { stroke: var(--u-canvas); stroke-width: 5; stroke-dasharray: 26 30; fill: none; }
    .s-title-load path { stroke-width: 8; stroke-linejoin: round; }
    .s-title-load text { font: 400 72px/1 var(--display); font-variation-settings: "wght" 600, "wdth" 100;
      letter-spacing: -.02em; fill: var(--u-ink); }
    .s-title-intent path { fill: var(--u-canvas); stroke: var(--u-blue); }
    .s-title-change path { fill: var(--u-canvas); stroke: var(--u-blue); }
    .s-title-change.is-merged path { fill: var(--u-green-1); stroke: var(--u-green-ink); }
    .s-title-gate { fill: var(--u-purple); }
    .s-title-gate-face { fill: var(--u-canvas); }
    .s-title-gate-head { font: 400 44px/1 var(--display); font-variation-settings: "wght" 600, "wdth" 100;
      letter-spacing: -.01em; fill: var(--u-canvas); }
    .s-title-gate-t { font: 400 40px/1 var(--display); font-variation-settings: "wght" 600, "wdth" 100; letter-spacing: -.01em; fill: var(--u-ink); }
    .s-title-lamp { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 4; }
    .s-title-lamp.on { fill: var(--u-green-1); stroke: var(--u-green-ink); }
    .s-title-tick { fill: none; stroke: var(--u-green-ink); stroke-width: 8; stroke-linecap: round; stroke-linejoin: round;
      visibility: hidden; }
    .s-title-tick.on { visibility: visible; }
    .s-title-who { fill: var(--u-ink); }
    .s-title-arm { fill: none; stroke: var(--u-ink); stroke-width: 34; stroke-linecap: round; }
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
    const BELT_Y = 890, BELT_H = 30;
    const PLANT = { x: 330, r: 1530, roof: 466 };
    const DOOR = { r: 690, y: 620 };
    const GATE = { x: 750, w: 750, y: 466, mouth: 536 };
    const CARD = { w: 316, h: 150 };
    const V = 460; // belt speed, px per second
    const END = 5.2;
    const HOLD_IN = 212; // the next intent card stops halfway through the door
    const HOLD_OUT = 1562; // the merged change stops clear of the plant

    const saw = [[610, 372], [890, 372], [1170, 372]];
    const plant = s("path", { class: "s-title-plant", d:
      `M${PLANT.x} ${BELT_Y}H${DOOR.r}V${DOOR.y}H${PLANT.x}V${PLANT.roof}` +
      saw.map(([x, y]) => `L${x} ${y}V${PLANT.roof}`).join("") +
      `H1410V350H1500V${PLANT.roof}H${PLANT.r}V${BELT_Y}H${PLANT.x}Z` +
      `M${GATE.x + 24} ${GATE.mouth}V${BELT_Y}H${GATE.x + GATE.w - 24}V${GATE.mouth}Z` });
    const inside = s("rect", { class: "s-title-inside", x: PLANT.x, y: DOOR.y, width: DOOR.r - PLANT.x, height: BELT_Y - DOOR.y });

    // A little smoke from the stack: Universe pixel clusters.
    const PX = 14;
    const puff = (x, y, rows) => rows.flatMap((row, j) => [...row].map((c, i) => c === "#" &&
      s("rect", { x: x + i * PX, y: y + j * PX, width: PX, height: PX })));
    const smoke = s("g", { class: "s-title-smoke" }, puff(1520, 326, ["##", "##"]), puff(1570, 338, [".##.", "####", ".##."]));

    // One card shape: rough 1 is a hand-torn, tilted request; rough 0 is a crisp card with square edges.
    const EDGE = (() => {
      const pts = [], { w, h: hh } = CARD, nx = 13, ny = 7;
      for (let i = 0; i < nx; i++) pts.push([w * i / nx, 0]);
      for (let i = 0; i < ny; i++) pts.push([w, hh * i / ny]);
      for (let i = nx; i > 0; i--) pts.push([w * i / nx, hh]);
      for (let i = ny; i > 0; i--) pts.push([0, hh * i / ny]);
      return pts.map(([x, y], i) => [x, y, 13 * Math.sin(i * 12.9898), 11 * Math.sin(i * 78.233 + 1)]);
    })();
    const load = (cls, label) => {
      const shape = s("path", {}), text = s("text", { x: CARD.w / 2, y: 100, "text-anchor": "middle" }, label);
      const g = s("g", { class: `s-title-load ${cls}` }, shape, text);
      const rough = k => {
        shape.setAttribute("d", "M" + EDGE.map(([x, y, dx, dy]) => `${(x + dx * k).toFixed(1)} ${(y + dy * k).toFixed(1)}`).join("L") + "Z");
        g.tilt = -4 * k; g.lift = 14 * k;
      };
      rough(1);
      return { g, text, rough };
    };
    const intents = [0, 1].map(() => load("s-title-intent", "Intent"));
    const change = load("s-title-change", "Intent");
    const place = ({ g }, x) => g.setAttribute("transform",
      `translate(${x.toFixed(1)} ${(BELT_Y - CARD.h - 6 - g.lift).toFixed(1)}) rotate(${g.tilt.toFixed(2)} ${CARD.w / 2} ${CARD.h / 2})`);

    const tread = s("line", { class: "s-title-tread", x1: 200, y1: BELT_Y + BELT_H / 2, x2: 1920, y2: BELT_Y + BELT_H / 2 });
    const belt = s("g", {},
      s("rect", { class: "s-title-belt", x: 184, y: BELT_Y, width: 1780, height: BELT_H, rx: BELT_H / 2 }), tread);

    const CX = GATE.x + GATE.w / 2, SIGN_Y = 626, SIGN_DX = 200;
    const tickAt = (cx, cy, k) => s("path", { class: "s-title-tick", d: `M${cx - 17 * k} ${cy + k}l${12 * k} ${12 * k}l${22 * k} ${-24 * k}` });
    const name = (x, text, y = 724) => s("text", { class: "s-title-gate-t", x, y, "text-anchor": "middle" }, text);
    const lamp = s("circle", { class: "s-title-lamp", cx: CX - 222, cy: SIGN_Y, r: 40 });
    const lampTick = tickAt(CX - 222, SIGN_Y, 1);

    // The reviewer stands behind the belt. The approval is in their hand: the arm lifts it from their side to the gate.
    const SHOULDER = [CX + 78, 744], HAND = [CX + SIGN_DX - 26, SIGN_Y + 38];
    const seal = s("circle", { class: "s-title-lamp", cx: CX + SIGN_DX, cy: SIGN_Y, r: 56 });
    const sealTick = tickAt(CX + SIGN_DX, SIGN_Y, 1.45);
    const arm = s("g", {}, s("path", { class: "s-title-arm", d: `M${SHOULDER}L${HAND}` }), seal, sealTick);
    const reviewer = s("g", {},
      s("circle", { class: "s-title-who", cx: CX, cy: 630, r: 54 }),
      s("path", { class: "s-title-who", d: `M${CX - 104} ${BELT_Y}V796a96 96 0 0 1 96 -96h16a96 96 0 0 1 96 96V${BELT_Y}Z` }),
      arm);
    const reviewWord = name(CX + SIGN_DX + 40, "Review", 752);

    const gateFill = s("rect", { class: "s-title-gate-face", x: GATE.x + 24, y: GATE.mouth, width: GATE.w - 48, height: BELT_Y - GATE.mouth });
    const inGate = s("g", {}, gateFill, lamp, lampTick, name(CX - 222, "Checks", 716), reviewWord, reviewer);
    const gate = s("g", {},
      s("path", { class: "s-title-gate",
        d: `M${GATE.x} ${GATE.y}h${GATE.w}V${BELT_Y}h-24V${GATE.mouth}H${GATE.x + 24}V${BELT_Y}h-24Z` }),
      s("text", { class: "s-title-gate-head", x: CX, y: GATE.y + 51, "text-anchor": "middle" }, "Pull request"));

    // The card waits in front of the reviewer; checks light, then the raised approval makes it crisp and it leaves merged.
    const WAIT_X = CX - CARD.w / 2;
    const ARRIVE = 1.9, CHECKED = 2.1, RAISE = 2.5, APPROVED = 2.8, LEAVE = 3.4;
    const part = (t, at, dur) => expo(Math.max(0, Math.min(1, (t - at) / dur)));
    const drawHero = t => {
      const tb = Math.min(t, END);
      tread.setAttribute("stroke-dashoffset", -V * tb);
      place(intents[0], -CARD.w + V * tb);
      place(intents[1], Math.min(HOLD_IN, -CARD.w - V * 2.9 + V * tb));
      const x = tb < LEAVE ? WAIT_X - V * Math.max(0, ARRIVE - tb) : Math.min(HOLD_OUT, WAIT_X + V * (tb - LEAVE));
      change.rough(1 - part(tb, APPROVED, .5));
      place(change, x);
      change.g.style.visibility = x > DOOR.r ? "visible" : "hidden";
      intents[0].g.style.visibility = -CARD.w + V * tb < DOOR.r ? "visible" : "hidden";
      const checked = tb >= CHECKED, approved = tb >= APPROVED, merged = tb >= LEAVE;
      change.g.classList.toggle("is-merged", merged);
      change.text.textContent = merged ? "Merged" : "Intent";
      arm.setAttribute("transform", `rotate(${(96 * (1 - part(tb, RAISE, .5))).toFixed(1)} ${SHOULDER.join(" ")})`);
      [lamp, lampTick].forEach(el => el.classList.toggle("on", checked));
      [seal, sealTick].forEach(el => el.classList.toggle("on", approved));
      reviewWord.style.visibility = approved ? "visible" : "hidden";
    };

    const rule = (x1, y1, x2, y2) => s("line", { class: "s-title-rule", x1, y1, x2, y2 });
    const art = s("svg", { class: "s-title-art", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      rule(0, 72, 1920, 72), rule(960, 0, 960, 72), rule(0, 1000, 1920, 1000), rule(960, 1000, 960, 1080),
      smoke, inside, intents.map(l => l.g), inGate, change.g, plant, gate, belt);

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
      notes: "What: The factory mindset turns intent into reviewed changes.\nWhy: An agentic workflow proposes a change; checks and human review remain at the pull-request gate. The picture is conceptual, not measured output.\nWhen: Let one ragged intent card stop in front of the reviewer, go crisp when they raise the approval, and leave merged; when the next card stops in the doorway, press → to start.",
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
