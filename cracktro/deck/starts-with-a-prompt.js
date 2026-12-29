// "Every factory starts as a prompt you stop retyping." One physical object, three states, one per step:
// step 0 the same chat bubble, typed again and again, drops into a pile that slumps; step 1 a press squashes the pile
// into one bolted SKILL.md plate; step 2 the plate drops into the slot of a large weekly clock machine that puts out
// pull requests for review: one per turn, week 1 then week 2, and the hand rests on MON. The pile, the weekly cadence
// and the workflow are illustrative and labelled so. Stills and reduced motion show each step's rest state.
window.CracktroDeck.slide({
  id: "starts-with-a-prompt",
  scope: true,
  css: `
    .s-swp-h { font-size: 92px; }
    .s-swp-h > span { display: block; }
    .s-swp-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; pointer-events: none; }
    .s-swp-ill rect { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2px; }
    .s-swp-ill text { font: 400 20px/1 var(--mono); letter-spacing: .08em; fill: var(--u-ink); }
    .s-swp-cap { transition: opacity .4s ease; }
    .s-swp-name { font: 500 76px/1 var(--display); letter-spacing: -.03em; fill: var(--u-ink); }
    .s-swp-say { font: 400 40px/1 var(--sans); fill: var(--u-ink-2); }
    .s-swp-dk { fill: var(--u-ink); }

    .s-swp-shell { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 5px; }
    .s-swp-first .s-swp-shell { fill: color-mix(in srgb, var(--u-blue) 20%, var(--u-canvas)); stroke: var(--u-accent-ink); }
    .s-swp-typed { font: 400 36px/1 var(--sans); fill: var(--u-ink); }
    .s-swp-tag { font: 400 30px/1 var(--sans); fill: var(--u-accent-ink); }
    .s-swp-b { transition: transform .5s cubic-bezier(.4,0,.6,1), opacity .2s ease; }
    .s-swp-hard .s-swp-b.s-swp-slid { transform: var(--from) !important; }
    .s-swp-pile { transform-origin: 1120px 957px; transition: opacity .3s ease; }
    .s-swp-hard .s-swp-pile { opacity: 0; }
    .s-swp-crush { opacity: 0; }
    .s-swp-crush .s-swp-shell { vector-effect: non-scaling-stroke; stroke-width: 4px; }
    .s-swp-hard:not(.s-swp-run) .s-swp-crush { opacity: 1; }
    .s-swp-tag { transition: opacity .25s ease; }
    .s-swp-hard .s-swp-tag { opacity: 0; }

    .s-swp-press { opacity: 0; transition: opacity .3s ease; }
    .s-swp-hard:not(.s-swp-run) .s-swp-press { opacity: 1; }
    .s-swp-plate { opacity: 0; transform: translate(1120px, 763px); transition: opacity .3s ease; }
    .s-swp-hard .s-swp-plate { opacity: 1; }
    .s-swp-run .s-swp-plate { transform: translate(1060px, 384px) scale(.6); }
    .s-swp-steel { fill: var(--u-accent-ink); }
    .s-swp-md { font: 500 112px/1 var(--mono); letter-spacing: -.04em; fill: var(--u-canvas); }
    .s-swp-plus { font: 400 40px/1 var(--sans); fill: var(--u-canvas); transition: opacity .3s ease; }
    .s-swp-run .s-swp-plus { opacity: 0; }
    .s-swp-bolt { fill: var(--u-canvas); }

    .s-swp-mach { opacity: 0; transform: translateX(120px); transition: opacity .3s ease, transform .6s cubic-bezier(.2,.8,.2,1); }
    .s-swp-run .s-swp-mach { opacity: 1; transform: none; }
    .s-swp-face { fill: var(--u-canvas); }
    .s-swp-tick { stroke: var(--u-ink); stroke-width: 6px; stroke-linecap: round; }
    .s-swp-day { font: 400 30px/1 var(--mono); fill: var(--u-ink-2); }
    .s-swp-day.is-mon { fill: var(--u-green-ink); font-weight: 700; }
    .s-swp-hand { stroke: var(--u-green); stroke-width: 16px; stroke-linecap: round; }
    .s-swp-code { font: 400 34px/1 var(--mono); fill: var(--u-canvas); }
    .s-swp-tray { fill: none; stroke: var(--u-ink); stroke-width: 10px; stroke-linecap: round; stroke-linejoin: round; }
    .s-swp-you { font: 500 48px/1 var(--display); letter-spacing: -.015em; fill: var(--u-ink); }
    .s-swp-pr rect { fill: var(--u-green-1); stroke: var(--u-green-ink); stroke-width: 5px; }
    .s-swp-pr g { fill: var(--u-green-ink); }
    .s-swp-pr text { font: 500 38px/1 var(--display); fill: var(--u-ink); }
    .s-swp-pr .s-swp-week { font-size: 34px; fill: var(--u-green-ink); }

    .s-swp-drop .s-swp-b { animation: s-swp-fall .55s cubic-bezier(.4,0,.5,1.25) var(--at) both; }
    @keyframes s-swp-fall { from { opacity: 0; transform: var(--from); } 25% { opacity: 1; } }
    .s-swp-press1 .s-swp-pile { animation: s-swp-squash 1.15s linear both; }
    .s-swp-press1 .s-swp-ram { animation: s-swp-ram 2s linear both; }
    .s-swp-press1 .s-swp-plate, .s-swp-press1 .s-swp-crush { animation: s-swp-show 1.15s steps(1, end) both; }
    .s-swp-press1 .s-swp-bolt { transform-box: fill-box; transform-origin: center; animation: s-swp-pop .35s cubic-bezier(.3,1.6,.5,1) 1.6s both; }
    .s-swp-load .s-swp-plate { animation: s-swp-load 1.4s both; }
    @keyframes s-swp-squash { 0%, 45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6,0,.9,.6); }
      99% { opacity: 1; transform: scaleY(.6); } 100% { opacity: 0; transform: scaleY(.6); } }
    @keyframes s-swp-ram { 0%, 26% { transform: none; animation-timing-function: cubic-bezier(.6,0,.9,.6); }
      57%, 66% { transform: translateY(112px); animation-timing-function: cubic-bezier(.3,0,.2,1); } 100% { transform: none; } }
    @keyframes s-swp-show { 0% { opacity: 0; } 100% { opacity: 1; } }
    @keyframes s-swp-pop { from { transform: scale(0); } }
    @keyframes s-swp-load { 0% { transform: translate(1120px, 763px); animation-timing-function: cubic-bezier(.5,0,.2,1); }
      55%, 78% { transform: translate(1060px, 352px) scale(.6); animation-timing-function: cubic-bezier(.6,0,1,.6); }
      100% { transform: translate(1060px, 384px) scale(.6); } }
    .still .s-swp-cap, .still .s-swp-b, .still .s-swp-pile, .still .s-swp-tag, .still .s-swp-press, .still .s-swp-plate, .still .s-swp-plus, .still .s-swp-mach,
    .motion-off .s-swp-cap, .motion-off .s-swp-b, .motion-off .s-swp-pile, .motion-off .s-swp-tag, .motion-off .s-swp-press, .motion-off .s-swp-plate, .motion-off .s-swp-plus, .motion-off .s-swp-mach,
    .s-swp-snap *, .still .s-swp *, .motion-off .s-swp * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .s-swp * { transition: none !important; animation: none !important; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame, uid, url }) => {
    const D = window.CracktroDeck, aw = D.aw;
    const clip = uid("av");
    const avatar = (x, y, r) => s("image", { href: aw.avatars.mona, x: x - r, y: y - r, width: 2 * r, height: 2 * r,
      "clip-path": url("av"), preserveAspectRatio: "xMidYMid slice" });
    const text = (cls, x, y, str, extra = {}) => s("text", { class: cls, x, y, ...extra }, str);
    const FLOOR = 985;

    // Step 0: the same bubble, dropped again and again. Each entry is a rest pose (centre x, centre y, tilt).
    const BW = 760, BH = 100;
    const POSES = [[1120, 932, 0], [1092, 834, -1.6], [1150, 736, 2.4], [1100, 636, -3.4], [1172, 536, 4.6], [1118, 436, -5], [1655, 616, 66]];
    const at = (x, y, a) => `translate(${x}px, ${y}px) rotate(${a}deg)`;
    const bubble = ([x, y, a], i) => {
      const l = -BW / 2, t = -BH / 2, r = 44, slid = i === POSES.length - 1;
      return s("g", { class: `s-swp-b${i ? "" : " s-swp-first"}${slid ? " s-swp-slid" : ""}`,
        style: `transform: ${at(x, y, a)}; --from: ${slid ? at(1150, 420, 0) : at(1120, y - 200, 0)}; --at: ${(.1 + i * .27).toFixed(2)}s` },
        s("path", { class: "s-swp-shell", d: `M${l + r} ${t}H${-l - r}a${r} ${r} 0 0 1 ${r} ${r}V${-t - r}a${r} ${r} 0 0 1 ${-r} ${r}H${l + 6}a6 6 0 0 1 -6 -6V${t + r}a${r} ${r} 0 0 1 ${r} ${-r}Z` }),
        avatar(l + 54, 0, 32),
        text("s-swp-typed", l + 104, 13, "Add a slide on how the factory is built", { "data-cracktro-see-through-text": "ignore" }));
    };
    const pile = s("g", { class: "s-swp-pile" }, ...POSES.map(bubble));
    // What is left of the pile under the plate: the same bubbles, crushed flat.
    const crush = s("g", { class: "s-swp-crush" }, ...[[1104, 946], [1136, 924]].map(([x, y], i) =>
      s("g", { transform: `translate(${x} ${y}) scale(1.02 .22)` }, bubble([0, 0, 0], i))));
    const tag = text("s-swp-tag", 716, 942, "the real prompt", { "text-anchor": "end" });

    // Step 1: a press squashes the pile into one plate.
    const press = s("g", { class: "s-swp-press" },
      s("g", { class: "s-swp-ram" },
        s("rect", { class: "s-swp-dk", x: 1060, y: 280, width: 120, height: 170 }),
        s("rect", { class: "s-swp-dk", x: 744, y: 436, width: 752, height: 64 })),
      s("rect", { class: "s-swp-dk", x: 676, y: 372, width: 888, height: 48 }),
      ...[676, 1524].map(x => s("rect", { class: "s-swp-dk", x, y: 372, width: 40, height: 590 })),
      s("rect", { class: "s-swp-dk", x: 640, y: 957, width: 960, height: 28 }));
    const PW = 760, PH = 300;
    const plate = s("g", { class: "s-swp-plate" },
      s("rect", { class: "s-swp-steel", x: -PW / 2, y: -PH / 2, width: PW, height: PH, rx: 12 }),
      ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => s("circle", { class: "s-swp-bolt", cx: a * (PW / 2 - 34), cy: b * (PH / 2 - 34), r: 14 })),
      text("s-swp-md", 0, 22, "SKILL.md", { "text-anchor": "middle" }),
      text("s-swp-plus", 0, 92, "+ scripts, checks, guides", { "text-anchor": "middle" }));

    // Step 2: the machine. The plate sits in its top slot; every Monday it puts out one pull request.
    const CX = 1060, CY = 672, R = 206;
    const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
    const face = s("g", {},
      s("circle", { cx: CX, cy: CY, r: R, class: "s-swp-face" }),
      ...days.map((d, i) => {
        const a = (i / 7) * 2 * Math.PI - Math.PI / 2, c = Math.cos(a), sn = Math.sin(a);
        return s("g", {},
          s("line", { class: "s-swp-tick", x1: CX + c * (R - 10), y1: CY + sn * (R - 10), x2: CX + c * (R - 28), y2: CY + sn * (R - 28) }),
          // Day labels sit on the clock's opaque canvas-filled face, which the checker cannot treat as a plate.
          text(`s-swp-day${i ? "" : " is-mon"}`, CX + c * (R - 74), CY + sn * (R - 74) + 10, d,
            { "text-anchor": "middle", "data-cracktro-see-through-text": "ignore" }));
      }));
    const handG = s("g", { transform: `translate(${CX} ${CY})` },
      s("line", { class: "s-swp-hand", x1: 0, y1: 0, x2: 0, y2: -(R - 104) }), s("circle", { r: 20, class: "s-swp-dk" }));
    const onDark = (x, y, str, anchor) => text("s-swp-code", x, y, str, { "text-anchor": anchor, "data-cracktro-see-through-text": "ignore" });
    const cabinet = s("g", { class: "s-swp-mach" },
      s("rect", { class: "s-swp-dk", x: 700, y: 440, width: 720, height: FLOOR - 440, rx: 14 }),
      s("rect", { class: "s-swp-dk", x: 1408, y: 596, width: 40, height: 152, rx: 6 }),
      face, handG,
      onDark(734, 494, "skills:", "start"),
      onDark(CX, 940, "on: schedule: weekly", "middle"));
    const PRW = 330, PRH = 112;
    const prs = [1, 2].map(week => s("g", { class: "s-swp-pr", opacity: 0 },
      s("rect", { x: 0, y: 0, width: PRW, height: PRH, rx: 12 }),
      aw.icon("pr", 50, PRH / 2, 40, null),
      text("", 86, 48, "Pull request"), text("s-swp-week", 86, 92, `week ${week}`)));
    const review = s("g", { class: "s-swp-mach" },
      s("path", { class: "s-swp-tray", d: `M1484 860V${FLOOR - 5}H1852V860` }),
      avatar(1538, 520, 40),
      text("s-swp-you", 1596, 537, "You review"));

    const caps = [["One-off", "You retype it every time"], ["Reusable", "Anyone, any agent loads it"], ["Automated", "Nobody types it"]]
      .map(([name, say]) => s("g", { class: "s-swp-cap" }, text("s-swp-name", 62, 590, name), text("s-swp-say", 66, 658, say)));
    const ill = s("g", { class: "s-swp-ill" },
      s("rect", { x: 1668, y: 44, width: 188, height: 40, rx: 20 }),
      text("", 1762, 71, "ILLUSTRATIVE", { "text-anchor": "middle" }));

    const svg = s("svg", { class: "s-swp-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("defs", {}, s("clipPath", { id: clip, clipPathUnits: "objectBoundingBox" }, s("circle", { cx: .5, cy: .5, r: .5 }))),
      ...caps, ill, tag, pile, crush, plate, press, s("g", {}, ...prs), review, cabinet);

    const root = frame("u-process s-swp", eyebrow("How a factory is built"),
      h("h2", { class: "u-h s-swp-h" }, h("span", {}, "Every factory starts as a prompt "), h("span", { class: "u-em" }, "you stop retyping.")),
      svg);

    // Clock: one full turn per illustrative week. The hand stops on MON while that week's pull request drops; it rests there after week 2.
    const TURN = 2200, SLIDE = 1000, LEAD = 1500, WEEK = TURN + SLIDE, END = 2 * WEEK;
    let step = 0, now = 0, t0 = 0, calm = false;
    const draw = () => {
      const on = step >= 2;
      const el = !on ? 0 : calm || D.reducedMotion() ? END : Math.min(Math.max(0, now - t0 - LEAD), END);
      const p = el >= END ? 1 : Math.min(1, (el % WEEK) / TURN);
      handG.setAttribute("transform", `translate(${CX} ${CY}) rotate(${(360 * p * p * (3 - 2 * p)).toFixed(1)})`);
      prs.forEach((g, i) => {
        const u = Math.min(1, (el - i * WEEK - TURN) / SLIDE);
        if (!on || u <= 0) { g.setAttribute("opacity", 0); return; }
        const out = Math.min(1, u / .6), fall = Math.max(0, (u - .35) / .65);
        const x = 1080 + (1503 - 1080) * (1 - Math.pow(1 - out, 2));
        const y0 = 616, y1 = FLOOR - 14 - PRH - i * (PRH + 8);
        g.setAttribute("transform", `translate(${x.toFixed(1)} ${(y0 + (y1 - y0) * fall * fall).toFixed(1)}) rotate(${(14 * Math.sin(Math.PI * fall)).toFixed(1)} ${PRW / 2} ${PRH / 2})`);
        g.setAttribute("opacity", 1);
      });
    };
    const PLAY = ["s-swp-drop", "s-swp-press1", "s-swp-load", "s-swp-snap"];
    const show = (k, instant, forward) => {
      step = k; calm = instant; now = t0 = D.now();
      root.classList.remove(...PLAY);
      if (instant) root.classList.add("s-swp-snap");
      else if (forward) {
        void root.getBoundingClientRect();
        root.classList.add(["s-swp-drop", "s-swp-press1", "s-swp-load"][k]);
      }
      root.classList.toggle("s-swp-hard", k >= 1);
      root.classList.toggle("s-swp-run", k >= 2);
      caps.forEach((c, i) => c.style.opacity = i === k ? 1 : 0);
      draw();
    };
    const SAY = [
      "The same chat bubble, \"Add a slide on how the factory is built\", drops again and again into a pile that slumps; one copy has slid off the side. The bottom one, tinted blue, is this slide's real prompt; the copies are illustrative. Caption: One-off, you retype it every time.",
      "A press comes down on the pile and squashes it into one blue steel plate with four bolts, stamped SKILL.md, plus scripts, checks and guides; a few crushed bubbles stick out underneath. It stands for the githubnext/cracktro skill that builds this deck. Caption: Reusable, anyone, any agent loads it.",
      "The SKILL.md plate drops into the slot, labelled skills:, of a large black machine with a weekly clock, Monday to Sunday, labelled on: schedule: weekly. The hand makes one full turn per week; each time it reaches Monday the machine puts out one green pull request, week 1 then week 2, onto a tray marked You review. The hand rests on Monday. The machine is illustrative. Caption: Automated, nobody types it.",
    ];
    const st = stepper(2, {
      el: root,
      onStep: (k, n, o) => show(k, !!(o.instant || D.reducedMotion() || (k === n && o.direction < 0)), o.direction > 0),
      describe: k => SAY[k],
    });
    return {
      group: "process",
      notes: "What: Every factory starts as a prompt you stop retyping. The bubble is the real chat request that produced this slide; when you notice you are typing it again, capture what worked as a skill (SKILL.md plus scripts, checks and guides an agent loads on demand; here, the cracktro skill that builds this deck). Then an agentic workflow lists that skill under skills:, runs it on a schedule and may only open a pull request you review. In frontmatter that is skills:, on: schedule: weekly and safe-outputs: create-pull-request, for example in .github/workflows/refresh-deck.md. The skill lives in githubnext/cracktro. The pile of copies, the workflow file and the weekly cadence are illustrative.\nWhy: Factories are not a platform project up front. They grow from a one-off chat, to a reusable skill, to a scheduled workflow, each stage reusing the last one's work.\nWhen: Step 0, let the pile slump before you speak. Next: the press turns it into SKILL.md. Next: the plate drops into the clock machine; let the week 1 and week 2 PRs land in review, then ask what the first weekly run will teach us.",
      el: root,
      ...st,
      tick(t) { now = t; if (step >= 2) draw(); },
    };
  },
});
