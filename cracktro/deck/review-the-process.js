// Band opener for "Transform your process" as a loom. The warp (vertical threads) is the processes a team already runs:
// chat prompts, review, triage, docs, releases. Step 1: a Copilot shuttle lays one green agent thread over and under
// the chat and review warp. Step 2: the same thread runs on across triage, docs and releases until the green weave
// spans the whole loom. The warp never moves. Conceptual picture, no data. Tweens run on the deck clock (`tick`).
window.CracktroDeck.slide({
  id: "review-the-process",
  scope: true,
  css: `
    .s-rp-h { margin: 0; font-size: 84px; line-height: 1.08; }
    .s-rp-h span { display: block; }
    .s-rp-lede { margin: 18px 0 0; font-size: 34px; line-height: 1.3; color: var(--u-ink-2); }
    .s-rp-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
    .s-rp-beam { fill: var(--u-ink); }
    .s-rp-warp { stroke: var(--u-ink); stroke-width: 6; stroke-linecap: round; }
    .s-rp-gap { stroke: var(--u-canvas); stroke-width: 18; }
    .s-rp-agent { fill: none; stroke: var(--u-green); stroke-width: 24; stroke-linecap: round; stroke-linejoin: round; }
    .s-rp-lead { stroke: var(--u-green); stroke-width: 4; }
    .s-rp-ship { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
    .s-rp-ico { fill: var(--u-green); }
    .s-rp-lbl { font: 500 36px/1 var(--sans); fill: var(--u-ink); }
    .s-rp-lbl.on { fill: var(--u-green-ink, var(--u-green)); }
    .s-rp-lico { fill: var(--u-ink-3); }
    .s-rp-tag { position: absolute; top: 474px; margin: 0; padding: 10px 20px; border: 3px solid var(--u-ink); border-radius: 8px;
      background: var(--u-canvas); color: var(--u-ink); font: 500 34px/1.1 var(--sans); white-space: nowrap; }
    .s-rp-thread { left: 262px; border-color: var(--u-green); color: var(--u-green-ink, var(--u-green)); }
    .s-rp-stay { right: 131px; }
    .s-rp-fade { transition: opacity .5s ease; }
    .still .s-rp-fade { transition: none; }
    .motion-off .s-rp-fade { transition: none; }
    @media (prefers-reduced-motion: reduce) { .s-rp-fade { transition: none; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const aw = window.CracktroDeck.aw;
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));

    // loom geometry (stage units): five labelled warp groups, nine threads each
    const X0 = 215, X1 = 1819, TOP = 430, FELL = 905, PITCH = 33, STRIDE = 320, PER = 9, WX0 = 245;
    const GROUPS = [["Chat", "comment"], ["Review", "pr"], ["Triage", "issue"], ["Docs", "file"], ["Releases", "tag"]]
      .map(([n, ic], g) => [n, ic, WX0 + g * STRIDE]);
    const warpX = GROUPS.flatMap(([, , gx]) => Array.from({ length: PER }, (_, i) => gx + i * PITCH));
    const ROW = 44;
    const ROWS = Array.from({ length: 7 }, (_, r) => FELL - 25 - r * ROW), TOPROW = ROWS[ROWS.length - 1];
    // the weft's right edge: past review after step 1, past releases after step 2
    const WL = X0 + 8, EDGE1 = WX0 + STRIDE + (PER - 1) * PITCH + 24, EDGE2 = X1 - 8, SHIP_FAR = X1 - 125;

    // over/under: a warp thread covers the weft where (thread + row) is odd
    const unders = ROWS.map((y, row) => s("g", {}, ...warpX.filter((_, i) => (i + row) % 2).map(x => s("g", {},
      s("line", { x1: x, y1: y - 13, x2: x, y2: y + 13, class: "s-rp-gap" }),
      s("line", { x1: x, y1: y - 15, x2: x, y2: y + 15, class: "s-rp-warp", style: "stroke-linecap: butt" })))));
    const warp = s("g", {}, ...warpX.map(x => s("line", { x1: x, y1: TOP, x2: x, y2: FELL, class: "s-rp-warp" })));

    // one continuous thread: rows alternate direction with short turns at the edges; the shuttle leads the top row
    const route = edge => ROWS.flatMap((y, r) => {
      const last = r === ROWS.length - 1 ? Math.min(edge + 110, SHIP_FAR) : edge;
      return r % 2 ? [[edge, y], [WL, y]] : [[WL, y], [last, y]];
    });
    const walk = (pts, u) => {
      const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
      const len = seg.reduce((a, b) => a + b, 0);
      let d = u * len, i = 0;
      while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
      const f = Math.min(1, d / seg[i]), [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      return { at: [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f], dir: Math.sign(x1 - x0) || 1, woven: [...pts.slice(0, i + 1), [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f]] };
    };
    const agentPath = s("polyline", { points: "", class: "s-rp-agent" });

    const ship = s("g", {},
      s("path", { d: "M-74 0 C-48 -26 48 -26 74 0 C48 26 -48 26 -74 0 Z", class: "s-rp-ship" }),
      icon("copilot", 0, 0, 32, "s-rp-ico"));

    const labels = GROUPS.map(([name, ic, gx]) => {
      const cx = gx + (PER - 1) * PITCH / 2;
      const t = s("text", { x: cx + 20, y: 990, "text-anchor": "middle", class: "s-rp-lbl" }, name);
      return { gx, el: s("g", {}, icon(ic, cx - name.length * 9 - 20, 978, 30, "s-rp-lico"), t), t };
    });
    const lead = s("line", { x1: 330, y1: 530, x2: 330, y2: TOPROW - 12, class: "s-rp-lead s-rp-fade" });

    const svg = s("svg", { class: "s-rp-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("rect", { x: X0 - 34, y: TOP - 28, width: 22, height: FELL - TOP + 90, rx: 6, class: "s-rp-beam" }),
      s("rect", { x: X1 + 12, y: TOP - 28, width: 22, height: FELL - TOP + 90, rx: 6, class: "s-rp-beam" }),
      s("rect", { x: X0 - 40, y: TOP - 28, width: X1 - X0 + 80, height: 28, rx: 6, class: "s-rp-beam" }),
      warp, agentPath, ...unders,
      s("rect", { x: X0 - 40, y: FELL, width: X1 - X0 + 80, height: 30, rx: 6, class: "s-rp-beam" }),
      ...labels.map(l => l.el), lead, ship);
    const stay = h("p", { class: "s-rp-tag s-rp-stay" }, "Your processes are the warp. They stay.");
    const thread = h("p", { class: "s-rp-tag s-rp-thread s-rp-fade" }, "One agent thread");

    // progress per step: agent weave a, extension b
    const STATES = [{ a: 0, b: 0 }, { a: 1, b: 0 }, { a: 1, b: 1 }];
    const DA = 3000, DB = 2000;
    let from = STATES[0], to = STATES[0], cur = { ...STATES[0] }, now = 0, t0 = 0, settled = true, step = 0;
    const ease = u => (u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
    const paint = ({ a, b }, k) => {
      const edge = EDGE1 + (EDGE2 - EDGE1) * b, { at: [x, y], dir, woven } = walk(route(edge), a);
      agentPath.setAttribute("points", woven.map(p => p.map(v => v.toFixed(1)).join(",")).join(" "));
      ship.setAttribute("transform", `translate(${x.toFixed(1)} ${y}) scale(${1.4 * dir} 1.4)`);
      ship.style.opacity = k >= 1 || a > 0 ? 1 : 0;
      agentPath.style.visibility = a > 0 ? "visible" : "hidden";
      labels.forEach((l, i) => l.t.classList.toggle("on", i < 2 ? k >= 1 : edge > l.gx + (PER - 1) * PITCH));
    };
    const dur = () => (to.b !== from.b && to.a === from.a ? DB : DA);
    const draw = () => {
      const u = settled ? 1 : Math.min(1, (now - t0) / dur());
      const e = ease(u);
      cur = { a: from.a + (to.a - from.a) * e, b: from.b + (to.b - from.b) * e };
      paint(cur, step);
      if (u >= 1) settled = true;
    };
    const show = (k, instant) => {
      step = k;
      from = { ...cur }; to = STATES[k];
      t0 = now = window.CracktroDeck.now();
      settled = !!instant;
      draw();
      thread.style.opacity = lead.style.opacity = k >= 1 ? 1 : 0;
    };

    const root = frame("u-process s-rp", eyebrow("Replacing to weaving"),
      h("h2", { class: "u-h s-rp-h" }, h("span", {}, "Don't replace your process."),
        " ", h("span", { class: "u-em" }, "Weave agents into it.")),
      h("p", { class: "s-rp-lede" }, "Start from where you are."),
      svg, stay, thread);

    const SAY = [
      "A loom fills the stage. Five groups of vertical warp threads are labelled chat, review, triage, docs and releases. A tag on the bare threads: your processes are the warp, they stay. Nothing is woven yet.",
      "A Copilot shuttle flies back and forth across chat and review, laying one thick green thread over and under the same warp. Tag on the thread: one agent thread. Triage, docs and releases are still bare.",
      "The same green thread runs on across triage, docs and releases until the weave spans the whole loom. The warp has not moved.",
    ];
    const st = stepper(2, {
      onStep: (k, n, o) => show(k, o.instant || window.CracktroDeck.reducedMotion() || (k === 0 && o.direction > 0) || (k === n && o.direction < 0)),
      describe: k => SAY[k],
    });
    return {
      group: "review",
      notes: "What: A loom. Your existing processes (chat prompts, review, triage, docs, releases) are the warp and stay put; a Copilot shuttle weaves one agent thread through chat and review, then the same weave crosses the whole loom. Conceptual picture, no data.\nWhy: The shift in this band is from replacing to weaving: start from where you are, keep the process, and add agents where they fit. Review is the worked example because most teams already run it.\nWhen: Opens the Transform your process band, after the factory definition. Press Next twice, ask the band's question (where do agents fit into the processes you already run?), then go to ready for review.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, dur() - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
