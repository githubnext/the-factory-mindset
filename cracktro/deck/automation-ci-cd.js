export function conveyor({ h, s }) {
    const P = "s-acd";
    const BY = 820, GY = 1000, BX0 = 150, BX1 = 1160, HOP = 230, DROP = 750;
    const DONE = [["Build", 370], ["Test", 530], ["Deploy", 690]];
    const EMPTY = [872, 1060];
    const CSS = `
      .${P} { --u-accent: var(--u-pink); --u-accent-ink: var(--u-pink-ink); }
      .${P} .${P}-t { font-size: 76px; line-height: 1.06; }
      .${P}-t > span { display: block; }
      .${P} .${P}-t > .u-em { color: var(--u-pink); opacity: 0; transition: opacity .6s .15s; }
      .${P}.is-gap .${P}-t > .u-em { opacity: 1; }
      .${P}-art { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; pointer-events: none; }
      .${P}-ink { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
      .${P}-dk { fill: var(--u-ink); }
      .${P}-ln { fill: none; stroke: var(--u-ink); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-belt { fill: none; stroke: var(--u-ink); stroke-width: 4; stroke-dasharray: 14 10; }
      .${P}-ghost { fill: none; stroke: var(--u-ink-3); stroke-width: 3; stroke-dasharray: 10 10; transition: stroke .4s; }
      .${P}.is-rail .${P}-ghost { stroke: var(--u-blue); stroke-width: 4; }
      .${P}-pc rect { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; transition: fill .25s; }
      .${P}-pc text { font: 600 30px/1 var(--sans); text-anchor: middle; fill: var(--u-ink-3); paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; }
      .${P}-pc.is-ok rect { fill: var(--u-green-1); }
      .${P}-pc.is-ok text { fill: var(--u-green-ink); stroke: var(--u-green-1); }
      .${P}-bin { fill: var(--u-canvas); stroke: var(--u-green); stroke-width: 4; stroke-linejoin: round; }
      .${P}-binok { fill: var(--u-green-1); stroke: var(--u-green); stroke-width: 3; }
      .${P}-bk { font: 500 30px/1 var(--sans); text-anchor: end; fill: var(--u-green-ink); }
      .${P}-push { font: 500 30px/1.1 var(--sans); text-anchor: middle; fill: var(--u-blue-ink); }
      .${P}-box rect { fill: var(--u-pink-lt); stroke: var(--u-pink); stroke-width: 4; }
      .${P}-box text { font: 500 32px/1 var(--sans); text-anchor: middle; fill: var(--u-ink); }
      .${P}-mx { transition: transform 1.1s cubic-bezier(.45,0,.3,1); }
      .${P}-my { transition: transform 1.1s cubic-bezier(.6,-.45,.75,1); }
      .${P}-mr { transform: rotate(3deg); transform-box: fill-box; transform-origin: center; transition: transform 1.1s; }
      .${P}.is-rail .${P}-mx { transform: translateX(var(--dx)); }
      .${P}.is-rail .${P}-my { transform: translateY(var(--dy)); }
      .${P}.is-rail .${P}-mr { transform: none; }
      .${P}-drop { opacity: 0; transform: translateY(-420px); transition: opacity .3s, transform .55s cubic-bezier(.5,0,.75,1.25);
        transition-delay: calc(var(--i) * 110ms + .15s); }
      .${P}.is-gap .${P}-drop { opacity: 1; transform: none; }
      .${P}-who { opacity: 0; transition: opacity .5s .9s; }
      .${P}.is-gap .${P}-who { opacity: 1; }
      .${P}-st { position: absolute; top: 474px; width: 160px; margin: 0 0 0 -80px; text-align: center;
        font: 400 42px/1 var(--display); font-variation-settings: "wght" 400, "wdth" var(--u-dwdth); letter-spacing: -0.02em; }
      .${P}-call { position: absolute; left: 768px; top: 398px; margin: 0; font: 400 36px/1.25 var(--sans); color: var(--u-blue-ink);
        opacity: 0; transition: opacity .6s .5s; }
      .${P}-call > span { display: block; }
      .${P}.is-rail .${P}-call { opacity: 1; }
      .${P}-still *, .motion-off .${P} * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const gantry = (cx, ghost) => {
      if (ghost) return s("g", {}, s("path", { class: `${P}-ghost`, d: `M${cx - 86} ${BY}V556H${cx + 86}V${BY}` }),
        s("rect", { class: `${P}-ghost`, x: cx - 38, y: 612, width: 76, height: 50, rx: 6 }));
      const head = s("g", {}, s("path", { class: `${P}-ln`, d: `M${cx} 564V640` }),
        s("rect", { class: `${P}-ink`, x: cx - 36, y: 636, width: 72, height: 50, rx: 6 }),
        s("rect", { class: `${P}-dk`, x: cx - 24, y: 686, width: 48, height: 8, rx: 3 }));
      return { g: s("g", {}, s("rect", { class: `${P}-ink`, x: cx - 66, y: 560, width: 12, height: BY - 560 }),
        s("rect", { class: `${P}-ink`, x: cx + 54, y: 560, width: 12, height: BY - 560 }),
        s("rect", { class: `${P}-ink`, x: cx - 76, y: 546, width: 152, height: 18, rx: 4 }), head), head, cx };
    };
    const stations = DONE.map(([, x]) => gantry(x));
    const beltLine = s("path", { class: `${P}-belt`, d: `M${BX0 + 20} ${BY + 14}H${BX1 - 20}` });
    const parcels = [0, 1, 2, 3].map(() => {
      const t = s("text", { x: 0, y: 11 }, "");
      const g = s("g", { class: `${P}-pc` }, s("rect", { x: -26, y: -52, width: 52, height: 52, rx: 5 }), s("g", { transform: "translate(0 -26)" }, t));
      return { g, t };
    });
    const box = (x, y, w, ht, r, lab) => s("g", { class: `${P}-box`, transform: `rotate(${r} ${x + w / 2} ${y + ht / 2})` },
      s("rect", { x, y, width: w, height: ht, rx: 7 }), s("text", { x: x + w / 2, y: y + ht / 2 + 11 }, lab));
    // The heap in fall order; the last box is the one that later leaves for the empty station.
    const PILE = [
      [1206, 872, 190, 126, -2, "Triage"], [1402, 860, 200, 138, 2, "Docs drift"],
      [1216, 744, 192, 124, 3, "Flaky test"], [1414, 738, 168, 118, -4, ""],
      [1230, 618, 226, 122, -2, "Review prep"],
    ];
    const fall = (i, el) => s("g", { class: `${P}-drop`, style: `--i:${i}` }, el);
    const pile = PILE.map((b, i) => fall(i, box(...b)));
    const MV = { x: 1268, y: 510, w: 150, h: 104 };
    const mover = fall(PILE.length, s("g", { class: `${P}-mx`, style: `--dx:${EMPTY[1] - MV.w / 2 - MV.x}px` },
      s("g", { class: `${P}-my`, style: `--dy:${BY - MV.h - 2 - MV.y}px` },
        s("g", { class: `${P}-mr` }, box(MV.x, MV.y, MV.w, MV.h, 0, "Cleanup")))));
    const who = s("g", {},
      s("g", { class: `${P}-ln` }, s("path", { d: "M-30 0L0 -96L24 0" }), s("path", { d: "M0 -96L56 -142" }),
        s("path", { d: "M54 -140L72 -84" }), s("path", { d: "M44 -132L22 -176" })),
      s("circle", { class: `${P}-ink`, cx: 80, cy: -152, r: 18 }),
      s("g", { class: `${P}-load`, transform: "translate(0 -96) rotate(-39)" },
        [[-8, -58, 86, 54], [2, -110, 70, 50]].map(([x, y, w, ht]) =>
          s("g", { class: `${P}-box` }, s("rect", { x, y, width: w, height: ht, rx: 4 }))),
        s("path", { class: `${P}-ln`, d: "M20 2V-58M54 2V-58" })));
    const WHO_X = 1700, WHO_S = 2.1;
    const outlines = EMPTY.map(x => gantry(x, true));
    const art = s("svg", { class: `${P}-art`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("path", { class: `${P}-ln`, d: `M200 ${GY}H1900`, style: "stroke-width:3" }),
      s("text", { class: `${P}-push`, x: HOP - 40, y: 578 }, "push"), s("text", { class: `${P}-push`, x: HOP - 40, y: 612 }, "to main"),
      s("path", { class: `${P}-ink`, d: `M${HOP - 100} 640H${HOP + 20}L${HOP - 10} 724H${HOP - 70}Z` }),
      [240, 480, 930, 1120].map(x => s("rect", { class: `${P}-dk`, x: x - 7, y: BY + 26, width: 14, height: GY - BY - 26 })),
      stations.map(st => st.g), outlines,
      s("rect", { class: `${P}-ink`, x: BX0, y: BY, width: BX1 - BX0, height: 28, rx: 14 }), beltLine,
      parcels.map(p => p.g),
      [[728, 952], [782, 952], [755, 904]].map(([x, y]) => s("rect", { class: `${P}-binok`, x, y, width: 44, height: 44, rx: 4 })),
      s("path", { class: `${P}-bin`, d: `M712 890V${GY}H842V890`, style: "fill: none" }),
      s("text", { class: `${P}-bk`, x: 694, y: 966 }, "Shipped"),
      s("g", { class: `${P}-who` }, who), pile, mover);
    const labels = DONE.map(([name, x]) => h("p", { class: `${P}-st`, style: { left: `${x}px` } }, name));
    // Parcels ride to DROP, just past Deploy, then tip off the front of the belt into the Shipped bin.
    const START = HOP - 40, RIDE = DROP - START, V = 100, L = 640, PERIOD = L / V * 1000;
    const along = (i, d) => (d + i * 160 + 60) % L;
    const place = dt => {
      const d = dt * V / 1000;
      parcels.forEach((p, i) => {
        const a = along(i, d), u = Math.max(0, (a - RIDE) / (L - RIDE)), x = START + Math.min(a, RIDE) + 26 * u;
        const ok = x >= DONE[2][1];
        p.g.classList.toggle("is-ok", ok);
        p.t.textContent = ok ? "✓" : "";
        p.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(BY + 132 * u * u).toFixed(1)}) rotate(${(24 * u).toFixed(1)})`);
        p.g.setAttribute("opacity", Math.min(1, a / 20, (1 - u) * 5).toFixed(2));
      });
      stations.forEach(st => {
        const hit = parcels.some((p, i) => Math.abs(START + along(i, d) - st.cx) < 18);
        st.head.setAttribute("transform", hit ? "translate(0 18)" : "");
      });
      beltLine.setAttribute("stroke-dashoffset", (-d % 24).toFixed(1));
      who.setAttribute("transform", `translate(${WHO_X} ${(GY - Math.abs(Math.sin(dt / 380 * Math.PI)) * 6).toFixed(1)}) scale(${WHO_S})`);
    };
    return { P, art, labels, place, PERIOD, EMPTY, gantry, outlines, pile, mover, who };
}

