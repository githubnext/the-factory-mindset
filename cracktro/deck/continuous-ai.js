window.CracktroDeck.slide({
  id: "continuous-ai",
  scope: true,
  css: `
    .ca-line .u-h { font-size: 88px; }
    .ca-art { position: absolute; inset: 0; width: 1920px; height: 1080px;
      fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
    .ca-solid { fill: var(--u-ink); stroke: none; }
    .ca-ghost { fill: none; stroke: var(--u-blue); stroke-dasharray: 10 10; }
    .ca-label { position: absolute; top: 348px; width: 320px; margin: 0 0 0 -160px;
      text-align: center; font: 400 46px/1 var(--display); letter-spacing: -.02em; }
    .ca-new { color: var(--u-pink-ink); }
    .ca-work rect { fill: var(--u-pink-lt); stroke: var(--u-pink); }
    .ca-work text { font: 600 38px/1 var(--sans); text-anchor: middle; }
    .ca-beat { position: absolute; inset: 874px 0 auto; margin: 0;
      text-align: center; font: 400 60px/1.2 var(--display); letter-spacing: -.025em; }
    .ca-press, .ca-proposal { opacity: 0; }
    .ca-reason .ca-press, .ca-reason .ca-proposal { opacity: 1; }
    .ca-reason .ca-ghost, .ca-reason .ca-goal { opacity: 0; }
    .ca-review .ca-work { transform: translateX(370px); }
    @media (prefers-reduced-motion: no-preference) {
      .ca-play .ca-press, .ca-play .ca-ghost { transition: opacity .2s; }
      .ca-play:not(.ca-review) .ca-stamp { animation: ca-stamp .6s .2s ease-in-out; }
      @keyframes ca-stamp { 45%, 55% { transform: translateY(18px); } }
      .ca-play .ca-work text { transition: opacity .12s .44s; }
      .ca-play .ca-work { transition: transform .8s ease-in-out; }
      .motion-off .ca-play *, .still .ca-play * { transition: none; animation: none; }
    }
  `,
  build: ({ h, s, frame, eyebrow, stepper }) => {
    const D = window.CracktroDeck;
    const stations = [["Build", 360], ["Test", 600], ["Deploy", 840], ["Reasoning", 1230], ["Review", 1600]];
    const press = ([, x], i) => s("g", { transform: `translate(${x} 420)` },
      i >= 3 ? s("g", { class: "ca-ghost" },
        s("path", { d: "M-86 274V10H86V274" }),
        s("rect", { x: -38, y: 66, width: 76, height: 50, rx: 6 })) : null,
      s("g", { class: i >= 3 ? "ca-press" : "" },
        s("path", { d: "M-66 274V18H-54V274ZM54 274V18H66V274ZM0 18V94" }),
        s("rect", { x: -76, width: 152, height: 18, rx: 4 }),
        s("g", { class: i === 3 ? "ca-stamp" : "" },
          s("path", { d: "M0 70V90" }),
          s("rect", { x: -36, y: 90, width: 72, height: 50, rx: 6 }),
          s("rect", { class: "ca-solid", x: -24, y: 140, width: 48, height: 8, rx: 3 }))));
    const art = s("svg", { class: "ca-art", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("path", { d: "M150 820H1770" }),
      [220, 720, 1170, 1700].map(x => s("rect", { class: "ca-solid", x: x - 7, y: 722, width: 14, height: 98 })),
      stations.map(press),
      s("rect", { x: 150, y: 694, width: 1620, height: 28, rx: 14 }),
      s("path", { d: "M170 708H1750", "stroke-dasharray": "14 10" }),
      s("g", { class: "ca-work" },
        s("rect", { x: 1120, y: 588, width: 220, height: 104, rx: 7 }),
        s("text", { class: "ca-solid ca-goal", x: 1230, y: 653 }, "Goal"),
        s("text", { class: "ca-solid ca-proposal", x: 1230, y: 653 }, "Proposal")));
    const beats = [
      "CI/CD runs the steps we write.",
      "We set the goal. The agent proposes how.",
      "The agent can be wrong. We decide.",
    ];
    const beat = h("p", { class: "ca-beat" }, beats[0]);
    const root = frame("u-process ca-line", eyebrow("CI/CD → CA · Continuous AI"),
      h("h2", { class: "u-h" }, "Reasoning enters the production line."), art,
      stations.map(([name, x], i) => h("p", { class: i >= 3 ? "ca-label ca-new" : "ca-label", style: { left: `${x}px` } }, name)),
      beat);
    const scene = root.firstChild;
    let until = 0;
    return {
      group: "process",
      el: root,
      notes: "What: CI/CD runs the steps we wrote. Figuring them out was still on our backs.\nWhy: With Continuous AI, we hand an agent a goal. It weighs the context and proposes what to do. It can miss something we know.\nWhen: Advance to stamp the proposal. Advance again and let it stop. We decide. How do we keep a wrong call from doing damage?",
      ...stepper(2, {
        el: scene,
        onStep(k, n, o) {
          const animate = k > 0 && o.direction > 0 && !o.instant && !D.reducedMotion();
          scene.classList.toggle("ca-play", animate);
          scene.classList.toggle("ca-reason", k > 0);
          scene.classList.toggle("ca-review", k === 2);
          beat.textContent = beats[k];
          until = D.now() + (animate ? 800 : 0);
        },
        describe: k => [
          "Beyond Build, Test and Deploy, a pink box marked Goal waits under the outline of Reasoning.",
          "The Reasoning press stamps the same pink box. Its label changes from Goal to Proposal.",
          "The proposal moves one station and stops at Review.",
        ][k] + " " + beats[k],
      }),
      remaining: () => D.reducedMotion() ? 0 : Math.max(0, until - D.now()),
    };
  },
});
