window.CracktroDeck.slide({
  id: "title",
  scope: true,
  build: ({ h, s, resetIndex, letters }) => {
    const BAND = { x: 64, y: 528, w: 1792, h: 472 };
    const tileWidth = BAND.h * 310 / 451;
    const graphicHeight = tileWidth / 2;
    // These are the two SVG forms used by the official Universe hero tessellation.
    const tileShapes = [
      "M453.32 453.297H841.977C841.026 433.828 837.558 418.62 824.435 403.865C809.635 387.207 790.619 373.109 781.825 351.963C754.695 286.642 826.293 244.713 867.566 210.307C890.594 191.11 884.587 163.096 884.587 163.096C884.587 163.096 911.083 136.057 905.96 117.291C900.838 98.5242 883.771 108.769 883.771 108.769C883.771 108.769 833.433 151.424 792.908 151.424C792.908 151.424 732.778 0 606.49 0H453.32V453.297Z",
      "M906.579 241.403C906.579 209.831 892.005 190.475 873.828 176.695C877.409 173.907 879.517 169.329 878.814 164.298C877.998 158.541 873.284 153.894 867.55 153.146C859.753 152.149 853.09 158.019 852.704 165.567C846.063 163.187 840.261 162.031 836.454 161.646C834.822 161.487 833.439 160.445 832.804 158.903C825.144 140.295 774.805 27.3792 680.565 27.3792C638.227 27.3792 619.845 30.9149 590.562 40.7968C589.407 41.1821 588.092 41.5674 587.027 41.0007L582.584 35.5158C565.518 14.4828 544.802 0 496.503 0H453.281V453.297C453.281 453.297 637.501 453.297 692.962 453.297C885.795 393.553 906.579 282.359 906.579 241.403Z",
    ];
    const colors = [
      "#bba00a", "#5fed83", "#583af7", "#c05200", "#f73678", "#ae85ff",
      "#180e27", "#bba00a", "#5fed83", "#583af7", "#c05200",
    ];
    const offsets = [241, 203, 165, 127, 89, 51, 13, -25, -63, -101, -139];
    const tiles = offsets.map((offset, index) => {
      const path = tileShapes[index % tileShapes.length];
      const color = colors[index];
      const graphics = [
        [0, BAND.h - 2.98 * graphicHeight],
        [0.35 * tileWidth, BAND.h - 1.99 * graphicHeight],
        [0.7 * tileWidth, BAND.h - graphicHeight],
      ];
      return s("g", {
        class: "s-title-tile",
        transform: `translate(${BAND.x + offset * tileWidth / 100} ${BAND.y})`,
        style: `color: ${color}`,
      }, graphics.map(([x, y]) => s("svg", {
        x, y, width: tileWidth, height: graphicHeight, viewBox: "0 0 907 454",
        "aria-hidden": "true", focusable: "false",
      }, s("rect", { width: 454, height: 453.297, fill: "currentColor" }),
      s("path", { d: path, fill: "currentColor" }))));
    });
    const monaSize = BAND.h * 1.7;
    const mona = s("image", {
      class: "s-title-mona",
      href: "./assets/universe-mona.webp",
      x: BAND.x + BAND.w * 0.67 - monaSize / 2,
      y: BAND.y + BAND.h / 2 - monaSize / 2,
      width: monaSize,
      height: monaSize,
      "aria-hidden": "true",
    });
    const rule = (x1, y1, x2, y2) => s("line", { class: "s-title-rule", x1, y1, x2, y2 });
    const art = s("svg", { class: "s-title-art", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, s("clipPath", { id: "s-title-clip" }, s("rect", { x: BAND.x, y: BAND.y, width: BAND.w, height: BAND.h }))),
      s("g", { "clip-path": "url(#s-title-clip)" },
        s("rect", { class: "s-title-band", x: BAND.x, y: BAND.y, width: BAND.w, height: BAND.h }),
        mona,
        s("g", { class: "s-title-pattern" }, tiles)),
      rule(0, 72, 1920, 72), rule(0, BAND.y, 1920, BAND.y), rule(0, BAND.y + BAND.h, 1920, BAND.y + BAND.h),
      rule(BAND.x, 0, BAND.x, 1080), rule(BAND.x + BAND.w, 0, BAND.x + BAND.w, 1080),
      rule(960, 0, 960, 72), rule(960, BAND.y + BAND.h, 960, 1080));
    resetIndex();
    const word2 = letters("mindset");
    word2.append(h("span", { class: "ch s-title-dot", "--i": 17 }, "."));
    const titleEl = h("section", { class: "slide s-title" },
      art,
      h("p", { class: "s-title-kicker" }, "GitHub Universe 2026"),
      h("h1", { class: "s-title-h" }, letters("The factory"), " ", word2),
      h("p", { class: "s-title-sub" }, "GitHub Agentic", h("br"), "Workflows"),
      h("p", { class: "s-title-cue" }, "Press → to start"));
    return {
      group: "intro",
      notes: "What: The talk's title, The factory mindset, told through GitHub Agentic Workflows.\nWhy: Name the idea first; the official GitHub Universe 2026 hero artwork anchors the talk in the event.\nWhen: Let the wordmark settle, the artwork sweep in and Mona arrive, then press → to start.\nSource: https://githubuniverse.com/",
      el: titleEl,
      enter() { titleEl.classList.toggle("s-title-still", window.CracktroDeck.reducedMotion()); },
      still() { titleEl.classList.add("s-title-still"); },
    };
  },
});