window.CracktroDeck.slide({
  id: "automation-ci-cd",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const { P, art, labels, place, PERIOD } = conveyor({ h, s });
    const title = h("h2", { class: `u-h ${P}-t` },
      h("span", {}, "CI/CD runs every script."), " ", h("span", { class: "u-em" }, "Judgment work still rides on your back."));
    const root = frame(`u-process ${P}`, eyebrow("Automation today · CI/CD"), title, art, labels,
      h("p", { class: `${P}-call` }, h("span", {}, "Same triggers, runners, permissions."), h("span", {}, "Nothing runs there yet.")));
    const slideEl = root.firstChild;
    const reduced = () => window.CracktroDeck.reducedMotion();
    let step = 0, t0 = 0;
    const paint = () => {
      slideEl.classList.toggle("is-gap", step >= 1);
      slideEl.classList.toggle("is-rail", step >= 2);
    };
    const freeze = () => place(0);
    const go = (n, jump) => {
      step = n;
      slideEl.classList.toggle(`${P}-still`, !!jump || reduced());
      paint();
      if (reduced()) freeze();
      if (jump && !reduced()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
    };
    const SAY = [
      "CI/CD runs every script. A line-art conveyor: a push to main drops parcels onto a belt that runs under three stations, Build, Test and Deploy. Each station's press stamps the parcel, it turns green and drops into a Shipped bin under the belt. Two more stations at the end of the belt are empty dashed outlines.",
      "Judgment work still rides on your back. A towering heap of pink boxes drops in beside the belt: triage, docs drift, flaky test, review prep, cleanup. A person bent double carries two more strapped to their back.",
      "The two empty stations turn blue and one pink box, cleanup, slides off the heap onto the belt inside the last one. The label reads: same triggers, runners, permissions; nothing runs there yet.",
    ];
    const st = stepper(2, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        if (via === "still") {
          step = k;
          slideEl.classList.add(`${P}-still`);
          paint();
          freeze();
          return;
        }
        if (via === "enter") t0 = window.CracktroDeck.now();
        go(k, via === "enter");
        if (reduced()) freeze();
      },
      describe: k => SAY[k],
    });
    freeze();
    return {
      group: "process",
      notes:
        "What: CI/CD on GitHub Actions is automation this room already runs: a push to main and the same build, test and deploy steps ship every time. Illustrative picture; no measured claims.\nWhy: It shows the limit of that automation: work that needs judgment (triage, docs drift, flaky tests, cleanup, review prep) has no station and piles up for a person to carry by hand.\nWhen: First slide after the Agents are Power Tools opener; let a few parcels ship, press → for the pile on your back, press → to send one box to an empty station, and leave what goes in them to the next slide.",
      el: root,
      ...st,
      tick(t) {
        if (reduced()) return;
        const cap = window.CracktroDeck.animationLoops() * PERIOD;
        const dt = Math.max(0, t - t0);
        if (dt >= cap) freeze(); else place(dt);
      },
    };
  },
});
