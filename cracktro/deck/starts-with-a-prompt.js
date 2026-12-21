// "Every factory starts as a prompt you stop retyping." One transformation, three states of the same object:
// step 0 the real chat prompt, retyped week after week (three copies); step 1 the copies collapse into one bubble that
// hardens into the cracktro skill's SKILL.md (corners square, bolts in, text becomes frontmatter); step 2 that card is
// bolted by a `skills:` coupling onto an illustrative weekly clock whose hand, driven by the deck clock, drops a pull
// request down a chute into a review tray. The workflow file is illustrative; ambient motion is capped by
// animationLoops and dropped under reduced motion and stills, the steps remain.
window.CracktroDeck.slide({
  id: "starts-with-a-prompt",
  scope: true,
  css: `
    .s-swp-h { font-size: 92px; }
    .s-swp-h > span { display: block; }
    .s-swp-svg { position: absolute; left: 0; top: 420px; width: 1920px; height: 600px; overflow: visible; }
    .s-swp-k { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-swp-t { font: 400 30px/1 var(--sans); fill: var(--u-ink-2); }
    .s-swp-say { font: 400 40px/1 var(--sans); fill: var(--u-ink); }
    .s-swp-code { font: 400 28px/1 var(--mono); fill: var(--u-ink-2); }
    .s-swp-code .is-key { fill: var(--u-accent-ink); }
    .s-swp-shell { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3px; rx: 36px; height: 220px;
      transition: rx .6s ease, stroke-width .6s ease, stroke .6s ease, height .6s ease; }
    .s-swp-tail { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3px; stroke-linejoin: round; transition: opacity .3s ease; }
    .s-swp-copy .s-swp-shell, .s-swp-copy .s-swp-tail { stroke: var(--u-ink-3); stroke-dasharray: 12 8; }
    .s-swp-copy .s-swp-say { fill: var(--u-ink-2); }
    .s-swp-copy { transition: transform .7s cubic-bezier(.5,0,.2,1), opacity .5s ease .25s; }
    .s-swp-soft, .s-swp-hardonly { transition: opacity .4s ease; }
    .s-swp-hardonly { opacity: 0; }
    .s-swp-bolt { fill: var(--u-accent); stroke: var(--u-ink); stroke-width: 3px; transform-box: fill-box; transform-origin: center;
      transform: scale(0); transition: transform .35s cubic-bezier(.3,1.6,.5,1); }
    .s-swp-tab { fill: var(--u-accent-ink); }
    .s-swp-tabt { font: 400 24px/1 var(--mono); fill: var(--u-canvas); }
    .s-swp-hard .s-swp-real .s-swp-shell { rx: 6px; stroke-width: 6px; stroke: var(--u-accent-ink); height: 300px; }
    .s-swp-hard .s-swp-tail, .s-swp-hard .s-swp-soft { opacity: 0; }
    .s-swp-hard .s-swp-hardonly { opacity: 1; }
    .s-swp-hard .s-swp-real .s-swp-bolt { transform: scale(1); }
    .s-swp-hard .s-swp-copy { opacity: 0; transform: translate(var(--dx), 0); }
    .s-swp-hard .s-swp-real .s-swp-bolt:nth-of-type(2) { transition-delay: .08s; }
    .s-swp-hard .s-swp-real .s-swp-bolt:nth-of-type(3) { transition-delay: .16s; }
    .s-swp-hard .s-swp-real .s-swp-bolt:nth-of-type(4) { transition-delay: .24s; }
    .s-swp-lane { transition: opacity .4s ease; }
    .s-swp-pill rect { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2px; }
    .s-swp-pill text { font: 400 20px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink); }
    .s-swp-mach { opacity: 0; transform: translateX(40px); transition: opacity .5s ease, transform .6s cubic-bezier(.2,.8,.2,1); }
    .s-swp-run .s-swp-mach { opacity: 1; transform: none; }
    .s-swp-ink { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4px; stroke-linejoin: round; }
    .s-swp-dk { fill: var(--u-ink); }
    .s-swp-face { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 6px; }
    .s-swp-tick { stroke: var(--u-ink); stroke-width: 4px; stroke-linecap: round; }
    .s-swp-day { font: 400 24px/1 var(--mono); fill: var(--u-ink-2); }
    .s-swp-day.is-mon { fill: var(--u-green-ink); }
    .s-swp-hand { stroke: var(--u-green); stroke-width: 10px; stroke-linecap: round; }
    .s-swp-rail { stroke: var(--u-ink); stroke-width: 6px; stroke-linecap: round; }
    .s-swp-load { opacity: 0; transition: opacity .45s ease .35s; }
    .s-swp-hard .s-swp-load { opacity: 1; }
    .s-swp-run .s-swp-load { opacity: 0; transition-delay: 0s; }
    .s-swp-load-wire { fill: none; stroke: var(--u-accent-ink); stroke-width: 3px; stroke-dasharray: 8 8; }
    .s-swp-wire { fill: none; stroke: var(--u-accent-ink); stroke-width: 4px; }
    .s-swp-pr rect { fill: var(--u-green-1); stroke: var(--u-green-ink); stroke-width: 3px; }
    .s-swp-pr g { fill: var(--u-green-ink); }
    .s-swp-pr text { font: 400 24px/1 var(--sans); fill: var(--u-ink); }
    .s-swp-ill rect { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2px; }
    .s-swp-ill text { font: 400 20px/1 var(--mono); letter-spacing: .08em; fill: var(--u-ink); }
    .s-swp-k, .s-swp-t, .s-swp-code, .s-swp-day, .s-swp-pill text, .s-swp-ill text { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; stroke-linejoin: round; }
    .still .s-swp-shell, .still .s-swp-tail, .still .s-swp-copy, .still .s-swp-soft, .still .s-swp-hardonly, .still .s-swp-bolt,
    .still .s-swp-lane, .still .s-swp-mach, .still .s-swp-load,
    .motion-off .s-swp-shell, .motion-off .s-swp-tail, .motion-off .s-swp-copy, .motion-off .s-swp-soft, .motion-off .s-swp-hardonly,
    .motion-off .s-swp-bolt, .motion-off .s-swp-lane, .motion-off .s-swp-mach, .motion-off .s-swp-load { transition: none !important; }
    @media (prefers-reduced-motion: reduce) {
      .s-swp-shell, .s-swp-tail, .s-swp-copy, .s-swp-soft, .s-swp-hardonly, .s-swp-bolt, .s-swp-lane, .s-swp-mach, .s-swp-load { transition: none !important; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame, uid, url }) => {
    const D = window.CracktroDeck, aw = D.aw;
    const clip = uid("av");
    const avatar = (x, y, r) => s("image", { href: aw.avatars.mona, x: x - r, y: y - r, width: 2 * r, height: 2 * r,
      "clip-path": url("av"), preserveAspectRatio: "xMidYMid slice" });
    const text = (cls, x, y, str, extra = {}) => s("text", { class: cls, x, y, ...extra }, str);

    // A chat bubble at (x, y), 460 wide; the "real" one also carries its hardened SKILL.md face.
    const W = 520, Y = 70;
    const bubble = (x, label, real) => {
      const kids = [
        text(real ? "s-swp-k s-swp-soft" : "s-swp-k", x, Y - 26, label),
        s("path", { class: "s-swp-tail", d: `M${x + 40} ${Y + 210} L${x + 30} ${Y + 262} L${x + 96} ${Y + 214}` }),
        s("rect", { class: "s-swp-shell", x, y: Y, width: W, height: 220, rx: 36 }),
        s("rect", { x: x + 34, y: Y + 205, width: 70, height: 14, fill: "var(--u-canvas)", class: "s-swp-soft" }),
        s("g", { class: "s-swp-soft" },
          avatar(x + 62, Y + 70, 32),
          text("s-swp-say", x + 112, Y + 82, "Add a slide on how"),
          text("s-swp-say", x + 112, Y + 134, "the factory is built"),
          real ? text("s-swp-k", x + 112, Y + 182, "the real prompt") : text("s-swp-k", x + 112, Y + 182, "typed again")),
      ];
      if (real) kids.push(
        s("g", { class: "s-swp-hardonly" },
          s("rect", { class: "s-swp-tab", x, y: Y - 2, width: W, height: 52 }),
          text("s-swp-tabt", x + 46, Y + 33, "SKILL.md"),
          text("s-swp-tabt", x + W - 46, Y + 33, "githubnext/cracktro", { "text-anchor": "end" }),
          s("text", { class: "s-swp-code", x: x + 30, y: Y + 102 }, "---"),
          s("text", { class: "s-swp-code", x: x + 30, y: Y + 140 }, s("tspan", { class: "is-key" }, "name:"), " cracktro"),
          s("text", { class: "s-swp-code", x: x + 30, y: Y + 178 }, s("tspan", { class: "is-key" }, "description:"), " build a deck"),
          s("text", { class: "s-swp-code", x: x + 30, y: Y + 216 }, "---"),
          text("s-swp-t", x + 46, Y + 266, "+ scripts · checks · guides")),
        ...[[x + 22, Y + 24], [x + W - 22, Y + 24], [x + 22, Y + 278], [x + W - 22, Y + 278]]
          .map(([cx, cy]) => s("circle", { class: "s-swp-bolt", cx, cy, r: 9 })));
      return s("g", { class: real ? "s-swp-real" : "s-swp-copy", style: `--dx: ${120 - x}px` }, ...kids);
    };
    const copies = [bubble(1280, "Week 3"), bubble(700, "Week 2")];
    const real = bubble(120, "Week 1", true);

    const pill = (x, y, label) => {
      const w = label.length * 14 + 36;
      return s("g", { class: "s-swp-pill" },
        s("rect", { x, y: y - 30, width: w, height: 42, rx: 21 }),
        text("", x + w / 2, y - 2, label, { "text-anchor": "middle" }));
    };
    const lane = (cls, label, say) => s("g", { class: `s-swp-lane ${cls}` }, pill(120, 470, label), text("s-swp-t", 140 + label.length * 14 + 36, 468, say));
    const laneA = lane("s-swp-l0", "One-off", "You retype it every time");
    const laneB = lane("s-swp-l1", "Reusable", "Anyone, any agent loads it");
    const laneC = lane("s-swp-l2", "Automated", "Nobody types it");

    // Machine: skills: coupling, a weekly clock, a safe-output chute and a review tray.
    const CX = 960, CY = 220, R = 150;
    const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
    const face = s("g", {},
      s("rect", { x: CX - 26, y: CY + R - 4, width: 52, height: 100, class: "s-swp-ink" }),
      s("rect", { x: CX - 120, y: CY + R + 90, width: 240, height: 24, rx: 8, class: "s-swp-ink" }),
      s("circle", { cx: CX, cy: CY, r: R, class: "s-swp-face" }),
      ...days.map((d, i) => {
        const a = (i / 7) * 2 * Math.PI - Math.PI / 2, c = Math.cos(a), sn = Math.sin(a);
        return s("g", {},
          s("line", { class: "s-swp-tick", x1: CX + c * (R - 8), y1: CY + sn * (R - 8), x2: CX + c * (R - 26), y2: CY + sn * (R - 26) }),
          // Day labels sit on the clock's opaque canvas-filled face, which the checker cannot treat as a plate.
          text(`s-swp-day${i ? "" : " is-mon"}`, CX + c * (R - 54), CY + sn * (R - 54) + 8, d,
            { "text-anchor": "middle", "data-cracktro-see-through-text": "ignore" }));
      }));
    const hand = s("line", { class: "s-swp-hand", x1: 0, y1: 0, x2: 0, y2: -(R - 70) });
    const handG = s("g", { transform: `translate(${CX} ${CY})` }, hand, s("circle", { r: 14, class: "s-swp-dk" }));
    const coupling = s("g", {},
      s("rect", { x: 640, y: CY - 18, width: 172, height: 36, class: "s-swp-ink" }),
      ...[670, 782].map(cx => s("circle", { class: "s-swp-bolt", style: "transform: scale(1)", cx, cy: CY, r: 9 })),
      text("s-swp-code", 726, CY - 36, "skills:", { "text-anchor": "middle", style: "fill: var(--u-accent-ink)" }));
    // Chute from the clock's right rim down into the tray; P0/P1 are a card's top-left at launch and landing.
    const P0 = [1125, 250], P1 = [1460, 410], ANG = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]) * 180 / Math.PI;
    const chute = s("g", {},
      s("line", { class: "s-swp-rail", x1: 1096, y1: 302, x2: 1452, y2: 470 }),
      text("s-swp-code", 1400, 190, "safe-outputs:", { "text-anchor": "middle" }),
      text("s-swp-code", 1400, 228, "create-pull-request", { "text-anchor": "middle" }));
    const tray = s("g", {},
      s("path", { class: "s-swp-ink", d: "M1450 420 L1450 470 Q1450 480 1460 480 L1790 480 Q1800 480 1800 470 L1800 420" }),
      avatar(1490, 534, 30),
      text("s-swp-t", 1536, 544, "you review"));
    const prCard = () => s("g", { class: "s-swp-pr", opacity: 0 },
      s("rect", { x: 0, y: 0, width: 320, height: 56, rx: 8 }),
      aw.icon("pr", 30, 28, 28, null),
      text("", 58, 37, "Refresh evidence slides"));
    const prs = Array.from({ length: 4 }, prCard);
    const fileTag = s("g", { class: "s-swp-ill" },
      text("s-swp-code", 820, -4, ".github/workflows/refresh-deck.md"),
      s("rect", { x: 1412, y: -32, width: 188, height: 40, rx: 20 }),
      text("", 1506, -5, "ILLUSTRATIVE", { "text-anchor": "middle" }));
    // Step 1 only: who can load the hardened skill.
    const loader = (y, who, label) => s("g", {},
      s("path", { class: "s-swp-load-wire", d: `M820 ${y} C740 ${y} 720 ${CY} 652 ${CY}` }),
      who, text("s-swp-t", 900, y + 10, label));
    const loaders = s("g", { class: "s-swp-load" },
      text("s-swp-k", 820, 48, "Loaded on demand by"),
      loader(110, avatar(856, 110, 30), "you, next week"),
      loader(220, s("g", {}, s("circle", { cx: 856, cy: 220, r: 30, class: "s-swp-ink" }), aw.icon("copilot", 856, 220, 36, "var(--u-ink)")), "any agent"),
      loader(330, s("g", {}, s("circle", { cx: 856, cy: 330, r: 30, class: "s-swp-ink" }), aw.icon("person", 856, 330, 32, "var(--u-ink)")), "a teammate"));
    const sched = text("s-swp-code", CX, CY + R + 150, "", { "text-anchor": "middle" });
    sched.append(s("tspan", { class: "is-key" }, "on:"), " schedule: weekly");
    const machine = s("g", { class: "s-swp-mach" }, fileTag, coupling, chute, face, handG, sched, tray, ...prs);

    const svg = s("svg", { class: "s-swp-svg", viewBox: "0 0 1920 600", "aria-hidden": "true" },
      s("defs", {}, s("clipPath", { id: clip, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: .5, cy: .5, r: .5 }))),
      ...copies, real, loaders, machine, laneA, laneB, laneC);

    const root = frame("u-process s-swp", eyebrow("How a factory is built"),
      h("h2", { class: "u-h s-swp-h" }, h("span", {}, "Every factory starts as a prompt"), h("span", { class: "u-em" }, "you stop retyping.")),
      svg);

    // Clock: one turn per illustrative week; each Monday drops a pull request down the chute into the tray.
    const loops = D.animationLoops();
    const WEEK = 3600, SLIDE = 1100, LEAD = 700, HOLD = loops === Infinity ? Infinity : Math.max(1, loops) * 3 * WEEK;
    const STILL = 2 * WEEK + SLIDE + 300;
    let step = 0, now = 0, t0 = 0, calm = false;
    const draw = () => {
      const on = step >= 2;
      const el = !on ? 0 : calm || D.reducedMotion() ? STILL : Math.min(Math.max(0, now - t0 - LEAD), HOLD);
      handG.setAttribute("transform", `translate(${CX} ${CY}) rotate(${((el % WEEK) / WEEK) * 360})`);
      const done = Math.floor(el / WEEK);
      prs.forEach((g, i) => {
        // newest card is i === 0; it was launched at week `done`, older ones earlier
        const k = done - i;
        if (!on || k < 1) { g.setAttribute("opacity", 0); return; }
        const u = Math.min(1, (el - k * WEEK) / SLIDE), e = 1 - Math.pow(1 - u, 3);
        const slot = Math.min(i, 2);
        const y1 = P1[1] - slot * 12, lay = Math.min(1, Math.max(0, (u - .8) / .2));
        g.setAttribute("transform", `translate(${(P0[0] + (P1[0] - P0[0]) * e).toFixed(1)} ${(P0[1] + (y1 - P0[1]) * e).toFixed(1)}) rotate(${(ANG * (1 - lay)).toFixed(1)})`);
        g.setAttribute("opacity", i > 2 ? 0 : 1);
        g.lastChild.setAttribute("opacity", i > 0 && u >= 1 ? 0 : 1);
      });
      prs.slice().reverse().forEach(g => g.parentNode.appendChild(g));
    };
    const show = (k, instant) => {
      step = k; calm = instant; now = t0 = D.now();
      root.classList.toggle("s-swp-hard", k >= 1);
      root.classList.toggle("s-swp-run", k >= 2);
      [laneA, laneB, laneC].forEach((l, i) => l.style.opacity = i === k ? 1 : 0);
      draw();
    };
    const SAY = [
      "Three copies of the same chat bubble run left to right, labelled Week 1, Week 2 and Week 3, each with Mona's avatar: \"Add a slide on how the factory is built\". The first, solid, is this slide's real prompt; the two dashed copies read typed again. The lane reads One-off: you retype it every time.",
      "The two copies slide left and vanish into the first bubble, which hardens: its tail snaps off, its corners square up, its outline thickens and turns blue and four bolts pop into the corners. It is now SKILL.md from githubnext/cracktro, showing frontmatter name: cracktro, description: build a deck, plus scripts, checks and guides. Dashed wires show it loaded on demand by you next week, any agent and a teammate. The lane reads Reusable: anyone, any agent loads it.",
      "A coupling labelled skills: bolts the SKILL.md card onto a weekly clock face, Monday to Sunday, from an illustrative workflow file .github/workflows/refresh-deck.md with on: schedule: weekly. The green hand sweeps; each Monday a green pull request card, Refresh evidence slides, slides down a chute labelled safe-outputs: create-pull-request into a tray where Mona's avatar reads you review. The lane reads Automated: nobody types it.",
    ];
    const st = stepper(2, {
      el: root,
      onStep: (k, n, o) => show(k, !!(o.instant || D.reducedMotion() || (k === 0 && o.direction > 0) || (k === n && o.direction < 0))),
      describe: k => SAY[k],
    });
    return {
      group: "process",
      notes: "What: Every factory starts as a prompt you stop retyping. The bubble is the real chat request that produced this slide; when you notice you are typing it again, capture what worked as a skill (SKILL.md plus scripts, checks and guides an agent loads on demand; here, the cracktro skill that builds this deck). Then an agentic workflow lists that skill under skills:, runs it on a schedule and may only open a pull request you review. The workflow file and weekly cadence are illustrative.\nWhy: Factories are not a platform project up front. They grow from a one-off chat, to a reusable skill, to a scheduled workflow, each stage reusing the last one's work.\nWhen: Step 0, point at the retyped copies. Next: they collapse and harden into SKILL.md. Next: bolt it to the clock and let a PR drop into review; then ask what the first weekly run will teach us.",
      el: root,
      ...st,
      tick(t) { now = t; if (step >= 2) draw(); },
    };
  },
});
