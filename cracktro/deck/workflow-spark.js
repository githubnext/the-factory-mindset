// "Version one is a spark": a before/after of a synthetic weekly deck refresh. Step 0: three trucks haul the same pile
// of pull requests, one for each chart. Step 1 reads the trace: the three loads carry the same label. Step 2: one truck
// hauls one pile for all three charts, and the other two are left as dashed outlines. A truck is one fetch. Synthetic
// data, labelled on stage. Steps are CSS transitions; stills and reduced motion drop the motion and keep the steps.
window.CracktroDeck.slide({
  id: "workflow-spark",
  scope: true,
  css: `
    .s-ws-h { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 104px; margin: 0; font-size: 76px; line-height: 1.12; }
    .s-ws-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: hidden; }
    .s-ws-ink { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 5; stroke-linejoin: round; }
    .s-ws-dk { fill: var(--u-ink); }
    .s-ws-road { stroke: var(--u-ink); stroke-width: 5; }
    .s-ws-slip rect { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; transition: stroke .5s; }
    .s-ws-slip g, .s-ws-slip g rect { fill: var(--u-ink-2); stroke: none; }
    .s-ws-x .s-ws-keep .s-ws-slip > rect { stroke: var(--u-blue); }
    .s-ws-ghost * { fill: none; stroke: var(--u-ink-3); stroke-width: 4; stroke-dasharray: 12 12; stroke-linejoin: round; }
    .s-ws-tag rect { fill: var(--u-mustard); }
    .s-ws-tag text { font: 400 30px/1 var(--mono); fill: var(--u-ink); text-anchor: middle; }
    .s-ws-eq { font: 400 170px/1 var(--display); fill: var(--u-mustard-ink); text-anchor: middle; }
    .s-ws-board { transition: transform 1s cubic-bezier(.5,0,.2,1); }
    .s-ws-x .s-ws-board { transform: translateX(var(--s-ws-dx)); }
    .s-ws-name { font: 400 34px/1 var(--sans); fill: var(--u-ink); text-anchor: middle; }
    .s-ws-pole { stroke: var(--u-ink); stroke-width: 6; }
    .s-ws-glyph { fill: none; stroke: var(--u-ink); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
    .s-ws-ok { fill: var(--u-blue); }
    .s-ws-spark { stroke: var(--u-mustard); stroke-width: 8; stroke-linecap: round; }
    .s-ws-sum { font: 400 80px/1 var(--display); letter-spacing: -.03em; fill: var(--u-ink); text-anchor: middle; }
    .s-ws-v { fill: var(--u-ink-3); }
    .s-ws-one { fill: var(--u-blue-ink); }
    .s-ws-pill rect { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 2; }
    .s-ws-pill text { font: 400 24px/1 var(--mono); letter-spacing: .08em; fill: var(--u-ink); text-anchor: middle; }
    .s-ws-fade { transition: opacity .5s ease; }
    .s-ws-t1 .s-ws-off0, .s-ws-x .s-ws-on2 { opacity: 1; }
    .s-ws-off0, .s-ws-on2, .s-ws-x .s-ws-on01 { opacity: 0; }
    .s-ws-x .s-ws-on2 { transition-delay: .6s; }
    .s-ws-go .s-ws-truck { animation: s-ws-drive 1.3s cubic-bezier(.15,.7,.25,1) var(--s-ws-d) backwards; }
    .active .s-ws-spark { animation: s-ws-blink .4s steps(2) var(--s-ws-n, infinite); }
    .s-ws-inst *, .motion-off .s-ws *, .still .s-ws-slip rect, .still .s-ws-board, .still .s-ws-fade { transition: none !important; }
    .still .s-ws *, .motion-off .s-ws * { animation: none !important; }
    @media (prefers-reduced-motion: reduce) {
      .s-ws * { transition: none !important; animation: none !important; }
      .active .s-ws-spark { animation: none !important; }
    }
    @keyframes s-ws-drive { from { transform: translateX(-1900px); } }
    @keyframes s-ws-blink { 50% { opacity: 0; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const D = window.CracktroDeck, aw = D.aw;
    const AT = [380, 960, 1540], ROAD = 836, BED = 752, SLIP = 46, SLIPS = 5, TOP = BED - SLIP * SLIPS;
    const BOARD = { y: 344, w: 270, h: 126 };
    const at = (x, ...kids) => s("g", { transform: `translate(${x} 0)` }, ...kids);
    const cab = "M172 770V640H246L300 704V770Z";
    const wheel = cx => s("g", {}, s("circle", { cx, cy: ROAD - 40, r: 38, class: "s-ws-dk" }),
      s("circle", { cx, cy: ROAD - 40, r: 14, fill: "var(--u-canvas)" }));

    // Every load is drawn from this one list, so the three piles are identical.
    const load = () => [6, -8, 4, -5, 7].map((dx, i) => {
      const y = BED - SLIP * (i + 1);
      return s("g", { class: "s-ws-slip" },
        s("rect", { x: -160 + dx, y, width: 320, height: SLIP - 3, rx: 8 }),
        s("g", {}, aw.icon("pr", -130 + dx, y + 22, 28, null),
          s("rect", { x: -100 + dx, y: y + 16, width: [150, 210, 120, 180, 160][i], height: 11, rx: 5 })));
    });
    const sparks = s("g", { class: "s-ws-on01 s-ws-fade" },
      ...[[-196, 792, -232, 772], [-200, 812, -246, 806], [-186, 774, -210, 742]]
        .map(([x1, y1, x2, y2]) => s("line", { x1, y1, x2, y2, class: "s-ws-spark" })));
    const tag = s("g", { class: "s-ws-tag s-ws-off0 s-ws-fade" });
    const makeTag = () => { const g = tag.cloneNode(); g.append(
      s("rect", { x: -166, y: TOP + 82, width: 332, height: 66, rx: 8 }), s("text", { x: 0, y: TOP + 126 }, "PRs, last 7 days")); return g; };
    const trucks = AT.map((x, i) => at(x, s("g", { class: "s-ws-truck", style: `--s-ws-d: ${(2 - i) * 180}ms`, "data-cr-chart-mark": "" },
      s("g", { class: i === 1 ? "s-ws-keep" : "s-ws-on01 s-ws-fade" },
        s("line", { x1: 0, y1: BOARD.y + BOARD.h, x2: 0, y2: TOP, class: "s-ws-pole" }),
        ...load(),
        s("rect", { x: -200, y: BED, width: 376, height: 20, rx: 4, class: "s-ws-dk" }),
        s("path", { d: cab, class: "s-ws-ink" }), s("path", { d: "M196 662H238L272 704H196Z", class: "s-ws-dk" }),
        wheel(-120), wheel(228)),
      sparks.cloneNode(true), makeTag())));
    const ghosts = [AT[0], AT[2]].map(x => at(x, s("g", { class: "s-ws-ghost s-ws-on2 s-ws-fade" },
      s("rect", { x: -160, y: TOP, width: 320, height: SLIP * SLIPS, rx: 8 }), s("path", { d: `M-200 ${BED}H172V${BED + 20}H-200Z` }),
      s("path", { d: cab }), ...[-120, 228].map(cx => s("circle", { cx, cy: ROAD - 40, r: 38 })))));

    const glyphs = [
      () => s("g", { class: "s-ws-dk" }, ...[26, 42, 20, 48, 34].map((v, i) => s("rect", { x: -50 + i * 21, y: 58 - v, width: 14, height: v }))),
      () => s("g", { class: "s-ws-dk" }, ...[[-46, 50], [-28, 34], [-8, 44], [10, 20], [28, 38], [46, 14]].map(([cx, cy]) => s("circle", { cx, cy, r: 7 }))),
      () => s("path", { class: "s-ws-glyph", d: "M-50 54L-24 30L0 42L24 14L50 24" }),
    ];
    const FAN = [670, 960, 1250];
    const boards = ["PR volume", "PR size", "Merge time"].map((name, i) => at(AT[i],
      s("g", { class: "s-ws-truck", style: `--s-ws-d: ${(2 - i) * 180}ms` },
        s("g", { class: "s-ws-board", style: `--s-ws-dx: ${FAN[i] - AT[i]}px`, "data-cr-chart-mark": "" },
          s("rect", { x: -BOARD.w / 2, y: BOARD.y, width: BOARD.w, height: BOARD.h, rx: 10, class: "s-ws-ink" }),
          s("g", { transform: `translate(0 ${BOARD.y + 8})` }, glyphs[i]()),
          s("text", { x: 0, y: BOARD.y + 108, class: "s-ws-name" }, name),
          s("g", { class: "s-ws-on2 s-ws-fade" }, s("circle", { cx: 128, cy: BOARD.y + 4, r: 25, class: "s-ws-ok" }),
            aw.icon("check", 128, BOARD.y + 4, 32, "var(--u-canvas)"))))));
    const fanPoles = s("g", { class: "s-ws-on2 s-ws-fade" }, ...[-1, 1].map(k =>
      s("line", { x1: 960 + k * 250, y1: BOARD.y + BOARD.h, x2: 960 + k * 120, y2: TOP + 4, class: "s-ws-pole" })));

    const svg = s("svg", { class: "s-ws-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true", "data-cr-chart": "" },
      s("line", { x1: 64, x2: 1856, y1: ROAD, y2: ROAD, class: "s-ws-road" }),
      ...ghosts, fanPoles, ...trucks, ...boards,
      s("g", { class: "s-ws-off0 s-ws-fade" }, ...[675, 1255].map(x => s("text", { x, y: 630, class: "s-ws-eq" }, "="))),
      s("text", { x: 960, y: 940, class: "s-ws-sum s-ws-on01 s-ws-fade" }, s("tspan", { class: "s-ws-v" }, "v1"), s("tspan", { dx: 34 }, "3 fetches per run")),
      s("text", { x: 960, y: 940, class: "s-ws-sum s-ws-on2 s-ws-fade" }, s("tspan", { class: "s-ws-v" }, "v2"),
        s("tspan", { class: "s-ws-one", dx: 34 }, "1 fetch per run"), ", same charts"),
      s("g", { class: "s-ws-pill" }, s("rect", { x: 1676, y: 262, width: 180, height: 44, rx: 22 }),
        s("text", { x: 1766, y: 292 }, "SYNTHETIC")));

    const root = frame("u-process s-ws", eyebrow("Version one is a spark"),
      h("h2", { class: "u-h s-ws-h" }, "Read the traces: version two ", h("br"), h("span", { class: "u-em" }, "fetches once, not three times.")),
      svg);
    const slideEl = root.firstChild || root;
    const loops = D.animationLoops();
    slideEl.style.setProperty("--s-ws-n", loops === Infinity ? "infinite" : String(Math.max(1, Math.round(loops * 20))));

    let until = 0;
    const show = (k, instant, enter) => {
      slideEl.classList.toggle("s-ws-inst", instant);
      slideEl.classList.toggle("s-ws-go", enter);
      slideEl.classList.toggle("s-ws-t1", k === 1);
      slideEl.classList.toggle("s-ws-x", k === 2);
      until = D.now() + (enter ? 1700 : instant ? 0 : 1150);
    };
    const SAY = [
      "Version one of a synthetic weekly deck refresh. Three trucks drive in, each hauling an identical pile of last week's pull requests for one chart: PR volume, PR size and merge time. Sparks fly from the wheels. Below the road: v1, 3 fetches per run.",
      "The trace is read: all three piles get the same label, PRs, last 7 days, with a large equals sign between each pair of trucks.",
      "Version two: the three chart boards move onto one truck with one pile. The other two trucks are left as dashed outlines and the sparks stop. Each board gets a check. Below the road: v2, 1 fetch per run, same charts.",
    ];
    const st = stepper(2, {
      el: slideEl,
      onStep: (k, n, o) => {
        const quiet = !!o.instant || D.reducedMotion();
        show(k, quiet, !quiet && k === 0 && o.direction > 0);
      },
      describe: k => SAY[k],
    });
    return {
      group: "process",
      notes:
        "What: Version one of an agentic workflow is a spark: it runs, but it may break or waste work. In this synthetic weekly deck refresh, the trace shows three charts each fetching the same pull requests: three trucks with one identical load. Version two fetches once into a shared snapshot that all three charts read; the count drops from three to one.\nWhy: A trace is the record of what the agent did. Read it, change one thing, check that the charts still match, then count again. Safety is never an experiment: in v1 and v2 the agent stays read-only and a person reviews the pull request.\nWhen: Close Agents are Power Tools; this is the v1 tag on the opener's station. Press Next twice: read the trace, then ship version two. Then move to the factory definition.",
      el: root,
      ...st,
      remaining() { return D.reducedMotion() ? 0 : Math.max(0, until - D.now()); },
    };
  },
});
