// Title: the githubuniverse.com 2026 hero, replayed on the deck clock with the site's GSAP timings and easings.
// Wordmark: each letter gets the UNIVERSE'26 logo entrance (a green bar flashes up at its left edge, then the letter
// scales in from half size) and the full stop rises in like the logo's "26". Hero: the site's ducky/Mona tessellation
// streams in from the left at staggered speeds while the official Mona profile glides in behind it.
window.CracktroDeck.slide({
  id: "title",
  scope: true,
  build: ({ h, s, resetIndex, letters }) => {
    // ---------- GSAP easings and a minimal tween track ----------
    const expo = p => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
    // `init` until the first tween; each tween eases from the previous value to `to`, in time order (GSAP `to`).
    const track = (t, init, tweens) => {
      let v = init;
      for (const [start, dur, to] of tweens) {
        if (t < start) break;
        v = t >= start + dur ? to : v + (to - v) * expo((t - start) / dur);
      }
      return v;
    };

    // ---------- hero: the site's PostDay1Hero tessellation with Mona behind 11 tiles ----------
    const BAND = { x: 64, y: 528, w: 1792, h: 472 };
    const VW = BAND.w / 100;
    const tileScaleX = BAND.w / (BAND.h * 3.2);
    const tileW = BAND.h * 310 / 451, gH = BAND.h * 1.03 / 3, gW = gH * 907 / 454;
    const SHAPE = {
      ducky: "M453.32 453.297H841.977C841.026 433.828 837.558 418.62 824.435 403.865C809.635 387.207 790.619 373.109 781.825 351.963C754.695 286.642 826.293 244.713 867.566 210.307C890.594 191.11 884.587 163.096 884.587 163.096C884.587 163.096 911.083 136.057 905.96 117.291C900.838 98.5242 883.771 108.769 883.771 108.769C883.771 108.769 833.433 151.424 792.908 151.424C792.908 151.424 732.778 0 606.49 0H453.32V453.297Z",
      mona: "M906.579 241.403C906.579 209.831 892.005 190.475 873.828 176.695C877.409 173.907 879.517 169.329 878.814 164.298C877.998 158.541 873.284 153.894 867.55 153.146C859.753 152.149 853.09 158.019 852.704 165.567C846.063 163.187 840.261 162.031 836.454 161.646C834.822 161.487 833.439 160.445 832.804 158.903C825.144 140.295 774.805 27.3792 680.565 27.3792C638.227 27.3792 619.845 30.9149 590.562 40.7968C589.407 41.1821 588.092 41.5674 587.027 41.0007L582.584 35.5158C565.518 14.4828 544.802 0 496.503 0H453.281V453.297C453.281 453.297 637.501 453.297 692.962 453.297C885.795 393.553 906.579 282.359 906.579 241.403Z",
    };
    const D = "ducky", M = "mona";
    // [characters top to bottom, colour, x offset in % of a tile's width], left to right as the site staggers them;
    // drawn right to left, as on the site, so each tile's critter head overlaps its right-hand neighbour.
    const TILES = [
      [[D, D, D], "#c05200", -139], [[M, M, M], "#583af7", -101], [[D, M, D], "#5fed83", -63], [[M, M, M], "#bba00a", -25],
      [[D, D, D], "#180e27", 13], [[M, M, M], "#ae85ff", 51], [[D, D, D], "#f73678", 89], [[M, M, M], "#c05200", 127],
      [[D, M, D], "#583af7", 165], [[M, M, M], "#5fed83", 203], [[D, D, D], "#bba00a", 241],
    ];
    const SLOT = [[0, -1.98], [0.35, -0.99], [0.7, 0]];
    const tileEls = TILES.map(([chars, color]) => s("g", { fill: color },
      chars.map((c, k) => s("svg", {
        x: SLOT[k][0] * gW, y: BAND.h - gH + SLOT[k][1] * gH, width: gW, height: gH, viewBox: "0 0 907 454", overflow: "visible",
      }, s("rect", { width: 454, height: 453.297 }), s("path", { d: SHAPE[c] })))));
    const monaSize = BAND.h * 1.8;
    const mona = s("image", {
      href: "./assets/universe-mona.webp", width: monaSize, height: monaSize,
      x: BAND.w * 0.786 - monaSize / 2, y: (BAND.h - monaSize) / 2,
    });
    const drawHero = t => {
      const common = track(t, -10, [[0, 3, 0]]);
      tileEls.forEach((el, i) => {
        const run = track(t, -20 * i - 20, [[0, 1.5 + 0.1 * i, 0]]);
        el.setAttribute("transform", `translate(${TILES[i][2] * tileW / 100 + (run + common) * VW / tileScaleX} 0)`);
      });
      mona.setAttribute("transform", `translate(${track(t, -100, [[0.6, 2.25, 0]]) * VW} 0)`);
    };

    const rule = (x1, y1, x2, y2) => s("line", { class: "s-title-rule", x1, y1, x2, y2 });
    const art = s("svg", { class: "s-title-art", viewBox: "0 0 1920 1080", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, s("clipPath", { id: "s-title-clip" }, s("rect", { width: BAND.w, height: BAND.h }))),
      s("g", { transform: `translate(${BAND.x} ${BAND.y})`, "clip-path": "url(#s-title-clip)" },
        s("rect", { class: "s-title-band", width: BAND.w, height: BAND.h }), mona,
        s("g", { transform: `scale(${tileScaleX} 1)` }, [...tileEls].reverse())),
      rule(0, 72, 1920, 72), rule(0, BAND.y, 1920, BAND.y), rule(0, BAND.y + BAND.h, 1920, BAND.y + BAND.h),
      rule(BAND.x, 0, BAND.x, 1080), rule(BAND.x + BAND.w, 0, BAND.x + BAND.w, 1080),
      rule(960, 0, 960, 72), rule(960, BAND.y + BAND.h, 960, 1080));

    // ---------- wordmark: the UNIVERSE'26 logo entrance, letter by letter ----------
    resetIndex();
    const word2 = letters("mindset");
    const dot = h("span", { class: "s-title-g" }, ".");
    word2.append(h("span", { class: "ch s-title-dot" }, dot));
    const heading = h("h1", { class: "s-title-h" }, letters("The factory"), " ", word2);
    // Each letter becomes a green bar plus a glyph, so the glyph can scale while the bar keeps its own transform.
    const parts = [...heading.querySelectorAll(".ch:not(.s-title-dot)")].map(el => {
      const bar = h("i", { class: "s-title-bar", "aria-hidden": "true" });
      const glyph = h("span", { class: "s-title-g" }, el.textContent);
      el.replaceChildren(bar, glyph);
      return [bar, glyph];
    });
    const vis = (el, on) => { el.style.visibility = on ? "visible" : "hidden"; };
    const drawWord = t => {
      parts.forEach(([bar, glyph], i) => {
        const at = 0.075 * i;
        vis(bar, t >= at && t < at + 0.2);
        bar.style.transform = `scaleY(${track(t, 0.1, [[at, 0.2, 1]])})`;
        vis(glyph, t >= at + 0.2);
        glyph.style.transform = `scale(${track(t, 0.5, [[at + 0.2, 0.7, 1]])})`;
      });
      const at = 0.075 * parts.length + 0.2;
      vis(dot, t >= at);
      dot.style.transform = `translateY(${track(t, 100, [[at, 1, 0]])}%)`;
    };

    const titleEl = h("section", { class: "slide s-title" },
      art,
      h("p", { class: "s-title-kicker" }, "GitHub Agentic Workflows"),
      heading,
      h("p", { class: "s-title-cue" }, "Press → to start"));

    const END = 3.2;
    let t0 = 0, now = 0, done = true;
    const draw = sec => { drawWord(sec); drawHero(sec); };
    const finish = () => { done = true; draw(Infinity); };
    return {
      group: "intro",
      notes: "What: The talk's title, The factory mindset, told through GitHub Agentic Workflows.\nWhy: Name the idea first; the GitHub Universe 2026 hero, with its tessellation, Mona profile and wordmark entrance, anchors the talk in the event.\nWhen: Let the letters assemble and Mona glide in behind the tiles (about three seconds), then press → to start.\nSource: https://githubuniverse.com/",
      el: titleEl,
      enter() {
        const still = window.CracktroDeck.reducedMotion();
        titleEl.classList.toggle("s-title-still", still);
        if (still) return finish();
        t0 = now = window.CracktroDeck.now();
        done = false;
        draw(0);
      },
      tick(t) {
        now = t;
        if (done) return;
        const sec = (now - t0) / 1000;
        if (sec >= END) finish(); else draw(sec);
      },
      remaining() { return done ? 0 : Math.max(0, END * 1000 - (now - t0)); },
      still() { titleEl.classList.add("s-title-still"); finish(); },
    };
  },
});
