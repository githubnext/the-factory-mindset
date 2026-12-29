// Band opener for "gh-aw builds gh-aw". One sketchable image: an ouroboros conveyor. gh-aw repo boxes ride a loop
// belt through the gh-aw factory and come back round as the next build's raw material. Four station meters read the
// passing line: ship, run, evolve, adopt. Step 0 shows the running loop with blank meters; step 1 rolls up the three
// measured readouts the band's next slides detail; step 2 swings the adopt dial, a true 0–100 scale, to 3.1 and dims
// the rest. Every number is copied from the band's measured slides with their source and snapshot; nothing new here.
// The belt and readouts run on the deck clock (`tick`); ambient motion is capped by animationLoops and dropped under
// reduced motion and stills, the steps remain.
window.CracktroDeck.slide({
  id: "evidence",
  scope: true,
  css: `
    .s-ev-h { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 104px; margin: 0; font-size: 76px; line-height: 1.04; }
    .s-ev-h > span { display: block; line-height: 1.12; }
    .s-ev-hl { top: calc(104px + 76px * 1.12); line-height: 1.12; }
    .s-ev-q { color: var(--u-ink-2); }
    .s-ev-l0, .s-ev-l1, .s-ev-l2 { visibility: hidden; }
    .s-ev-s0 .s-ev-l0, .s-ev-s1 .s-ev-l1, .s-ev-s2 .s-ev-l2 { visibility: visible; }
    .s-ev-evb { position: absolute; left: 1536px; top: 752px; z-index: 5; visibility: hidden; }
    .s-ev-s2 .s-ev-evb { visibility: visible; }
    .s-ev-svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
    .s-ev-ink { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
    .s-ev-dk { fill: var(--u-ink); }
    .s-ev-belt-o { fill: none; stroke: var(--u-ink); stroke-width: 52; }
    .s-ev-belt-i { fill: none; stroke: var(--u-canvas); stroke-width: 44; }
    .s-ev-belt-d { fill: none; stroke: var(--u-ink-3); stroke-width: 3; stroke-dasharray: 12 12; }
    .s-ev-tile rect { fill: var(--u-canvas); stroke: var(--u-ink-3); stroke-width: 3; }
    .s-ev-tile g { fill: var(--u-ink-3); }
    .s-ev-tile.s-ev-new rect { fill: var(--u-purple); stroke: var(--u-ink); }
    .s-ev-tile.s-ev-new g { fill: var(--u-canvas); }
    .s-ev-k { font: 400 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; fill: var(--u-ink-3); }
    .s-ev-name { font: 400 52px/1 var(--sans); fill: var(--u-ink); }
    .s-ev-t { font: 400 24px/1 var(--sans); fill: var(--u-ink-2); }
    .s-ev-src { font: 400 19px/1 var(--sans); fill: var(--u-ink-3); }
    .s-ev-k, .s-ev-name, .s-ev-t, .s-ev-src, .s-ev-big { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; }
    .s-ev-val { paint-order: stroke; stroke: var(--u-ink); stroke-width: 6px; stroke-linejoin: round; }
    .s-ev-kept { fill: var(--u-green); stroke: var(--u-ink); stroke-width: 3; }
    .s-ev-arm { stroke: var(--u-ink); stroke-width: 4; }
    .s-ev-win { fill: var(--u-ink); }
    .s-ev-val { font: 400 40px/1 var(--mono); fill: var(--u-canvas); }
    .s-ev-lamp { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; transition: fill .4s; }
    .s-ev-lit .s-ev-lamp { fill: var(--u-green); }
    .s-ev-tick { stroke: var(--u-ink); stroke-width: 3; }
    .s-ev-arc { fill: none; stroke: var(--u-ink); stroke-width: 4; }
    .s-ev-arc-on { fill: none; stroke: var(--u-purple); stroke-width: 14; }
    .s-ev-needle { stroke: var(--u-purple); stroke-width: 7; stroke-linecap: round; transform-origin: 1560px 440px; transition: transform 1.4s cubic-bezier(.22,.8,.3,1); }
    .s-ev-hub { fill: var(--u-ink); }
    .s-ev-big { font: 400 36px/1 var(--sans); fill: var(--u-purple-ink); }
    .s-ev-st { transition: opacity .5s ease; }
    .s-ev-dim * { transition: fill .5s, stroke .5s; }
    .s-ev-s2 .s-ev-dim .s-ev-ink, .s-ev-s2 .s-ev-dim .s-ev-lamp { stroke: var(--u-muted); }
    .s-ev-s2 .s-ev-dim .s-ev-arm { stroke: var(--u-muted); }
    .s-ev-s2 .s-ev-dim .s-ev-win { fill: var(--u-ink-3); }
    .s-ev-s2 .s-ev-dim .s-ev-val { stroke: var(--u-ink-3); }
    .s-ev-s2 .s-ev-dim .s-ev-t { fill: var(--u-ink-3); }
    .s-ev-s2 .s-ev-dim .s-ev-lamp { fill: var(--u-canvas); }
    .s-ev-cap { opacity: 0; transition: opacity .5s ease; }
    .s-ev-s1 .s-ev-c1, .s-ev-s2 .s-ev-c1, .s-ev-s2 .s-ev-c2 { opacity: 1; }
    .s-ev-ring { fill: none; stroke: var(--u-purple); stroke-width: 6; opacity: 0; transition: opacity .5s ease; }
    .s-ev-s2 .s-ev-ring { opacity: 1; }
    .still .s-ev-dim *, .still .s-ev-st, .still .s-ev-cap, .still .s-ev-ring, .still .s-ev-lamp, .still .s-ev-needle,
    .motion-off .s-ev-dim *, .motion-off .s-ev-st, .motion-off .s-ev-cap, .motion-off .s-ev-ring, .motion-off .s-ev-lamp, .motion-off .s-ev-needle { transition: none !important; }
    @media (prefers-reduced-motion: reduce) {
      .s-ev-dim *, .s-ev-st, .s-ev-cap, .s-ev-ring, .s-ev-lamp, .s-ev-needle { transition: none !important; }
    }
  `,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const D = window.CracktroDeck, aw = D.aw;
    const tx = (x, y, cls, text, a = {}) => s("text", { x, y, class: cls, ...a }, text);

    // Measured values, copied from the band's slides (deck/<id>.js) with their sources.
    const SHIP = 55, LINES = 34;            // how-prs-land: median minutes to merge and lines changed, workflow PRs
    const DAILY = 144, PEAK = 17;           // week-of-daily-runs: daily-scheduled workflows, most in one UTC hour
    const COMMITS = 42;                     // workflows-evolve: commits to .github/workflows/go-fan.md
    const DELIVERED = 5250, ADOPTED = 164;  // delivered-is-not-adopted: retained deliveries, adopted by a person
    const SHARE = ADOPTED * 100 / DELIVERED; // 3.1 in 100
    const fmt = v => window.CracktroMeasurements.format({ value: v, digits: 0 });

    // Racetrack belt, clockwise: top run left to right, right bend, bottom run back, left bend into the factory.
    const X0 = 300, X1 = 1640, TOP = 600, R = 130, CY = TOP + R, BOT = TOP + 2 * R;
    const RUN = X1 - X0, BEND = Math.PI * R, PER = 2 * RUN + 2 * BEND;
    const at = d => {
      d = ((d % PER) + PER) % PER;
      if (d < RUN) return [X0 + d, TOP];
      if (d < RUN + BEND) { const t = (d - RUN) / R; return [X1 + R * Math.sin(t), CY - R * Math.cos(t)]; }
      if (d < 2 * RUN + BEND) return [X1 - (d - RUN - BEND), BOT];
      const t = (d - 2 * RUN - BEND) / R; return [X0 - R * Math.sin(t), CY + R * Math.cos(t)];
    };
    const track = `M${X0} ${TOP} H${X1} A${R} ${R} 0 0 1 ${X1} ${BOT} H${X0} A${R} ${R} 0 0 1 ${X0} ${TOP} Z`;
    const FX0 = 380, FX1 = 680, EXIT = FX1 - X0, FADE = RUN + BEND + RUN * .55, KEEP = 1560 - X0;
    const N = 12, GAP = PER / N, T = 16000;
    const tiles = Array.from({ length: N }, () => s("g", { class: "s-ev-tile" },
      s("rect", { x: -28, y: -24, width: 56, height: 48, rx: 8 }), aw.icon("repo", 0, 0, 28, null)));
    const beltDash = s("path", { d: track, class: "s-ev-belt-d" });
    const belt = s("g", {},
      s("path", { d: track, class: "s-ev-belt-o" }), s("path", { d: track, class: "s-ev-belt-i" }), beltDash,
      ...tiles);

    // The factory straddles the top run; boxes vanish inside and leave as the next build.
    const roof = [`M${FX0} 480`];
    for (let x = FX0; x < FX1; x += 75) roof.push(`L${x} 420 L${x + 75} 480`);
    const factory = s("g", {},
      s("rect", { x: FX1 - 70, y: 380, width: 34, height: 70, class: "s-ev-ink" }),
      s("path", { d: `${roof.join(" ")} Z`, class: "s-ev-ink" }),
      s("rect", { x: FX0, y: 480, width: FX1 - FX0, height: 170, class: "s-ev-ink" }),
      s("rect", { x: FX0 - 6, y: 570, width: 18, height: 60, class: "s-ev-dk" }),
      s("rect", { x: FX1 - 12, y: 570, width: 18, height: 60, class: "s-ev-dk" }),
      tx(FX0 + 34, 506, "s-ev-k", "Factory"),
      s("g", { fill: "var(--u-ink)" }, aw.icon("repo", FX0 + 56, 556, 44, null)),
      tx(FX0 + 92, 574, "s-ev-name", "gh-aw"));

    const loopNote = s("g", {},
      tx(330, 722, "s-ev-k", "gh-aw builds gh-aw"),
      tx(330, 760, "s-ev-t", "each build is the"),
      tx(330, 792, "s-ev-t", "next one's raw material"));

    // Three counter meters: a readout window, not a scale, so their units never share an axis.
    const rolls = [];
    const meter = (cx, kick, value, unit, sub, l1, l2) => {
      const val = tx(cx, 462, "s-ev-val", "—", { "text-anchor": "middle" });
      rolls.push({ el: val, value, unit });
      const g = s("g", { class: "s-ev-st s-ev-dim" },
        s("line", { x1: cx, y1: 528, x2: cx, y2: 568, class: "s-ev-arm" }),
        s("rect", { x: cx - 96, y: 344, width: 192, height: 192, rx: 96, class: "s-ev-ink" }),
        tx(cx, 392, "s-ev-k", kick, { "text-anchor": "middle" }),
        s("rect", { x: cx - 82, y: 418, width: 164, height: 60, rx: 8, class: "s-ev-win" }), val,
        tx(cx, 506, "s-ev-t", sub, { "text-anchor": "middle", style: "font-size: 20px" }),
        s("circle", { cx: cx + 62, cy: 380, r: 10, class: "s-ev-lamp" }),
        s("g", { class: "s-ev-cap s-ev-c1" },
          tx(cx, 690, "s-ev-t", l1, { "text-anchor": "middle" }),
          tx(cx, 722, "s-ev-t", l2, { "text-anchor": "middle" })));
      return g;
    };
    const meters = [
      meter(830, "Ship", SHIP, " min", "median merge", "workflow PRs,", `median ${LINES} lines`),
      meter(1070, "Run", DAILY, "", "workflows", "on a daily schedule,", `at most ${PEAK} an hour`),
      meter(1310, "Evolve", COMMITS, "", "commits", "to one workflow,", "Go Fan, in a year"),
    ];

    // Adopt: a real 0–100 dial, so the needle position is the share.
    const AX = 1560, AY = 440, AR = 104;
    const ang = v => (-90 + 180 * v / 100) * Math.PI / 180;
    const pt = (v, r) => [AX + r * Math.sin(ang(v)), AY - r * Math.cos(ang(v))];
    const arc = (v0, v1, r) => { const [a, b] = pt(v0, r), [c, d] = pt(v1, r);
      return `M${a.toFixed(1)} ${b.toFixed(1)} A${r} ${r} 0 0 1 ${c.toFixed(1)} ${d.toFixed(1)}`; };
    const ticks = Array.from({ length: 11 }, (_, i) => { const [a, b] = pt(i * 10, AR - 30), [c, d] = pt(i * 10, AR - (i % 5 ? 20 : 12));
      return s("line", { x1: a.toFixed(1), y1: b.toFixed(1), x2: c.toFixed(1), y2: d.toFixed(1), class: "s-ev-tick" }); });
    const needle = s("line", { x1: AX, y1: AY, x2: AX - AR + 22, y2: AY, class: "s-ev-needle", "data-cr-chart-mark": "" });
    const fill = s("path", { d: arc(0, 0.01, AR - 40), class: "s-ev-arc-on" });
    const [l0x, l0y] = pt(0, AR - 26), [l1x, l1y] = pt(100, AR - 26);
    const adoptVal = tx(AX, AY + 78, "s-ev-big", "—", { "text-anchor": "middle" });
    const adopt = s("g", { class: "s-ev-st", "data-cr-chart": "" },
      s("line", { x1: AX, y1: AY + AR, x2: AX, y2: 568, class: "s-ev-arm" }),
      s("path", { d: `M${AX - AR - 16} ${AY} a${AR + 16} ${AR + 16} 0 1 0 ${2 * (AR + 16)} 0 a${AR + 16} ${AR + 16} 0 1 0 ${-2 * (AR + 16)} 0`, class: "s-ev-ring" }),
      s("rect", { x: AX - AR, y: AY - AR, width: 2 * AR, height: 2 * AR, rx: AR, class: "s-ev-ink" }),
      s("path", { d: arc(0, 100, AR - 26), class: "s-ev-arc" }), ...ticks, fill,
      tx(l0x, l0y + 26, "s-ev-src", "0", { "text-anchor": "middle" }),
      tx(l1x, l1y + 26, "s-ev-src", "100", { "text-anchor": "middle" }),
      tx(AX, AY - 30, "s-ev-k", "Adopt", { "text-anchor": "middle" }),
      needle, s("circle", { cx: AX, cy: AY, r: 11, class: "s-ev-hub" }), adoptVal,
      // a person at the adopt station keeps one box; the rest pass back grey
      s("g", { class: "s-ev-cap s-ev-c2" },
        s("g", { fill: "var(--u-ink)" }, aw.icon("person", AX + 172, 518, 56, null)),
        s("rect", { x: AX + 150, y: 436, width: 44, height: 38, rx: 7, class: "s-ev-kept" }),
        s("g", { fill: "var(--u-canvas)" }, aw.icon("check", AX + 172, 455, 24, null))),
      s("g", { class: "s-ev-cap s-ev-c2" },
        tx(AX, 690, "s-ev-t", `${fmt(ADOPTED)} of ${fmt(DELIVERED)} outputs`, { "text-anchor": "middle" }),
        tx(AX, 722, "s-ev-t", "adopted by a person", { "text-anchor": "middle" }),
        tx(AX, 754, "s-ev-t", "in 17 days", { "text-anchor": "middle" })));

    const src = s("g", { class: "s-ev-cap s-ev-c1" },
      tx(200, 936, "s-ev-t", "Measured on github/gh-aw, 12 Aug 2025 – 3 Dec 2026. The next four slides detail each gauge."));

    // Show evidence on the adopt dial: the gh-aw rule that only a person's adoption counts as value.
    const evBtn = D.evidence({
      kind: "markdown",
      title: "Only a person's adoption counts toward value",
      file: "docs/src/content/docs/reference/delivery-adoption.md",
      first: 85,
      lines: [
        "Other registered publications, mutations, and delegations can explicitly adopt",
        "at delivery when their rule permits it. Such records carry",
        "`acceptance_kind: \"fallback_delivery\"` and `human_verified: false`; they are not",
        "human approvals. Supported effect adapters can subsequently observe retention or",
        "reversal. Other proposal types retain pending/unobserved coverage until their",
        "provider adapter is implemented.",
        "",
        "Summaries separate `accepted_human`, `accepted_automation`, and",
        "`accepted_delivery_fallback`. Value attribution counts only `explicit_human`",
        "adoption.",
      ],
      mark: [92, 93],
      note: `The adopt dial counts only explicit human adoption: ${fmt(ADOPTED)} of ${fmt(DELIVERED)} retained deliveries in the Metrics Collector's lifecycle ledger (metrics/lifecycle.json, 17 Nov – 3 Dec 2026, snapshot 7 Dec 2026), as detailed on the delivered-is-not-adopted slide.`,
      href: "https://github.com/github/gh-aw/blob/030f5fbce12609d01383913e50703ca804ef3b7c/docs/src/content/docs/reference/delivery-adoption.md?plain=1#L85-L94",
    });

    const svg = s("svg", { class: "s-ev-svg", viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("g", { transform: "translate(0 -20)" }, belt, factory, loopNote, ...meters, adopt), src);
    const root = frame("u-evidence s-ev", eyebrow("Evidence"),
      h("h2", { class: "u-h s-ev-h" }, h("span", {}, "gh-aw is built by its own factory."), " ",
        h("span", { class: "u-em s-ev-l2" }, "Yet people adopt 3 outputs in 100.")),
      h("p", { class: "u-h s-ev-h s-ev-hl s-ev-q s-ev-l0" }, "Let's read its gauges."),
      h("p", { class: "u-h s-ev-h s-ev-hl s-ev-l1" }, h("span", { class: "u-em" }, "It ships, runs and keeps evolving.")),
      svg, h("div", { class: "s-ev-evb" }, evBtn));
    const slideEl = root.firstChild || root;

    const loops = D.animationLoops(), HOLD = loops === Infinity ? Infinity : loops * T;
    const DUR = 1400, ease = u => 1 - Math.pow(1 - u, 3);
    let step = 0, now = 0, t0 = 0, belt0 = 0, calm = false;
    const quiet = () => calm || D.reducedMotion();
    const draw = () => {
      const el = quiet() ? 0 : Math.min(Math.max(0, now - belt0), HOLD), off = el * PER / T;
      tiles.forEach((t, i) => {
        const d = ((i * GAP + off) % PER + PER) % PER, [x, y] = at(d);
        t.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        t.classList.toggle("s-ev-new", d > EXIT && d < (step === 2 ? KEEP : FADE));
      });
      beltDash.style.strokeDashoffset = String(-off % 24);
      const u = calm ? 1 : Math.min(1, (now - t0) / DUR), e = ease(u);
      const r1 = step === 1 ? e : step > 1 ? 1 : 0, r2 = step === 2 ? e : 0;
      rolls.forEach(r => { r.el.textContent = step ? `${Math.round(r.value * r1)}${r.unit}` : "—"; });
      const v = SHARE * r2;
      fill.setAttribute("d", arc(0, Math.max(v, 0.01), AR - 40));
      fill.style.opacity = r2 ? 1 : 0;
      needle.style.opacity = step === 2 ? 1 : 0;
      adoptVal.textContent = step === 2 ? `${Math.round(r2 * 3)} in 100` : "—";
    };
    const show = (k, instant) => {
      const was = step;
      step = k; calm = instant; now = t0 = D.now();
      if (!belt0) belt0 = now;
      slideEl.classList.remove("s-ev-s0", "s-ev-s1", "s-ev-s2");
      slideEl.classList.add(`s-ev-s${k}`);
      meters.forEach(m => m.classList.toggle("s-ev-lit", k > 0));
      if (k < was) calm = true;
      // the needle rests at 0 and sweeps to the share: 1.8 degrees per point on the 0–100 dial
      needle.style.transitionDuration = calm ? "0s" : "";
      needle.style.transform = `rotate(${k === 2 ? SHARE * 1.8 : 0}deg)`;
      draw();
    };

    const SAY = [
      "A conveyor loop fills the stage. Repo boxes marked gh-aw ride clockwise through a sawtooth factory labelled gh-aw, leave it purple as the next build, and turn grey on the way back round to re-enter as raw material: gh-aw builds gh-aw. Four station meters stand over the belt, Ship, Run, Evolve and Adopt, all reading a dash. The heading: gh-aw is built by its own factory. Let's read its gauges.",
      `Measured on github/gh-aw. Three counter meters roll up and light green: Ship ${SHIP} min, the median merge time of workflow pull requests, median ${LINES} lines; Run ${DAILY} daily workflows on a schedule, at most ${PEAK} an hour; Evolve ${COMMITS} commits to one workflow, Go Fan, in a year. A source line appears along the bottom: measured on github/gh-aw, 12 Aug 2025 – 3 Dec 2026. The heading's second line: It ships, runs and keeps evolving.`,
      `Peak: the other meters dim and the Adopt dial, a scale from 0 to 100, is ringed in purple. Past the station the belt's boxes now turn grey at once, flowing back unadopted, while a person beside the dial holds one green, checked box. The needle barely leaves zero: ${fmt(ADOPTED)} of ${fmt(DELIVERED)} delivered outputs, 3 in 100, were adopted by a person over 17 days (metrics/lifecycle.json, 17 Nov – 3 Dec 2026, snapshot 7 Dec 2026). The heading's second line: Yet people adopt 3 outputs in 100.`,
    ];
    const st = stepper(2, {
      el: root,
      onStep: (k, n, o) => show(k, o.instant || D.reducedMotion() || (k === 0 && o.direction > 0) || o.direction < 0),
      describe: k => SAY[k],
    });
    return {
      group: "evidence",
      notes: `What: gh-aw is built by its own agentic workflows, so the repository is both the factory and its product. Four meters read that line, all measured on github/gh-aw: workflow PRs merge in a median ${SHIP} min at a median ${LINES} lines; ${DAILY} workflows run daily, at most ${PEAK} an hour; one workflow, Go Fan, took ${COMMITS} commits in a year; of ${fmt(DELIVERED)} delivered outputs only ${fmt(ADOPTED)}, 3 in 100, were adopted by a person.\nSources: ship: 2,724 merged workflow PRs, GitHub API, opened 12 Aug 2025 – 28 Oct 2026, snapshot 13 Nov 2026; run: daily schedules in .github/workflows, snapshot 17 Nov 2026; evolve: git history of go-fan.md, 29 Nov 2025 – 17 Nov 2026, snapshot 2 Dec 2026; adopt: metrics/lifecycle.json, 17 Nov – 3 Dec 2026, snapshot 7 Dec 2026.\nWhy: Open the evidence band with its question, does a factory of agentic workflows actually ship, run and get adopted, and show up front that three gauges are busy while adoption reads nearly empty.\nWhen: Opens the gh-aw builds gh-aw band, before how PRs land. Press Next twice: the three counters, then the adopt dial.`,
      reading: { blocks: [
        { type: "text", text: "Every value is measured on github/gh-aw and detailed on the next four slides, each with its own Show evidence." },
        { type: "table", caption: "Station readings", columns: ["Gauge", "Reading", "Source"], rows: [
          ["Ship", `${SHIP} min median merge, median ${LINES} lines (workflow PRs)`, "GitHub API, 2,724 merged workflow PRs opened 12 Aug 2025 – 28 Oct 2026, snapshot 13 Nov 2026"],
          ["Run", `${DAILY} daily workflows, at most ${PEAK} in one UTC hour`, ".github/workflows schedules, snapshot 17 Nov 2026"],
          ["Evolve", `${COMMITS} commits to Go Fan's workflow file`, "git history of .github/workflows/go-fan.md, 29 Nov 2025 – 17 Nov 2026, snapshot 2 Dec 2026"],
          ["Adopt", `${fmt(ADOPTED)} of ${fmt(DELIVERED)} delivered outputs adopted by a person (3 in 100)`, "metrics/lifecycle.json, 17 Nov – 3 Dec 2026, snapshot 7 Dec 2026"],
        ] },
      ] },
      el: root,
      ...st,
      remaining() { return calm ? 0 : Math.max(0, DUR - (now - t0)); },
      tick(t) { now = t; draw(); },
    };
  },
});
