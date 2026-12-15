window.CracktroDeck.slide({
  id: "title",
  scope: true,
  build: ({ h, s, resetIndex, letters }) => {
    const BAND = { x: 64, y: 528, w: 1792, h: 472 };
    const CRITTER = "M0 180C0 84 52 12 132 12C188 12 222 52 224 96C240 101 244 123 228 131C220 162 190 180 150 180Z";
    const critter = (x, y, k, cls, body = 0) => s("g", { class: cls, transform: `translate(${x} ${y})${k === 1 ? "" : ` scale(${k})`}` },
      body ? s("rect", { x: 0, y: 150, width: 200, height: body }) : null,
      s("path", { d: CRITTER }), s("circle", { cx: 150, cy: 10, r: 12 }), s("rect", { x: 146, y: 10, width: 8, height: 12 }));
    const rows = [];
    for (let r = 0; r < 3; r++) {
      const tiles = [];
      const x0 = BAND.x - 150 - (r % 2) * 90;
      const last = Math.floor((1470 - x0 - 244) / 172);
      for (let c = last; c >= 0; c--) {
        tiles.push(critter(x0 + c * 172, BAND.y - 24 + r * 160, 1, `s-title-k${((c + 2 * r) % 9) + 1}`, c === last ? 0 : 120));
      }
      rows.push(s("g", { class: "s-title-row", "--d": r * 120 }, tiles));
    }
    const face = s("g", { class: "s-title-face" },
      critter(1188, BAND.y - 34, 2.7, "s-title-body"),
      s("path", { class: "s-title-plate", d: "M1586 640C1660 612 1752 650 1772 742C1800 760 1812 800 1782 822C1764 912 1694 968 1616 964C1546 960 1500 906 1500 820C1500 734 1530 662 1586 640Z" }),
      s("ellipse", { class: "s-title-white", cx: 1640, cy: 752, rx: 52, ry: 66 }),
      s("ellipse", { class: "s-title-body", cx: 1658, cy: 762, rx: 32, ry: 46 }),
      s("circle", { class: "s-title-white", cx: 1670, cy: 740, r: 12 }),
      s("circle", { class: "s-title-cheek", cx: 1690, cy: 866, r: 22 }),
      s("path", { class: "s-title-smile", d: "M1726 880Q1752 896 1774 872" }));
    const rule = (x1, y1, x2, y2) => s("line", { class: "s-title-rule", x1, y1, x2, y2 });
    const art = s("svg", { class: "s-title-art", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, s("clipPath", { id: "s-title-clip" }, s("rect", { x: BAND.x, y: BAND.y, width: BAND.w, height: BAND.h }))),
      s("g", { "clip-path": "url(#s-title-clip)" }, face, rows),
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
      notes: "What: The talk's title, The factory mindset, told through GitHub Agentic Workflows.\nWhy: Name the idea first; rows of the same critter, built in every colour like units off a line, end in one face: a process that makes things, with someone behind it.\nWhen: Let the band slide in and the wordmark settle, then press → to start.",
      el: titleEl,
      enter() { titleEl.classList.toggle("s-title-still", window.CracktroDeck.reducedMotion()); },
      still() { titleEl.classList.add("s-title-still"); },
    };
  },
});
