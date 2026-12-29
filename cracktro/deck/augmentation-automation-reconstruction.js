// One full-width line, three stages. A hand-held arm (augmentation) and a fixed arm (automation) both feed the old tangled
// track, so nine parcels pile up at Review. Next pulls that same track straight; Review slides onto it and still checks each of
// the same nine parcels before Deploy. The last step hangs the paper's four quoted principles on the line, one after another.
// Conceptual picture, no data.
window.CracktroDeck.slide({
  id: "augmentation-automation-reconstruction",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-aar", LINE_Y = 700, LINE_X0 = 210, LINE_X1 = 1600, TILE = 44;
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
      .${P}.is-k .${P}-ghost { opacity: .6; transition-delay: 0s; }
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
      .${P}-tick { fill: none; stroke: var(--u-canvas); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; opacity: 0; }
      .${P}-rev { opacity: 0; transition: opacity .5s; }
      .${P}.is-r .${P}-rev { opacity: 1; transition-delay: 1.2s; }
      .${P}-part { opacity: 0; transition: opacity .5s calc(var(--n) * 1.1s); }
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
        opacity: 0; transform: translateY(14px); transition: opacity .5s calc(var(--n) * 1.1s), transform .5s calc(var(--n) * 1.1s) cubic-bezier(.2,.9,.2,1); }
      .${P}.is-k .${P}-qc { opacity: 1; transform: none; }
      /* each phrase leads while it arrives, then hands the highlight on; the last one keeps it */
      .${P}-qk { padding: 0 .08em; margin: 0 -.08em; border-radius: 6px; background: var(--u-pink-lt);
        box-decoration-break: clone; -webkit-box-decoration-break: clone; }
      .${P}.is-k .${P}-qc:not(:last-child) .${P}-qk { background: transparent; transition: background-color .5s calc((var(--n) + 1) * 1.1s); }
      .${P}-cite { position: absolute; left: 232px; top: 902px; font: 400 30px/1.2 var(--display); font-style: normal; color: var(--u-ink-2);
        opacity: 0; transition: opacity .5s 4.2s; }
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
      s("rect", { x: cx - 85, y: cy - 38, width: 170, height: 76, rx: 14, class: `${P}-st` }),
      T(cx, cy + 14, `${P}-stt`, label, "middle"));
    const ticks = Array.from({ length: 9 }, () => s("path", { d: "M-11 1 l8 8 15 -17", class: `${P}-tick` }));
    const tiles = ticks.map(tick => s("g", {}, s("rect", { x: -TILE / 2, y: -TILE / 2, width: TILE, height: TILE, rx: 8, class: `${P}-tile` }), tick));
    const track = s("path", { d: OLD, class: `${P}-track` });
    const deploy = station(0, 0, "Deploy");
    const review = s("g", {}, station(0, 0, "Review"),
      s("g", { class: `${P}-rev` }, s("circle", { cx: 0, cy: -106, r: 17, class: `${P}-ink` }), s("path", { d: "M-32 -46 q32 -60 64 0", class: `${P}-ink` })));
    const old = s("g", { class: `${P}-old` },
      station(X(175), Y(650), "Ticket"), station(...CODE, "Code"),
      // augmentation: a person holds the arm over the Ticket station
      s("circle", { cx: 128, cy: 496, r: 25, class: `${P}-ink` }), s("path", { d: "M80 606 q48 -92 96 0", class: `${P}-ink` }),
      s("path", { d: "M160 562 L206 540", class: `${P}-ink` }),
      s("path", { d: "M206 540 L286 510 L312 598", class: `${P}-arm`, style: "stroke-width:18" }),
      s("path", { d: "M312 598 l-22 26 M312 598 l26 22", class: `${P}-arm`, style: "stroke-width:12" }),
      s("circle", { cx: 286, cy: 510, r: 12, class: `${P}-armj` }), s("circle", { cx: 206, cy: 540, r: 12, class: `${P}-armj` }),
      T(X(175), 790, `${P}-big ${P}-orange`, "1 Hand-held arm", "middle"),
      // automation: the arm is bolted onto the Code station; its forearm twitches fast
      s("path", { d: "M825 735 L935 605", class: `${P}-arm` }),
      s("g", { class: `${P}-fore` },
        s("path", { d: "M935 605 L845 530", class: `${P}-arm` }),
        s("path", { d: "M845 530 l-36 -4 M845 530 l-4 36", class: `${P}-arm`, style: "stroke-width:14" })),
      s("circle", { cx: 935, cy: 605, r: 15, class: `${P}-armj` }), s("circle", { cx: 825, cy: 735, r: 15, class: `${P}-armj` }),
      T(CODE[0], 878, `${P}-big ${P}-orange`, "2 Fixed arm", "middle"),
      T(1575, 348, `${P}-big`, "Waits for"), T(1575, 398, `${P}-big`, "a person"));

    const part = (n, ...kids) => s("g", { class: `${P}-part`, style: `--n:${n}` }, ...kids);
    const stem = (x, y) => s("path", { d: `M${x} 556 V${y}`, class: `${P}-stem` });
    const agent = cx => s("g", {}, s("rect", { x: cx - 78, y: LINE_Y - 38, width: 156, height: 76, rx: 38, class: `${P}-ag` }),
      T(cx, LINE_Y + 13, `${P}-agt`, "Agent", "middle"));
    const under = part(2, ...[950, 1035, 1120].map(x => s("path", { d: `M${x} 612 L${x - 42} ${LINE_Y - 8} H${x + 42} Z`, class: `${P}-beam` })));
    const parts = [
      // delegation: a person hands work in at the head of the line
      part(0, stem(140, 604), s("circle", { cx: 140, cy: 640, r: 25, class: `${P}-ink` }), s("path", { d: "M92 742 q48 -92 96 0", class: `${P}-ink` })),
      // machine-to-machine: two agents pass work directly along the line
      part(1, stem(610, 604), agent(500), agent(720), s("path", { d: "M586 632 H634 M596 620 l-12 12 12 12 M624 620 l12 12 -12 12", class: `${P}-pks` })),
      // continuous monitoring: a lamp over every stretch
      part(2, stem(1035, 586), s("path", { d: "M950 588 H1120", class: `${P}-stem` }),
        ...[950, 1035, 1120].map(x => s("circle", { cx: x, cy: 604, r: 15, class: `${P}-lamp` }))),
      // auditable constraints: rails either side of the line, and one logged tick per parcel
      part(3, stem(1246, 648), s("path", { d: `M1182 652 H1310 M1182 748 H1310`, class: `${P}-ink` }),
        s("path", { d: Array.from({ length: 9 }, (_, i) => `M${1182 + i * 16} 772 v26`).join(" "), class: `${P}-pks` })),
    ];

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      T(66, 318, `${P}-stage`, "1 Augmentation"), T(416, 318, `${P}-stage`, "2 Automation"), T(756, 318, `${P}-stage is-3`, "3 Reconstruction"),
      s("rect", { x: 0, y: 336, width: 1, height: 8, class: `${P}-bar` }),
      s("path", { d: OLD, class: `${P}-ghost` }), under, track, old, ...tiles, deploy, review, ...parts);

    const SRC = "https://arxiv.org/abs/2605.29207";
    const qk = text => h("span", { class: `${P}-qk` }, text);
    const col = (n, left, ...kids) => h("span", { class: `${P}-qc`, style: `--n:${n};left:${left}px` }, ...kids);
    const quote = h("blockquote", { class: `${P}-q`, cite: SRC },
      h("p", { class: `${P}-qt` },
        col(0, 66, "“…rebuilt around", h("br"), qk("delegation"), ", "),
        col(1, 440, qk("machine-to-machine"), h("br"), qk("interaction"), ", "),
        col(2, 954, qk("continuous"), h("br"), qk("monitoring"), ", "),
        col(3, 1236, "and ", qk("auditable"), h("br"), qk("constraints"), ".”")),
      h("cite", { class: `${P}-cite` }, h("a", { href: SRC, target: "_blank", rel: "noopener noreferrer",
        "aria-label": "Rothschild et al., 2026, From Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place, arXiv:2605.29207v2, abstract" },
        "Rothschild et al., 2026 · arXiv:2605.29207v2"), " · Applied to delivery by us"));
    const title = h("h2", { class: `u-h ${P}-t` }, "Faster arms on an old line are still the old line. ",
      h("span", { class: "u-em" }, "Rebuild the line."));
    const root = frame(P, eyebrow("A three-stage lens · Rothschild et al., 2026"), title, svg, quote);
    const slideEl = root.firstChild;

    const N = 160, FILL = 4300, PULL = 1500, RUN = 2500, GATE = 1420, DEPLOY = 1617, SPEED = .7;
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
      put(review, REVIEW);
      points();
      tiles.forEach((el, i) => {
        const t = ms - i * 300, ride = clamp(t / 1500), lift = ease(clamp((t - 1500) / 350));
        put(el, lift ? mix(along(toReview), pileAt(i), lift) : along(ride * toReview));
        el.style.opacity = t > 0 ? 1 : 0;
        ticks[i].style.opacity = 0;
      });
    };
    // step 1: the same track pulls straight, Review slides onto it, and the same nine parcels each leave Review ticked, then Deploy
    const straighten = ms => {
      const u = ease(clamp(ms / PULL)), p = points();
      track.setAttribute("d", u >= 1 ? `M${LINE_X0} ${LINE_Y} H${LINE_X1}` :
        "M" + p.map((q, i) => mix(q, [LINE_X0 + (LINE_X1 - LINE_X0) * i / N, LINE_Y], u).map(v => v.toFixed(1)).join(" ")).join("L"));
      put(deploy, mix([X(790), Y(790)], [DEPLOY, LINE_Y], u));
      put(review, mix(REVIEW, [GATE, LINE_Y], u));
      tiles.forEach((el, i) => {
        el.style.opacity = 1;
        const start = 1270 - i * 125, x = start + Math.max(0, ms - PULL) * SPEED, end = stackAt(i), away = clamp((x - 1690) / 160);
        put(el, ms < PULL ? mix(pileAt(i), [start, LINE_Y], u) : away ? mix([1690, LINE_Y], end, ease(away)) : [x, LINE_Y]);
        ticks[i].style.opacity = ms >= PULL && x > GATE ? 1 : 0;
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
      "Title: Faster arms on an old line are still the old line. A strip names three stages: 1 Augmentation, 2 Automation, 3 Reconstruction. One orange bar spans the first two. Below, one grey track tangles through four stations, Ticket, Code, Review and Deploy. At Ticket a person holds an orange arm, marked 1 hand-held arm; at Code the same kind of arm is bolted on, marked 2 fixed arm, and works by itself. Nine parcels race through Code, then stop and pile up above Review, marked waits for a person.",
      "The bar moves to 3 Reconstruction. The same tangled track pulls straight into one clean pink line. Review slides onto it with a person still in place. The same nine parcels pass through Review, each leaves with a tick, then they run through Deploy and stack up on the far side; a dotted trace of the old tangle stays behind. The title ends in pink: Rebuild the line.",
      "A verbatim excerpt of the abstract arrives along the line one phrase at a time; the last phrase stays highlighted: “…rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.” Delegation points to a person at the head of the line; machine-to-machine interaction to two agents passing work; continuous monitoring to lamps over the track; auditable constraints to rails with a logged tick for each of the nine parcels. Review and its person stay on the line and the old tangle stays faintly behind it. Rothschild et al., 2026, arXiv:2605.29207v2. The full sentence reads: “…the most consequential disruption resides in the third stage where workflows and markets are rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.”",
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
        "What: Rothschild et al. (arXiv:2605.29207v2, 2026) offer three stages: augmentation and automation speed up the pre-AI workflow, and the most consequential disruption is reconstruction, where workflows are rebuilt around delegation, machine-to-machine interaction, continuous monitoring and auditable constraints. The picture is one line: stage 1 puts a faster arm in a person's hand, stage 2 bolts it to the line, and either way the parcels pile up at Review; stage 3 pulls the same line straight and the same nine parcels get through. People still review: the Review gate stays on the rebuilt line and every parcel leaves it with a tick. The delivery line is our application; the paper speaks of workflows and markets. Conceptual picture, no data. The slide shows a verbatim excerpt; the full sentence in the abstract of \"From Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place\" (https://arxiv.org/abs/2605.29207) reads: “…the most consequential disruption resides in the third stage where workflows and markets are rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.”\nWhy: An outside framing before the thesis: a faster arm still feeds the same queue at review; the shift is rebuilding the line, which is what the factory is.\nWhen: Right after the opening example. Point at the two arms, then the pile they both feed, press Next to pull the track straight and let the parcels through, then Next to read the quote along the line.",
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
