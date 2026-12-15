window.CracktroDeck.slide({
  id: "augmentation-automation-reconstruction",
  scope: true,
  build: ({ h, stepper, how, eyebrow, frame }) => {
    const P = "s-aar";
    const CSS = `
      .${P} { --u-accent: var(--u-pink); --u-accent-ink: var(--u-pink-ink); }
      .${P} .${P}-t { font-size: 64px; line-height: 1.08; }
      .${P} .${P}-t .u-em, .${P}-spine .${P}-c2 { opacity: 0; transition: opacity .6s .2s, color .6s, border-color .6s; }
      .${P}.is-q .${P}-t .u-em, .${P}.is-q .${P}-spine .${P}-c2 { opacity: 1; }
      .${P}.is-q .${P}-t .u-em { color: var(--u-pink-ink); }
      .${P}-spine { position: absolute; left: var(--u-mx); top: 288px; display: grid;
        grid-template-columns: repeat(3, auto); column-gap: 64px; row-gap: 20px; justify-content: start; }
      .${P}-spine .${P}-h { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; margin: 0;
        font: 400 72px/1 var(--display); font-variation-settings: "wght" 400, "wdth" var(--u-dwdth); letter-spacing: -0.035em; }
      .${P}-w3, .${P}-spine .${P}-c2 { margin-left: 72px; }
      .${P}-w { white-space: nowrap; color: var(--u-ink); transition: color .6s; }
      .${P}-w::before { content: attr(data-n) / ""; display: block; margin-bottom: 16px; font: 400 20px/1 var(--mono); letter-spacing: .14em; color: var(--u-ink-3); }
      .${P}-br { box-sizing: border-box; height: 16px; border: var(--u-stroke) solid var(--u-ink-3); border-top: 0; transition: border-color .6s; }
      .${P}-bl { margin: 0; font: 400 20px/1.2 var(--mono); letter-spacing: .12em; text-transform: uppercase;
        color: var(--u-ink-3); transition: color .6s; }
      .${P}-c1 { grid-column: 1 / 3; } .${P}-c2 { grid-column: 3; }
      .${P}.is-q .${P}-w { color: var(--u-ink-3); }
      .${P}.is-q .${P}-w3, .${P}.is-q .${P}-bl.${P}-c2, .${P}-third { color: var(--u-pink-ink); }
      .${P}.is-q .${P}-br.${P}-c2 { border-color: var(--u-pink); }
      .${P}-q { position: absolute; left: var(--u-mx); top: 520px; width: 1640px; margin: 0;
        opacity: 0; transform: translateY(16px); transition: opacity .7s, transform .7s cubic-bezier(.2,.9,.2,1); }
      .${P}.is-k .${P}-q { opacity: 1; transform: none; }
      .${P}-qt { margin: 0; text-indent: -.4em; font: 400 60px/1.22 var(--display); letter-spacing: -0.015em;
        font-variation-settings: "wght" 400, "wdth" 100; color: var(--u-ink); }
      .${P}-qk { padding: 0 .06em; margin: 0 -.06em; border-radius: 6px; background-color: var(--u-pink-lt);
        box-decoration-break: clone; -webkit-box-decoration-break: clone; }
      .${P}-cite { display: block; margin-top: 36px; font: 400 22px/1.5 var(--mono); letter-spacing: .04em;
        font-style: normal; color: var(--u-ink-3); }
      .${P}-cite a { display: block; color: var(--u-ink-3); text-decoration: underline 1px; text-underline-offset: 5px; }
      .${P}-cite a:focus-visible { outline: 3px solid var(--u-pink); outline-offset: 3px; }
      .${P}-still, .${P}-still *, .motion-off .${P} * { transition: none !important; }
      @media (prefers-reduced-motion: reduce) { .${P}, .${P} * { transition: none !important; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const SRC = "https://arxiv.org/abs/2605.29207";
    const words = ["Augmentation.", "Automation.", "Reconstruction."].map((w, i) =>
      h("span", { class: `${P}-w ${P}-w${i + 1}`, "data-n": `0${i + 1}` }, w));
    const spine = h("div", { class: `${P}-spine` },
      h("p", { class: `${P}-h` }, words[0], " ", words[1], " ", words[2]),
      h("i", { class: `${P}-br ${P}-c1`, "aria-hidden": "true" }), h("i", { class: `${P}-br ${P}-c2`, "aria-hidden": "true" }),
      h("p", { class: `${P}-bl ${P}-c1` }, "Accelerate the pre-AI workflow"), h("p", { class: `${P}-bl ${P}-c2` }, "Rebuild it"));
    const qk = text => h("span", { class: `${P}-qk` }, text);
    const quote = h("blockquote", { class: `${P}-q`, cite: SRC },
      h("p", { class: `${P}-qt` },
        "“…the most consequential disruption resides in ", h("span", { class: `${P}-third` }, "the third stage"),
        " where workflows and markets are rebuilt around ", qk("delegation"), ", ", qk("machine-to-machine interaction"),
        ", ", qk("continuous monitoring"), ", and ", qk("auditable constraints"), ".”"),
      h("cite", { class: `${P}-cite` }, "Rothschild et al., 2026 · arXiv:2605.29207v2 · abstract",
        h("a", { href: SRC, target: "_blank", rel: "noopener noreferrer" },
          "From Augmentation to Reconstruction: Guiding the AI Disruption to the Good Place")));
    const title = h("h2", { class: `u-h ${P}-t` }, "Don’t speed up the old line. ", h("span", { class: "u-em" }, "Rebuild it."));
    const root = frame(P, eyebrow("A three-stage lens · Rothschild et al., 2026"), title, spine, quote);
    const slideEl = root.firstChild;

    let step = 0;
    const paint = () => {
      slideEl.classList.toggle("is-q", step >= 1);
      slideEl.classList.toggle("is-k", step >= 2);
    };
    const go = (n, jump) => {
      step = n;
      slideEl.classList.toggle(`${P}-still`, !!jump || window.CracktroDeck.reducedMotion());
      paint();
      if (jump && !window.CracktroDeck.reducedMotion()) { void slideEl.offsetWidth; slideEl.classList.remove(`${P}-still`); }
    };
    const SAY = [
      "Don’t speed up the old line. A three-stage lens from Rothschild et al., 2026: Augmentation, Automation, Reconstruction. A bracket under the first two reads: accelerate the pre-AI workflow.",
      "Augmentation and Automation fade; Reconstruction turns pink, the title ends “Rebuild it.” and a bracket under the third reads: rebuild it.",
      "The quote appears: “…the most consequential disruption resides in the third stage where workflows and markets are rebuilt around delegation, machine-to-machine interaction, continuous monitoring, and auditable constraints.” Rothschild et al., 2026, arXiv:2605.29207v2. “The third stage” is pink and four phrases are marked: delegation, machine-to-machine interaction, continuous monitoring and auditable constraints.",
    ];
    const st = stepper(2, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        if (via === "still") { step = k; slideEl.classList.add(`${P}-still`); paint(); }
        else go(k, via === "enter");
      },
      describe: k => SAY[k],
    });
    return {
      group: "quote",
      notes:
        "What: Rothschild et al. (arXiv:2605.29207v2, 2026) offer three stages, augmentation, automation and reconstruction; the first two accelerate the pre-AI workflow, and the most consequential disruption is the third, where workflows are rebuilt.\nWhy: An outside, economic framing before the thesis: speeding up the old workflow is not the shift; rebuilding it around delegation, monitoring and auditable constraints is. The quote is verbatim from the abstract.\nWhen: Right after the title; name the three words, land “Rebuild it”, then use CI/CD to ground the automation stage before making the case for rebuilding the line.",
      el: root,
      ...st,
    };
  },
});
