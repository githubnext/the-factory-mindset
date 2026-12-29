// One full-width line, three stages. Augmentation and automation only bolt a faster arm onto the old tangled track, so nine
// parcels pile up at Review. Next pulls that same track straight and carries the same nine parcels through Deploy. The last
// step hangs the paper's four quoted principles on parts of the line. Conceptual picture, no data.
window.CracktroDeck.slide({
  id: "augmentation-automation-reconstruction",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-aar", LINE_Y = 700, LINE_X0 = 210, LINE_X1 = 1500, TILE = 44;
    // the old track, one continuous path through Ticket, Code, Review and Deploy
    const RAW = [[70, 650], ["L", 250, 650], ["C", 330, 650, 370, 470, 300, 445], ["C", 230, 420, 210, 560, 320, 575],
      ["C", 400, 585, 320, 720, 355, 720], ["L", 505, 720], ["C", 585, 720, 575, 560, 640, 545], ["C", 720, 525, 715, 640, 655, 625],
      ["C", 600, 610, 615, 480, 685, 480], ["L", 835, 480], ["C", 905, 480, 905, 640, 815, 655], ["C", 725, 670, 705, 790, 715, 790], ["L", 905, 790]];
    const X = x => 90 + (x - 70) * 2, Y = y => 440 + (y - 440) * 1.2;
    const OLD = RAW.map((seg, i) => {
      const n = i ? seg.slice(1) : seg;
      return (i ? seg[0] : "M") + n.map((v, k) => k % 2 ? Y(v).toFixed(1) : X(v)).join(" ");
    }).join(" ");
    const REVIEW = [X(760), Y(480)], CODE = [X(430), Y(720)];
    const pileAt = i => [REVIEW[0] + (i % 3 - 1) * 50, REVIEW[1] - 62 - Math.floor(i / 3) * 50];
    const stackAt = i => [1734 + (i % 3) * 50, LINE_Y - Math.floor(i / 3) * 50];
    const CSS = `
      .${P} { --u-accent: var(--u-pink); --u-accent-ink: var(--u-pink-ink); }
      .${P} .${P}-t { font-size: 64px; line-height: 1.08; max-width: 1700px; }
      .${P} .${P}-t .u-em { opacity: 0; transition: opacity .6s .3s; }
      .${P}.is-r .${P}-t .u-em { opacity: 1; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-svg text { font-family: var(--display); font-weight: 400; letter-spacing: -0.02em; fill: var(--u-ink); }
      .${P}-stage { font-size: 42px; transition: fill .5s; }
      .${P}-svg .${P}-stage.is-3 { fill: var(--u-ink-3); }
      .${P}.is-r .${P}-svg .${P}-stage { fill: var(--u-ink-3); }
      .${P}.is-r .${P}-svg .${P}-stage.is-3 { fill: var(--u-pink-ink); }
      .${P}-bar { fill: var(--u-orange); transition: transform .7s cubic-bezier(.5,0,.2,1), fill .5s; transform: translateX(66px) scaleX(598); }
      .${P}.is-r .${P}-bar { fill: var(--u-pink); transform: translateX(756px) scaleX(312); }
      .${P}-old { transition: opacity .6s; }
      .${P}.is-r .${P}-old { opacity: 0; }
      .${P}-ghost { fill: none; stroke: var(--u-rule); stroke-width: 10; stroke-linecap: round; stroke-dasharray: 2 24; opacity: 0; transition: opacity .6s; }
      .${P}.is-r .${P}-ghost { opacity: 1; transition-delay: .9s; }
      .${P}.is-k .${P}-ghost { opacity: 0; transition-delay: 0s; }
      .${P}-st { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; }
      .${P}-svg .${P}-stt { font-size: 40px; }
      .${P}-svg .${P}-big { font-size: 44px; }
      .${P}-svg .${P}-orange { fill: var(--u-orange-ink); }
      .${P}-track { fill: none; stroke: var(--u-ink-3); stroke-width: 14; stroke-linecap: round; stroke-linejoin: round; transition: stroke .7s; }
      .${P}.is-r .${P}-track { stroke: var(--u-pink); transition-delay: .5s; }
      .${P}-arm { fill: none; stroke: var(--u-orange); stroke-width: 24; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-armj { fill: var(--u-canvas); stroke: var(--u-orange); stroke-width: 6; }
      .${P}-fore { transform-box: view-box; transform-origin: 935px 605px; animation: ${P}-twitch .35s ease-in-out infinite alternate; }
      @keyframes ${P}-twitch { from { transform: rotate(-14deg); } to { transform: rotate(10deg); } }
      .${P}-tile { fill: var(--u-ink); stroke: var(--u-canvas); stroke-width: 2; }
      .${P}-part { opacity: 0; transition: opacity .5s calc(var(--n) * .55s); }
      .${P}.is-k .${P}-part { opacity: 1; }
      .${P}-ink { fill: none; stroke: var(--u-ink); stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-pks { fill: none; stroke: var(--u-pink-ink); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-stem { fill: none; stroke: var(--u-pink-ink); stroke-width: 3; }
      .${P}-ag { fill: var(--u-canvas); stroke: var(--u-pink); stroke-width: 5; }
      .${P}-svg .${P}-agt { font-size: 38px; fill: var(--u-pink-ink); }
      .${P}-beam { fill: var(--u-pink-lt); }
      .${P}-lamp { fill: var(--u-pink-ink); }
      .${P}-q { margin: 0; }
      .${P}-qt { margin: 0; }
      .${P}-qc { position: absolute; top: 418px; white-space: nowrap; font: 400 52px/1.24 var(--display); letter-spacing: -0.02em; color: var(--u-ink);
        opacity: 0; transform: translateY(14px); transition: opacity .5s calc(var(--n) * .55s), transform .5s calc(var(--n) * .55s) cubic-bezier(.2,.9,.2,1); }
      .${P}.is-k .${P}-qc { opacity: 1; transform: none; }
      .${P}-qk { padding: 0 .08em; margin: 0 -.08em; border-radius: 6px; background: var(--u-pink-lt);
        box-decoration-break: clone; -webkit-box-decoration-break: clone; }
      .${P}-cite { position: absolute; left: 232px; top: 902px; font: 400 30px/1.2 var(--display); font-style: normal; color: var(--u-ink-2);
        opacity: 0; transition: opacity .5s 1.9s; }
      .${P}.is-k .${P}-cite { opacity: 1; }
      .${P}:not(.is-k) .${P}-q { visibility: hidden; }
      .${P}-cite a { color: inherit; text-decoration: underline 1px; text-underline-offset: 6px; }
      .${P}-cite a:focus-visible { outline: 3px solid var(--u-pink); outline-offset: 3px; }
      .${P}-still *, .motion-off .${P} *, .still .${P} * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const T = (x, y, cls, txt, a = "start") => s("text", { x, y, class: cls, "text-anchor": a }, txt);
    const station = (cx, cy, label, g = {}) => s("g", g,
      s("rect", { x: cx - 95, y: cy - 38, width: 190, height: 76, rx: 14, class: `${P}-st` }),
      T(cx, cy + 14, `${P}-stt`, label, "middle"));
    const tiles = Array.from({ length: 9 }, () => s("rect", { x: -TILE / 2, y: -TILE / 2, width: TILE, height: TILE, rx: 8, class: `${P}-tile` }));
    const track = s("path", { d: OLD, class: `${P}-track` });
    const deploy = station(0, 0, "Deploy");
    const old = s("g", { class: `${P}-old` },
      station(X(175), Y(650), "Ticket"), station(...CODE, "Code"), station(...REVIEW, "Review"),
      // the faster arm bolted onto the Code station; its forearm twitches fast
      s("path", { d: "M825 735 L935 605", class: `${P}-arm` }),
      s("g", { class: `${P}-fore` },
        s("path", { d: "M935 605 L845 530", class: `${P}-arm` }),
        s("path", { d: "M845 530 l-36 -4 M845 530 l-4 36", class: `${P}-arm`, style: "stroke-width:14" })),
      s("circle", { cx: 935, cy: 605, r: 15, class: `${P}-armj` }), s("circle", { cx: 825, cy: 735, r: 15, class: `${P}-armj` }),
      T(CODE[0], 878, `${P}-big ${P}-orange`, "Faster arm", "middle"),
      T(1575, 348, `${P}-big`, "Waits for"), T(1575, 398, `${P}-big`, "a person"));

    const part = (n, ...kids) => s("g", { class: `${P}-part`, style: `--n:${n}` }, ...kids);
    const stem = (x, y) => s("path", { d: `M${x} 556 V${y}`, class: `${P}-stem` });
    const agent = cx => s("g", {}, s("rect", { x: cx - 78, y: LINE_Y - 38, width: 156, height: 76, rx: 38, class: `${P}-ag` }),
      T(cx, LINE_Y + 13, `${P}-agt`, "Agent", "middle"));
    const under = part(2, ...[1070, 1160, 1250].map(x => s("path", { d: `M${x} 612 L${x - 42} ${LINE_Y - 8} H${x + 42} Z`, class: `${P}-beam` })));
    const parts = [
      // delegation: a person hands work in at the head of the line
      part(0, stem(140, 604), s("circle", { cx: 140, cy: 640, r: 25, class: `${P}-ink` }), s("path", { d: "M92 742 q48 -92 96 0", class: `${P}-ink` })),
      // machine-to-machine: two agents pass work directly along the line
      part(1, stem(740, 604), agent(620), agent(860), s("path", { d: "M716 632 H764 M726 620 l-12 12 12 12 M754 620 l12 12 -12 12", class: `${P}-pks` })),
      // continuous monitoring: a lamp over every stretch
      part(2, stem(1160, 586), s("path", { d: "M1070 588 H1250", class: `${P}-stem` }),
        ...[1070, 1160, 1250].map(x => s("circle", { cx: x, cy: 604, r: 15, class: `${P}-lamp` }))),
      // auditable constraints: rails either side of the line, and one logged tick per parcel
      part(3, stem(1420, 648), s("path", { d: `M1336 652 H1488 M1336 748 H1488`, class: `${P}-ink` }),
        s("path", { d: Array.from({ length: 9 }, (_, i) => `M${1340 + i * 18} 772 v26`).join(" "), class: `${P}-pks` })),
    ];

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      T(66, 318, `${P}-stage`, "1 Augmentation"), T(416, 318, `${P}-stage`, "2 Automation"), T(756, 318, `${P}-stage is-3`, "3 Reconstruction"),
      s("rect", { x: 0, y: 336, width: 1, height: 8, class: `${P}-bar` }),
      s("path", { d: OLD, class: `${P}-ghost` }), under, track, old, ...tiles, deploy, ...parts);

    const SRC = "https://arxiv.org/abs/2605.29207";
    const qk = text => h("span", { class: `${P}-qk` }, text);
    const col = (n, left, ...kids) => h("span", { class: `${P}-qc`, style: `--n:${n};left:${left}px` }, ...kids);
    const quote = h("blockquote", { class: `${P}-q`, cite: SRC },
      h("p", { class: `${P}-qt` },
        col(0, 66, "“…rebuilt around", h("br"), qk("delegation"), ", "),
        col(1, 520, qk("machine-to-machine"), h("br"), qk("interaction"), ", "),
        col(2, 1030, qk("continuous"), h("br"), qk("monitoring"), ", "),
        col(3, 1336, "and ", qk("auditable"), h("br"), qk("constraints"), ".”")),
      h("cite", { class: `${P}-cite` }, h("a", { href: SRC, target: "_blank", rel: "noopener noreferrer",
        "aria-label": "Rothschild et al., 2026, From Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place, arXiv:2605.29207v2, abstract" },
        "Rothschild et al., 2026 · arXiv:2605.29207v2")));
    const title = h("h2", { class: `u-h ${P}-t` }, "Faster arms on an old line are still the old line. ",
      h("span", { class: "u-em" }, "Rebuild the line."));
    const root = frame(P, eyebrow("A three-stage lens · Rothschild et al., 2026"), title, svg, quote);
    const slideEl = root.firstChild;

    const N = 160, FILL = 4300, PULL = 1500, RUN = 1900;
    const clamp = u => Math.max(0, Math.min(1, u));
    const ease = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    const mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    const put = (el, [x, y]) => el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    let pts = null, toReview = 0, now = 0, from = -1, act = "";
    const points = () => {
      if (pts) return pts;
      const path = s("path", { d: OLD }), len = path.getTotalLength();
      pts = Array.from({ length: N + 1 }, (_, i) => { const q = path.getPointAtLength(len * i / N); return [q.x, q.y]; });
      let best = 1e9;
      pts.forEach((p, i) => { const d = Math.hypot(p[0] - REVIEW[0], p[1] - REVIEW[1]); if (d < best) { best = d; toReview = i / N; } });
      return pts;
    };
    const along = u => { const p = points(), k = clamp(u) * N, i = Math.min(N - 1, Math.floor(k)); return mix(p[i], p[i + 1], k - i); };
    // step 0: parcels race through the faster Code station, then stop and pile up at Review
    const fill = ms => {
      track.setAttribute("d", OLD);
      put(deploy, [X(790), Y(790)]);
      points();
      tiles.forEach((el, i) => {
        const t = ms - i * 300, ride = clamp(t / 1500), lift = ease(clamp((t - 1500) / 350));
        put(el, lift ? mix(along(toReview), pileAt(i), lift) : along(ride * toReview));
        el.style.opacity = t > 0 ? 1 : 0;
      });
    };
    // step 1: the same track pulls straight, the same nine parcels spread along it, run through Deploy and stack up
    const straighten = ms => {
      const u = ease(clamp(ms / PULL)), p = points();
      track.setAttribute("d", u >= 1 ? `M${LINE_X0} ${LINE_Y} H${LINE_X1}` :
        "M" + p.map((q, i) => mix(q, [LINE_X0 + (LINE_X1 - LINE_X0) * i / N, LINE_Y], u).map(v => v.toFixed(1)).join(" ")).join("L"));
      put(deploy, mix([X(790), Y(790)], [LINE_X1 + 90, LINE_Y], u));
      tiles.forEach((el, i) => {
        el.style.opacity = 1;
        const start = 1380 - i * 140, x = start + Math.max(0, ms - PULL) * .95, end = stackAt(i), away = clamp((x - 1690) / 160);
        put(el, ms < PULL ? mix(pileAt(i), [start, LINE_Y], u) : away ? mix([1690, LINE_Y], end, ease(away)) : [x, LINE_Y]);
      });
    };

    let step = 0;
    const paint = () => {
      slideEl.classList.toggle("is-r", step >= 1);
      slideEl.classList.toggle("is-k", step >= 2);
    };
    const go = (n, jump) => {
      step = n;
      slideEl.classList.toggle(`${P}-still`, !!jump || window.CracktroDeck.reducedMotion());
      paint();
      if (jump && !window.CracktroDeck.reducedMotion()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
    };
    const SAY = [
      "Title: Faster arms on an old line are still the old line. A strip names three stages: 1 Augmentation, 2 Automation, 3 Reconstruction. One orange bar spans the first two. Below, one grey track tangles through four stations, Ticket, Code, Review and Deploy. An orange robot arm, marked faster arm, twitches on Code. Nine parcels race through Code, then stop and pile up above Review, marked waits for a person.",
      "The bar moves to 3 Reconstruction. The same tangled track pulls straight into one clean pink line. The same nine parcels drop onto it, run through Deploy and stack up on the far side; a dotted trace of the old tangle stays behind. The title ends in pink: Rebuild the line.",
      "A verbatim excerpt of the abstract is laid along the line, one phrase per part: “…rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.” Delegation points to a person at the head of the line; machine-to-machine interaction to two agents passing work; continuous monitoring to lamps over the track; auditable constraints to rails with a logged tick for each of the nine parcels. Rothschild et al., 2026, arXiv:2605.29207v2. The full sentence reads: “…the most consequential disruption resides in the third stage where workflows and markets are rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.”",
    ];
    const st = stepper(2, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        const live = !window.CracktroDeck.reducedMotion() && ((via === "next" && k === 1) || (via === "enter" && k === 0));
        act = live ? (k ? "straighten" : "fill") : "";
        from = -1;
        if (k) straighten(live ? 0 : 1e6); else fill(live ? 0 : 1e6);
        if (via === "still") { step = k; slideEl.classList.add(`${P}-still`); paint(); }
        else go(k, via === "enter");
      },
      describe: k => SAY[k],
    });
    return {
      group: "quote",
      notes:
        "What: Rothschild et al. (arXiv:2605.29207v2, 2026) offer three stages: augmentation and automation speed up the pre-AI workflow, and the most consequential disruption is reconstruction, where workflows are rebuilt around delegation, machine-to-machine interaction, continuous monitoring and auditable constraints. The picture is one line: stages 1 and 2 add a faster arm and the parcels pile up at Review; stage 3 pulls the same line straight and the same nine parcels get through. Conceptual picture, no data. The slide shows a verbatim excerpt; the full sentence in the abstract of \"From Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place\" (https://arxiv.org/abs/2605.29207) reads: “…the most consequential disruption resides in the third stage where workflows and markets are rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.”\nWhy: An outside framing before the thesis: a faster arm still feeds the same queue at review; the shift is rebuilding the line, which is what the factory is.\nWhen: Right after the opening example. Point at the pile behind the faster arm, press Next to pull the track straight and let the parcels through, then Next to read the quote along the line.",
      el: root,
      ...st,
      tick(t) {
        now = t;
        if (!act) return;
        if (from < 0) from = now;
        const ms = now - from;
        if (act === "fill") { fill(ms); if (ms > FILL) act = ""; }
        else { straighten(ms); if (ms > PULL + RUN) act = ""; }
      },
    };
  },
});
