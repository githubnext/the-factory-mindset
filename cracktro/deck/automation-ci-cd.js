window.CracktroDeck.slide({
  id: "automation-ci-cd",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-acd";
    const BY = 820, GY = 1000, BX0 = 140, BX1 = 1300;
    const DONE = [["Build", 400], ["Test", 600], ["Deploy", 800]];
    const EMPTY = [1000, 1200];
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
      .${P}-pc.is-j rect { fill: var(--u-pink-lt); stroke: var(--u-pink); }
      .${P}-pc.is-j text { fill: var(--u-pink-ink); stroke: var(--u-pink-lt); }
      .${P}-bin { fill: var(--u-canvas); stroke: var(--u-green); stroke-width: 4; stroke-linejoin: round; }
      .${P}-binok { fill: var(--u-green-1); stroke: var(--u-green); stroke-width: 3; }
      .${P}-bk { font: 400 20px/1 var(--mono); letter-spacing: .12em; text-anchor: middle; fill: var(--u-green-ink); paint-order: stroke; stroke: var(--u-canvas); stroke-width: 8px; }
      .${P}-box rect { fill: var(--u-pink-lt); stroke: var(--u-pink); stroke-width: 3; }
      .${P}-box text { font: 500 22px/1 var(--sans); text-anchor: middle; fill: var(--u-ink); paint-order: stroke; stroke: var(--u-pink-lt); stroke-width: 6px; }
      .${P}-box text.${P}-q { font-weight: 700; font-size: 30px; fill: var(--u-pink-ink); }
      .${P}-drop { opacity: 0; transform: translateY(-420px); transition: opacity .3s, transform .55s cubic-bezier(.5,0,.75,1.25);
        transition-delay: calc(var(--i) * 110ms + .15s); }
      .${P}.is-gap .${P}-drop { opacity: 1; transform: none; }
      .${P}-who { opacity: 0; transition: opacity .5s .9s; }
      .${P}.is-gap .${P}-who { opacity: 1; }
      .${P}-lab { position: absolute; margin: 0; font: 400 20px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase;
        white-space: nowrap; color: var(--u-ink-2); background: var(--u-canvas); padding: 4px 6px; }
      .${P} .${P}-trig { position: absolute; left: 110px; top: 556px; color: var(--u-blue-ink); background: var(--u-canvas); }
      .${P}-st { position: absolute; top: 470px; width: 240px; margin: 0 0 0 -120px; text-align: center;
        font: 400 44px/1 var(--display); font-variation-settings: "wght" 400, "wdth" var(--u-dwdth); letter-spacing: -0.02em; }
      .${P} .${P}-pink { color: var(--u-pink-ink); }
      .${P}-gap, .${P}-rail { opacity: 0; transition: opacity .6s; }
      .${P}.is-gap .${P}-gap, .${P}.is-rail .${P}-rail { opacity: 1; }
      .${P}-call { position: absolute; left: 930px; top: 404px; margin: 0; width: 800px; }
      .${P}-call b { display: block; font: 400 20px/1.3 var(--mono); letter-spacing: .14em; text-transform: uppercase; color: var(--u-blue-ink); }
      .${P}-call > span { display: flex; align-items: center; gap: 20px; margin-top: 10px; font: 400 32px/1.2 var(--sans); color: var(--u-ink); }
      .${P} .${P}-pr { color: var(--u-blue-ink); border-style: dashed; background: var(--u-canvas); }
      .${P}-still *, .motion-off .${P} * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const gantry = (cx, ghost) => {
      if (ghost) return s("g", {}, s("path", { class: `${P}-ghost`, d: `M${cx - 60} ${BY}V556H${cx + 60}V${BY}` }),
        s("rect", { class: `${P}-ghost`, x: cx - 34, y: 640, width: 68, height: 48, rx: 6 }));
      const head = s("g", {}, s("path", { class: `${P}-ln`, d: `M${cx} 564V640` }),
        s("rect", { class: `${P}-ink`, x: cx - 36, y: 636, width: 72, height: 50, rx: 6 }),
        s("rect", { class: `${P}-dk`, x: cx - 24, y: 686, width: 48, height: 8, rx: 3 }));
      return { g: s("g", {}, s("rect", { class: `${P}-ink`, x: cx - 66, y: 560, width: 12, height: BY - 560 }),
        s("rect", { class: `${P}-ink`, x: cx + 54, y: 560, width: 12, height: BY - 560 }),
        s("rect", { class: `${P}-ink`, x: cx - 76, y: 546, width: 152, height: 18, rx: 4 }), head), head, cx };
    };
    const stations = DONE.map(([, x]) => gantry(x));
    const beltLine = s("path", { class: `${P}-belt`, d: `M${BX0 + 20} ${BY + 14}H${BX1 - 20}` });
    const parcels = [0, 1, 2, 3, 4].map(() => {
      const t = s("text", { x: 0, y: 11 }, "");
      const g = s("g", { class: `${P}-pc` }, s("rect", { x: -26, y: -52, width: 52, height: 52, rx: 5 }), s("g", { transform: "translate(0 -26)" }, t));
      return { g, t };
    });
    const PILE = [
      [1462, 916, 124, 84, -3, "Triage"], [1592, 906, 134, 94, 2, "Docs drift"],
      [1474, 830, 128, 84, 4, "Flaky test"], [1608, 834, 104, 70, -5, "?"],
      [1466, 746, 164, 82, -2, "Review prep"], [1646, 770, 72, 62, 7, "?"],
      [1524, 670, 118, 74, 3, "Cleanup"],
    ];
    const pile = PILE.map(([x, y, w, ht, r, lab], i) => s("g", { class: `${P}-drop`, style: `--i:${PILE.length - 1 - i}` },
      s("g", { class: `${P}-box`, transform: `rotate(${r} ${x + w / 2} ${y + ht / 2})` },
        s("rect", { x, y, width: w, height: ht, rx: 5 }),
        s("text", { x: x + w / 2, y: y + ht / 2 + 8, class: lab === "?" ? `${P}-q` : "" }, lab))));
    const who = s("g", { transform: "translate(1776 1000) scale(1.3)" },
      s("g", { class: `${P}-ln` }, s("path", { d: "M-30 0L0 -96L24 0" }), s("path", { d: "M0 -96L56 -142" }),
        s("path", { d: "M54 -140L72 -84" }), s("path", { d: "M44 -132L22 -176" })),
      s("circle", { class: `${P}-ink`, cx: 82, cy: -150, r: 18 }),
      s("g", { transform: "translate(0 -96) rotate(-39)" },
        [[-4, -60, 80, 56], [4, -114, 64, 52]].map(([x, y, w, ht]) =>
          s("g", { class: `${P}-box` }, s("rect", { x, y, width: w, height: ht, rx: 5 }))),
        s("path", { class: `${P}-ln`, d: "M24 2V-62M52 2V-62", style: "stroke-width:3" })));
    const art = s("svg", { class: `${P}-art`, viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("path", { class: `${P}-ln`, d: `M100 ${GY}H1900`, style: "stroke-width:3" }),
      s("path", { class: `${P}-ink`, d: "M160 640H300L262 724H198Z" }),
      [200, 560, 920, 1260].map(x => s("rect", { class: `${P}-dk`, x: x - 7, y: BY + 26, width: 14, height: GY - BY - 26 })),
      stations.map(st => st.g), EMPTY.map(x => gantry(x, true)),
      s("rect", { class: `${P}-ink`, x: BX0, y: BY, width: BX1 - BX0, height: 28, rx: 14 }), beltLine,
      s("path", { class: `${P}-bin`, d: `M1312 880V${GY}H1440V880` }),
      [[1330, 952], [1384, 952], [1356, 900]].map(([x, y]) => s("rect", { class: `${P}-binok`, x, y, width: 44, height: 44, rx: 4 })),
      s("text", { class: `${P}-bk`, x: 1376, y: 860 }, "SHIPPED"),
      parcels.map(p => p.g),
      s("g", { class: `${P}-who` }, who), pile);
    const title = h("h2", { class: `u-h ${P}-t` },
      h("span", {}, "CI/CD runs every script."), " ", h("span", { class: "u-em" }, "Judgment work still rides on your back."));
    const root = frame(`u-process ${P}`, eyebrow("Automation today · CI/CD"), title, art,
      h("span", { class: `u-pill u-blue ${P}-trig` }, "push to main"),
      DONE.map(([name, x]) => h("p", { class: `${P}-st`, style: { left: `${x}px` } }, name)),
      h("p", { class: `${P}-lab`, style: { left: "300px", top: "900px" } }, "Scripted · same steps every run · nobody types them"),
      h("p", { class: `${P}-lab ${P}-pink ${P}-gap`, style: { left: "1440px", top: "560px" } }, "Needs judgment · by hand"),
      h("p", { class: `${P}-call ${P}-rail` }, h("b", {}, "Same rails · triggers, runners, permissions"),
        h("span", {}, "These stations stand empty.", h("span", { class: `u-pill ${P}-pr` }, "→ PR · you review"))));
    const slideEl = root.firstChild;

    const reduced = () => window.CracktroDeck.reducedMotion();
    const V = 100, L = 1000, PERIOD = L / V * 1000;
    let step = 0, t0 = 0;
    const place = dt => {
      const d = dt * V / 1000;
      parcels.forEach((p, i) => {
        const x = 250 + ((d + i * 200 + 150) % L);
        const j = step >= 1 && i % 2 === 1;
        const ok = !j && x >= 800;
        p.g.classList.toggle("is-j", j);
        p.g.classList.toggle("is-ok", ok);
        p.t.textContent = j ? "?" : ok ? "✓" : "";
        const fade = x < 270 ? (x - 250) / 20 : x > 1270 ? Math.max(0, (1290 - x) / 20) : 1;
        p.g.setAttribute("transform", `translate(${x.toFixed(1)} ${BY})`);
        p.g.setAttribute("opacity", fade.toFixed(2));
      });
      stations.forEach(st => {
        const hit = parcels.some((p, i) => {
          const x = 250 + ((d + i * 200 + 150) % L);
          return !(step >= 1 && i % 2 === 1) && Math.abs(x - st.cx) < 18;
        });
        st.head.setAttribute("transform", hit ? "translate(0 18)" : "");
      });
      beltLine.setAttribute("stroke-dashoffset", (-d % 24).toFixed(1));
      who.setAttribute("transform", `translate(1776 ${(1000 - Math.abs(Math.sin(dt / 380 * Math.PI)) * 6).toFixed(1)}) scale(1.3)`);
    };
    const paint = () => {
      slideEl.classList.toggle("is-gap", step >= 1);
      slideEl.classList.toggle("is-rail", step >= 2);
    };
    const freeze = () => {
      place(0);
      parcels.forEach((p, i) => { if (i > 2 && !p.g.classList.contains("is-j")) p.g.setAttribute("opacity", 0); });
    };
    const go = (n, jump) => {
      step = n;
      slideEl.classList.toggle(`${P}-still`, !!jump || reduced());
      paint();
      if (reduced()) freeze();
      if (jump && !reduced()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
    };
    const SAY = [
      "CI/CD runs every script. A line-art conveyor: a push to main drops parcels onto a belt that runs under three stations, Build, Test and Deploy. Each station's press stamps the parcel, it turns green and falls into a Shipped bin. Two more stations at the end of the belt are empty dashed outlines.",
      "Judgment work still rides on your back. Pink parcels marked with a question mark now ride the belt too; the presses stay up and they reach the end unstamped. Past the Shipped bin they pile up in a heap labelled needs judgment, by hand: triage, docs drift, flaky test, review prep, cleanup. A person carries two more strapped to their back.",
      "The two empty stations turn blue. Same rails: triggers, runners, permissions; these stations stand empty, and what would come out is a pull request you review.",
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
        "What: CI/CD on GitHub Actions is automation this room already runs: a push to main and the same build, test and deploy steps ship every time. Illustrative picture; no measured claims.\nWhy: It shows the limit of that automation: work that needs judgment (triage, docs drift, flaky tests, cleanup, review prep) passes the stations unstamped and piles up for a person to carry by hand.\nWhen: First slide after the Agents are Power Tools opener; let a few parcels ship, press → for the pile on your back, press → to light the empty stations, and leave what goes in them to the next slide.",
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
