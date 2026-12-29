// Split frame: a faster arm on the old tangled line (augmentation, automation) vs a rebuilt loop (reconstruction).
// Next pulls a strand out of the old knot, straight, then round into the loop. The last step fades the old line back and
// quotes the paper. Conceptual picture, no data. Work tiles ride the lines on capped CSS motion paths; still() and reduced motion hold a fixed frame.
window.CracktroDeck.slide({
  id: "augmentation-automation-reconstruction",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-aar";
    const OLD = "M70 650 H100 M250 650 C330 650 370 470 300 445 C230 420 210 560 320 575 C400 585 320 720 355 720 " +
      "M505 720 C585 720 575 560 640 545 C720 525 715 640 655 625 C600 610 615 480 685 480 " +
      "M835 480 C905 480 905 640 815 655 C725 670 705 790 715 790 M865 790 H905";
    // one continuous ride through the stations for the work tiles
    const RIDE = "M70 650 H250 C330 650 370 470 300 445 C230 420 210 560 320 575 C400 585 320 720 355 720 H505 " +
      "C585 720 575 560 640 545 C720 525 715 640 655 625 C600 610 615 480 685 480 H835 " +
      "C905 480 905 640 815 655 C725 670 705 790 715 790 H905";
    const LOOP = "M1340 490 H1700 A140 140 0 0 1 1700 770 H1340 A140 140 0 0 1 1340 490 Z",
      // the same loop opened at the bottom, so a straight strand can close into it
      OPEN = "M1520 770 H1340 A140 140 0 0 1 1340 490 H1700 A140 140 0 0 1 1700 770 H1520";
    const CSS = `
      .${P} { --u-accent: var(--u-pink); --u-accent-ink: var(--u-pink-ink); }
      .${P} .${P}-t { font-size: 64px; line-height: 1.08; max-width: 1700px; }
      .${P} .${P}-t .u-em { opacity: 0; transition: opacity .6s .3s; }
      .${P}.is-r .${P}-t .u-em { opacity: 1; }
      .${P}-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .${P}-k { font: 400 22px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; fill: var(--u-ink-3); }
      .${P}-big { font: 400 48px/1 var(--display); letter-spacing: -0.02em; fill: var(--u-ink); }
      .${P}-lab { font: 400 22px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; fill: var(--u-ink-2); }
      .${P}-st { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; }
      .${P}-stt { font: 400 26px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-ink); }
      .${P}-old { fill: none; stroke: var(--u-ink-3); stroke-width: 10; stroke-linecap: round; }
      .${P}-arm { fill: none; stroke: var(--u-orange); stroke-width: 16; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-armj { fill: var(--u-canvas); stroke: var(--u-orange); stroke-width: 4; }
      .${P}-fore { transform-box: view-box; transform-origin: 510px 612px; animation: ${P}-twitch .35s ease-in-out infinite alternate; }
      @keyframes ${P}-twitch { from { transform: rotate(-14deg); } to { transform: rotate(10deg); } }
      .${P}-orange { fill: var(--u-orange-ink); }
      .${P}-tile { fill: var(--u-ink); }
      .${P}-pile { fill: var(--u-ink); stroke: var(--u-canvas); stroke-width: 2; }
      .${P}-rule { stroke: var(--u-rule); stroke-width: 2; }
      .${P}-left { transition: opacity .6s; }
      .${P}-left * { transition: fill .6s, stroke .6s; }
      .${P}.is-k .${P}-left { opacity: .22; }
      .${P}.is-r .${P}-old { stroke: var(--u-muted); }
      .${P}.is-r .${P}-st { stroke: var(--u-ink-3); }
      .${P}.is-r .${P}-pile { fill: var(--u-ink-3); }
      .${P}.is-r .${P}-left text { fill: var(--u-ink-3); }
      .${P}.is-r .${P}-left text.${P}-orange { fill: var(--u-orange-ink); }
      .${P}.is-r .${P}-tile.${P}-ride { fill: var(--u-ink-3); }
      .${P}-right { opacity: 0; transition: opacity .6s; }
      .${P}.is-r .${P}-right { opacity: 1; transition-delay: 1.3s; }
      .${P}-loop { fill: none; stroke: var(--u-ink-3); stroke-width: 10; stroke-linecap: round; stroke-linejoin: round; opacity: 0; }
      .${P}.is-r .${P}-loop { stroke: var(--u-pink); opacity: 1; transition: stroke .6s ease .7s, opacity .1s; }
      .${P}-pk { fill: var(--u-pink); }
      .${P}-pks { fill: none; stroke: var(--u-pink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-ag { fill: var(--u-canvas); stroke: var(--u-pink); stroke-width: 3; }
      .${P}-agt { font: 400 20px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-pink-ink); }
      .${P}-ink { fill: none; stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
      .${P}-inkf { fill: var(--u-ink); }
      .${P}-rail { stroke: var(--u-ink); stroke-width: 3; stroke-linecap: round; }
      .${P}-log { stroke: var(--u-ink-3); stroke-width: 3; stroke-linecap: round; }
      .${P}-tag rect { fill: var(--u-canvas); transition: fill .6s; }
      .${P}-svg text { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; }
      .${P}-tag text { font: 400 22px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; fill: var(--u-pink-ink); }
      .${P}.is-k .${P}-tag rect { fill: var(--u-pink-lt); }
      .${P}.is-k .${P}-tag text { stroke: var(--u-pink-lt); }
      .${P}-ride { offset-rotate: 0deg; animation: ${P}-old 9s cubic-bezier(.3,0,.7,1) infinite; }
      .${P}-ride.${P}-r2 { animation-delay: -3s; } .${P}-ride.${P}-r3 { animation-delay: -6s; }
      @keyframes ${P}-old {
        0% { offset-distance: 0%; } 12% { offset-distance: 22%; } 20% { offset-distance: 40%; }
        70% { offset-distance: 52%; } 100% { offset-distance: 100%; } }
      .${P}-orb { offset-rotate: 0deg; offset-path: path("${LOOP}"); animation: ${P}-loop 8s linear infinite; }
      @keyframes ${P}-loop { from { offset-distance: 0%; } to { offset-distance: 100%; } }
      .${P}-scan { animation: ${P}-scan 2s ease-in-out infinite alternate; }
      @keyframes ${P}-scan { from { opacity: .25; } to { opacity: 1; } }
      .${P}-q { position: absolute; left: 232px; top: 876px; width: 1400px; margin: 0;
        opacity: 0; transform: translateY(16px); transition: opacity .7s, transform .7s cubic-bezier(.2,.9,.2,1); }
      .${P}.is-k .${P}-q { opacity: 1; transform: none; }
      .${P}-qt { margin: 0; text-indent: -.4em; font: 400 42px/1.32 var(--display); letter-spacing: -0.01em;
        font-variation-settings: "wght" 400, "wdth" 100; color: var(--u-ink); }
      .${P}-qk { padding: 0 .06em; margin: 0 -.06em; border-radius: 6px; background: linear-gradient(var(--u-pink-lt), var(--u-pink-lt)) 0 60% / 100% 84% no-repeat;
        box-decoration-break: clone; -webkit-box-decoration-break: clone; }
      .${P}-cite { display: block; margin-top: 12px; font: 400 22px/1.2 var(--mono); letter-spacing: .04em;
        font-style: normal; color: var(--u-ink-3); }
      .${P}-cite a { color: var(--u-ink-3); text-decoration: underline 1px; text-underline-offset: 5px; }
      .${P}-cite a:focus-visible { outline: 3px solid var(--u-pink); outline-offset: 3px; }
      .${P}-still *, .motion-off .${P} *, .still .${P} * { transition: none !important; animation-play-state: paused !important; }
      .${P}-still .${P}-ride, .motion-off .${P} .${P}-ride, .still .${P} .${P}-ride { animation: none !important; offset-distance: var(--rest); }
      .${P}-still .${P}-orb, .motion-off .${P} .${P}-orb, .still .${P} .${P}-orb { animation: none !important; offset-distance: var(--rest); }
      .${P}-still .${P}-scan, .motion-off .${P} .${P}-scan, .still .${P} .${P}-scan { animation: none !important; opacity: 1; }
      .${P}-still .${P}-fore, .motion-off .${P} .${P}-fore, .still .${P} .${P}-fore { animation: none !important; }
      @media (prefers-reduced-motion: reduce) {
        .${P}, .${P} * { transition: none !important; }
        .${P} .${P}-ride, .${P} .${P}-orb { animation: none !important; offset-distance: var(--rest); }
        .${P} .${P}-scan { animation: none !important; opacity: 1; }
        .${P} .${P}-fore { animation: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const T = (x, y, cls, txt, a = "start") => s("text", { x, y, class: cls, "text-anchor": a }, txt);
    const station = (cx, cy, label) => s("g", {},
      s("rect", { x: cx - 75, y: cy - 30, width: 150, height: 60, rx: 10, class: `${P}-st` }),
      T(cx, cy + 9, `${P}-stt`, label, "middle"));
    const tile = (cls, rest) => s("rect", { x: -14, y: -14, width: 28, height: 28, rx: 5, class: cls, style: `--rest:${rest}` });

    // left: the old line, tangled, with one faster arm and a queue at review
    const pile = s("g", {}, ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i =>
      s("rect", { x: 706 + (i % 3) * 38, y: 408 - Math.floor(i / 3) * 34, width: 30, height: 28, rx: 5, class: `${P}-pile` })));
    const rides = [["", "22%"], [` ${P}-r2`, "47%"], [` ${P}-r3`, "82%"]].map(([c, r]) => {
      const t = tile(`${P}-tile ${P}-ride${c}`, r); t.style.offsetPath = `path("${RIDE}")`; return t; });
    const left = s("g", { class: `${P}-left` },
      T(80, 304, `${P}-k`, "Augmentation · Automation"),
      T(80, 378, `${P}-big`, "Speed up the old line"),
      s("path", { d: OLD, class: `${P}-old` }),
      ...rides,
      station(175, 650, "Ticket"), station(430, 720, "Code"), station(760, 480, "Review"), station(790, 790, "Deploy"),
      // the faster arm bolted onto the Code station; its forearm twitches fast
      s("path", { d: "M440 690 L510 612", class: `${P}-arm` }),
      s("g", { class: `${P}-fore` },
        s("path", { d: "M510 612 L456 560", class: `${P}-arm` }),
        s("path", { d: "M456 560 l-24 -4 M456 560 l-4 24", class: `${P}-arm`, style: "stroke-width:9" })),
      s("circle", { cx: 510, cy: 612, r: 11, class: `${P}-armj` }), s("circle", { cx: 440, cy: 690, r: 11, class: `${P}-armj` }),
      T(430, 784, `${P}-lab ${P}-orange`, "faster arm", "middle"),
      pile, T(782, 320, `${P}-lab`, "waits for a person", "middle"),
      T(150, 520, `${P}-lab`, "handoffs", "middle"),
      T(80, 850, `${P}-lab`, "Same stations, same waits, quicker steps"));

    // right: the rebuilt loop, its four mechanisms named in the paper's words
    const tag = (cx, y, label) => { const w = Math.round(label.length * 14.6 + 22); return s("g", { class: `${P}-tag` },
      s("rect", { x: cx - w / 2, y: y - 27, width: w, height: 38, rx: 6 }), T(cx + 1, y, "", label, "middle")); };
    const agent = cx => s("g", {}, s("rect", { x: cx - 50, y: 464, width: 100, height: 52, rx: 26, class: `${P}-ag` }),
      T(cx, 497, `${P}-agt`, "agent", "middle"));
    const orbs = [0, 1, 2, 3].map(i => { const o = tile(`${P}-tile ${P}-orb`, `${i * 25 + 23.7}%`);
      o.style.animationDelay = `${-i * 2}s`; return o; });
    const strand = s("path", { d: LOOP, class: `${P}-loop` });
    const right = s("g", { class: `${P}-right` },
      T(1016, 304, `${P}-k`, "Reconstruction"),
      T(1016, 378, `${P}-big`, "Rebuild the line"),
      ...orbs,
      // machine-to-machine: agents hand work straight to agents along the top of the loop
      agent(1390), agent(1520), agent(1650),
      s("path", { d: "M1443 483 h24 M1573 483 h24 M1467 497 h-24 M1597 497 h-24", class: `${P}-pks` }),
      // delegation: a person hands intent in and steps out of the loop
      s("circle", { cx: 1080, cy: 612, r: 18, class: `${P}-ink` }),
      s("path", { d: "M1048 672 q32 -46 64 0", class: `${P}-ink` }),
      s("path", { d: "M1124 640 H1190 M1178 630 l12 10 -12 10", class: `${P}-pks` }),
      // continuous monitoring: an eye and a pulse inside the loop
      s("path", { d: "M1460 640 q60 -42 120 0 q-60 42 -120 0 Z", class: `${P}-ink` }),
      s("circle", { cx: 1520, cy: 640, r: 13, class: `${P}-inkf` }),
      s("path", { d: "M1290 712 h90 l16 -28 20 52 18 -36 14 12 h110 l16 -24 18 42 16 -20 h80", class: `${P}-pks ${P}-scan` }),
      // auditable constraints: a guardrail under the loop and a ruled log
      s("path", { d: "M1230 800 H1810", class: `${P}-rail` }),
      ...[1250, 1340, 1430, 1520, 1610, 1700, 1790].map(x => s("path", { d: `M${x} 800 v16`, class: `${P}-rail` })),
      s("path", { d: "M1592 832 h90 M1592 845 h70 M1592 858 h82", class: `${P}-log` }),
      tag(1520, 446, "machine-to-machine"),
      tag(1084, 560, "delegation"),
      tag(1520, 584, "continuous monitoring"),
      tag(1400, 850, "auditable constraints"));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("path", { d: "M960 296 V860", class: `${P}-rule` }), left, strand, right);

    const SRC = "https://arxiv.org/abs/2605.29207";
    const qk = text => h("span", { class: `${P}-qk` }, text);
    const quote = h("blockquote", { class: `${P}-q`, cite: SRC },
      h("p", { class: `${P}-qt` },
        "“…rebuilt around ", qk("delegation"), ", ", qk("machine-to-machine interaction"), ",", h("br"),
        qk("continuous monitoring"), ", and ", qk("auditable constraints"), ".”"),
      h("cite", { class: `${P}-cite` }, h("a", { href: SRC, target: "_blank", rel: "noopener noreferrer",
        "aria-label": "Rothschild et al., 2026, From Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place, arXiv:2605.29207v2, abstract" },
        "Rothschild et al., 2026 · arXiv:2605.29207v2")));
    const title = h("h2", { class: `u-h ${P}-t` }, "Faster arms on an old line are still the old line. ",
      h("span", { class: "u-em" }, "Rebuild the line."));
    const root = frame(P, eyebrow("A three-stage lens · Rothschild et al., 2026"), title, svg, quote);
    const slideEl = root.firstChild;

    // The strand: sampled points of the old line, pulled straight across, then bent round into the loop.
    const N = 120, PULL = 1500;
    const sample = d => {
      const path = s("path", { d }), len = path.getTotalLength();
      return Array.from({ length: N + 1 }, (_, i) => { const q = path.getPointAtLength(len * i / N); return [q.x, q.y]; });
    };
    let shapes = null, now = 0, pulled = -1;
    const ease = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    const pull = u => {
      if (u >= 1) { strand.setAttribute("d", LOOP); return; }
      shapes ||= [sample(RIDE), Array.from({ length: N + 1 }, (_, i) => [1010 + 850 * i / N, 630]), sample(OPEN)];
      const k = u < .5 ? 0 : 1, e = ease(k ? u * 2 - 1 : u * 2), a = shapes[k], b = shapes[k + 1];
      strand.setAttribute("d", "M" + a.map(([x, y], i) => `${(x + (b[i][0] - x) * e).toFixed(1)} ${(y + (b[i][1] - y) * e).toFixed(1)}`).join("L"));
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
      "Title: Faster arms on an old line are still the old line. Left half, labelled Augmentation · Automation, Speed up the old line: a grey line tangles through four stations, Ticket, Code, Review and Deploy. An orange robot arm marked faster arm twitches on Code; work tiles zip through Code, then stall in a pile above Review marked waits for a person. Footer: same stations, same waits, quicker steps.",
      "A strand lifts out of the old knot, pulls straight and closes into a clean pink loop on the right half, labelled Reconstruction, Rebuild the line: a loop where tiles circulate evenly. Three agents pass work to each other along the top, tagged machine-to-machine; a person outside hands intent in, tagged delegation; an eye and a pulse line sit inside, tagged continuous monitoring; a guardrail and a ruled log run under it, tagged auditable constraints. The old line dims and the title ends in pink: Rebuild the line.",
      "The old line fades back. A verbatim excerpt of the abstract rises along the bottom: “…rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.” Rothschild et al., 2026, arXiv:2605.29207v2. The four phrases are highlighted in pink, and the matching four tags on the loop highlight with them. The full sentence reads: “…the most consequential disruption resides in the third stage where workflows and markets are rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.”",
    ];
    const st = stepper(2, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        const live = via === "next" && k === 1 && !window.CracktroDeck.reducedMotion();
        pulled = live ? now : -1;
        pull(live ? 0 : 1);
        if (via === "still") { step = k; slideEl.classList.add(`${P}-still`); paint(); }
        else go(k, via === "enter");
      },
      describe: k => SAY[k],
    });
    return {
      group: "quote",
      notes:
        "What: Rothschild et al. (arXiv:2605.29207v2, 2026) offer three stages: augmentation and automation speed up the pre-AI workflow, and the most consequential disruption is reconstruction, where workflows are rebuilt around delegation, machine-to-machine interaction, continuous monitoring and auditable constraints. Left: a faster arm on a tangled old line; right: the rebuilt loop. Conceptual picture, no data. The slide shows a verbatim excerpt; the full sentence in the abstract of \"From Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place\" (https://arxiv.org/abs/2605.29207) reads: “…the most consequential disruption resides in the third stage where workflows and markets are rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.”\nWhy: An outside framing before the thesis: a faster arm still feeds the same queue at review; the shift is rebuilding the line, which is what the factory is.\nWhen: Right after the title. Point at the pile behind the faster arm, press Next to pull the knot straight into the loop and name its four tags, then Next for the quote that names them.",
      el: root,
      ...st,
      tick(t) {
        now = t;
        if (pulled < 0) return;
        const u = (t - pulled) / PULL;
        pull(u);
        if (u >= 1) pulled = -1;
      },
    };
  },
});
