// Band opener for "Transform your process" as a loom. The warp (vertical threads) is the processes a team already runs:
// chat prompts, review, triage, docs, releases; the grey cloth at the fell line is work already woven by people.
// Step 1: a Copilot shuttle lays one green agent thread over and under the chat and review warp, continuing the same
// cloth instead of starting a new loom. Step 2: dashed rows show the same weave extending to triage, docs and
// releases, and the band question appears. Conceptual picture, no data. Tweens run on the deck clock (`tick`).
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
    .s-rp-gap { stroke: var(--u-canvas); stroke-width: 16; }
    .s-rp-cloth { fill: none; stroke: var(--u-ink-3); stroke-width: 15; stroke-linecap: round; }
    .s-rp-agent { fill: none; stroke: var(--u-green); stroke-width: 15; stroke-linecap: round; stroke-linejoin: round; }
    .s-rp-next { fill: none; stroke: var(--u-green); stroke-width: 15; stroke-linecap: butt; stroke-dasharray: 12 8; opacity: .55; }
    .s-rp-hit { fill: none; stroke: var(--u-green); stroke-width: 4; stroke-dasharray: 12 10; }
    .s-rp-ship { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
    .s-rp-ico { fill: var(--u-green); }
    .s-rp-lbl { font: 400 24px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-ink); }
    .s-rp-lbl.on { fill: var(--u-green-ink, var(--u-green)); }
    .s-rp-tag { font: 400 22px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; fill: var(--u-green-ink, var(--u-green));
      paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; }
    .s-rp-tagbg { fill: var(--u-canvas); stroke: var(--u-green); stroke-width: 2; }
    .s-rp-lico { fill: var(--u-ink-3); }
    .s-rp-side { position: absolute; left: 1510px; width: 346px; margin: 0; }
    .s-rp-k { display: block; margin-bottom: 12px; font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; color: var(--u-ink-3); }
    .s-rp-v { display: block; font: 400 34px/1.2 var(--display); letter-spacing: -0.02em; color: var(--u-ink); }
    .s-rp-weft .s-rp-v { color: var(--u-green-ink, var(--u-green)); }
    .s-rp-q .s-rp-v { color: var(--u-accent); font-size: 38px; }
    .s-rp-fade { transition: opacity .5s ease; }
    .still .s-rp-fade { transition: none; }
    .motion-off .s-rp-fade { transition: none; }
    @media (prefers-reduced-motion: reduce) { .s-rp-fade { transition: none; } }
  `,
  build: ({ h, s, stepper, eyebrow, frame, uid, url }) => {
    const aw = window.CracktroDeck.aw;
    const icon = (name, x, y, size, cls) => s("g", { class: cls }, aw.icon(name, x, y, size, null));

    // loom geometry (stage units): one evenly spaced warp, nine threads per labelled process
    const X0 = 110, X1 = 1430, TOP = 430, FELL = 924, PITCH = 28, PER = 9, WX0 = 150;
    const GROUPS = [["Chat", "comment"], ["Review", "pr"], ["Triage", "issue"], ["Docs", "file"], ["Releases", "tag"]]
      .map(([n, ic], g) => [n, ic, WX0 + g * PER * PITCH]);
    const warpX = Array.from({ length: GROUPS.length * PER }, (_, i) => WX0 + i * PITCH);
    const ROW = 26;
    const CLOTH_Y = Array.from({ length: 8 }, (_, r) => FELL - 14 - r * ROW);
    const AGENT_Y = Array.from({ length: 5 }, (_, r) => CLOTH_Y[CLOTH_Y.length - 1] - (r + 1) * ROW);
    const WL = 136, WR = WX0 + (2 * PER - 1) * PITCH + 14; // agent weft spans chat + review
    const SHIP_END = WR + 70, SHIP_FAR = X1 - 70;

    // over/under: a warp thread covers the weft where (thread + row) is odd
    const unders = (rowY, row, xa, xb) => warpX.map((x, i) => [x, i]).filter(([x, i]) => x > xa && x < xb && (i + row) % 2)
      .map(([x]) => s("g", {},
        s("line", { x1: x, y1: rowY - 9, x2: x, y2: rowY + 9, class: "s-rp-gap" }),
        s("line", { x1: x, y1: rowY - 11, x2: x, y2: rowY + 11, class: "s-rp-warp" })));

    const warp = s("g", {}, ...warpX.map(x => s("line", { x1: x, y1: TOP, x2: x, y2: FELL, class: "s-rp-warp" })));
    const cloth = s("g", {}, ...CLOTH_Y.map((y, r) => s("g", {},
      s("line", { x1: X0 + 30, y1: y, x2: X1 - 30, y2: y, class: "s-rp-cloth" }), ...unders(y, r, X0, X1))));

    // the agent weft as one continuous thread: rows alternate direction with short turns at the selvedge
    const pts = [];
    AGENT_Y.forEach((y, r) => {
      const [a, b] = r % 2 ? [WR, WL] : [WL, WR];
      pts.push([a, y], [r === AGENT_Y.length - 1 ? SHIP_END : b, y]);
    });
    const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const LEN = seg.reduce((a, b) => a + b, 0);
    const at = u => {
      let d = u * LEN;
      for (let i = 0; i < seg.length; i++) {
        if (d <= seg[i] || i === seg.length - 1) {
          const f = seg[i] ? Math.min(1, d / seg[i]) : 1, [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
          return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, Math.sign(x1 - x0) || 1];
        }
        d -= seg[i];
      }
      return [...pts[pts.length - 1], 1];
    };
    const agentPath = s("polyline", { points: pts.map(p => p.join(",")).join(" "), class: "s-rp-agent",
      "stroke-dasharray": `${LEN} ${LEN}`, "stroke-dashoffset": LEN });
    const agentUnders = s("g", {}, ...AGENT_Y.flatMap((y, r) => unders(y, r + CLOTH_Y.length, WL, WR)));

    // step 2: the same weave continues across triage, docs and releases, led by the shuttle
    const NX = WR + 4, NX1 = X1 - 20;
    const nextRows = s("g", {}, ...AGENT_Y.map((y, r) => s("g", {},
      s("line", { x1: NX, y1: y, x2: NX1, y2: y, class: "s-rp-next" }), ...unders(y, r + CLOTH_Y.length, NX, X1))));
    const TOPROW = AGENT_Y[AGENT_Y.length - 1];
    const clipW = s("rect", { x: NX, y: TOPROW - 20, width: 0, height: AGENT_Y[0] - TOPROW + 40 });
    const clipId = uid("clip");
    const nextWrap = s("g", { "clip-path": url("clip") }, nextRows);

    const ship = s("g", {},
      s("path", { d: "M-74 0 C-48 -26 48 -26 74 0 C48 26 -48 26 -74 0 Z", class: "s-rp-ship" }),
      icon("copilot", 0, 0, 30, "s-rp-ico"));

    const RX = GROUPS[1][2];
    const reviewHit = s("rect", { x: RX - 18, y: TOPROW - 24, width: (PER - 1) * PITCH + 36, height: FELL - TOPROW + 24, rx: 14, class: "s-rp-hit s-rp-fade" });
    const labels = GROUPS.map(([name, ic, gx]) => {
      const cx = gx + (PER - 1) * PITCH / 2;
      const t = s("text", { x: cx + 18, y: 1000, "text-anchor": "middle", class: "s-rp-lbl" }, name);
      return { name, el: s("g", {}, icon(ic, cx - name.length * 8 - 14, 992, 24, "s-rp-lico"), t), t };
    });
    const tag = (x, y, text) => s("g", { class: "s-rp-fade" },
      s("rect", { x: x - 12, y: y - 30, width: text.length * 15.9 + 24, height: 42, rx: 6, class: "s-rp-tagbg" }),
      s("text", { x, y, class: "s-rp-tag" }, text));
    const tagA = tag(WL + 10, TOPROW - 52, "Agent thread · woven into review");
    const tagB = tag(NX + 140, TOPROW - 52, "Same weave · triage, docs, releases");

    const clip = s("clipPath", { id: clipId }, clipW);
    const svg = s("svg", { class: "s-rp-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("defs", {}, clip),
      s("rect", { x: X0 - 34, y: TOP - 28, width: 22, height: FELL - TOP + 104, rx: 6, class: "s-rp-beam" }),
      s("rect", { x: X1 + 12, y: TOP - 28, width: 22, height: FELL - TOP + 104, rx: 6, class: "s-rp-beam" }),
      s("rect", { x: X0 - 40, y: TOP - 28, width: X1 - X0 + 80, height: 28, rx: 6, class: "s-rp-beam" }),
      warp, cloth, agentPath, agentUnders, nextWrap,
      s("rect", { x: X0 - 40, y: FELL, width: X1 - X0 + 80, height: 34, rx: 6, class: "s-rp-beam" }),
      reviewHit, ...labels.map(l => l.el), tagA, tagB, ship);

    const side = (cls, top, k, v) => h("p", { class: `s-rp-side s-rp-fade ${cls}`, style: `top: ${top}px` },
      h("span", { class: "s-rp-k" }, k), h("span", { class: "s-rp-v" }, v));
    const sWarp = side("s-rp-warp-t", 430, "The warp", "The processes you already run stay on the loom.");
    const sWeft = side("s-rp-weft", 620, "The weft", "One agent thread, woven through review.");
    const sQ = side("s-rp-q", 790, "This band", "Where do agents fit into the processes you already run?");

    // progress per step: agent weave a, extension b
    const STATES = [{ a: 0, b: 0 }, { a: 1, b: 0 }, { a: 1, b: 1 }];
    const DA = 2800, DB = 1400;
    let from = STATES[0], to = STATES[0], cur = { ...STATES[0] }, now = 0, t0 = 0, settled = true, step = 0;
    const ease = u => (u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
    const paint = ({ a, b }, k) => {
      agentPath.setAttribute("stroke-dashoffset", String(LEN * (1 - a)));
      let [x, y, dir] = at(a);
      if (b > 0) { x = SHIP_END + (SHIP_FAR - SHIP_END) * b; y = TOPROW; dir = 1; }
      ship.setAttribute("transform", `translate(${x} ${y}) scale(${dir} 1)`);
      ship.style.opacity = k >= 1 || a > 0 ? 1 : 0;
      clipW.setAttribute("width", String(b > 0 ? x - NX + 70 * b : 0));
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
      reviewHit.style.opacity = k >= 1 ? 1 : 0;
      tagA.style.opacity = k >= 1 ? 1 : 0;
      tagB.style.opacity = k >= 2 ? 1 : 0;
      sWeft.style.opacity = k >= 1 ? 1 : 0;
      sQ.style.opacity = k >= 2 ? 1 : 0;
      labels.forEach(l => l.t.classList.toggle("on", (k >= 1 && (l.name === "Chat" || l.name === "Review")) || k >= 2));
    };

    const root = frame("u-process s-rp", eyebrow("Replacing to weaving"),
      h("h2", { class: "u-h s-rp-h" }, h("span", {}, "Don't replace your process."),
        h("span", { class: "u-em" }, "Weave agents into it.")),
      h("p", { class: "s-rp-lede" }, "Start from where you are. Weave agents into your existing process."),
      svg, sWarp, sWeft, sQ);

    const SAY = [
      "A loom. Five bundles of vertical warp threads are labelled chat, review, triage, docs and releases: the processes you already run. At the bottom, grey cloth is already woven across all five by your team. The rest of the warp is open, waiting.",
      "A Copilot shuttle flies back and forth from chat into review, laying one green agent thread over and under the same warp, just above the grey cloth. The review bundle is ringed in green. Tag: agent thread, woven into review. Side note: one agent thread, woven through review.",
      "Dashed green rows extend the same weave across triage, docs and releases. Tag: same weave, triage, docs, releases. The band question appears: where do agents fit into the processes you already run?",
    ];
    const st = stepper(2, {
      onStep: (k, n, o) => show(k, o.instant || window.CracktroDeck.reducedMotion() || (k === 0 && o.direction > 0) || (k === n && o.direction < 0)),
      describe: k => SAY[k],
    });
    return {
      group: "review",
      notes: "What: A loom. Your existing processes (chat prompts, review, triage, docs, releases) are the warp and stay put; a Copilot shuttle weaves one agent thread through chat and review into the same cloth, then the same weave reaches the rest. Conceptual picture, no data.\nWhy: The shift in this band is from replacing to weaving: start from where you are, keep the process, and add agents where they fit. Review is the worked example because every team runs it.\nWhen: Opens the Transform your process band, after the factory definition. Press Next twice, ask the question, then go to ready for review.",
      el: root,
      ...st,
      remaining() { return settled ? 0 : Math.max(0, dur() - (now - t0)); },
      tick(t) { now = t; if (!settled) draw(); },
    };
  },
});
