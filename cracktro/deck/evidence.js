// Band opener for "gh-aw builds gh-aw". One sketchable image: an ouroboros conveyor. gh-aw repo boxes ride a loop
// belt through the gh-aw factory and come back round as the next build's raw material. Three small signposts name the
// busy stations (ships, runs, evolves; their numbers wait for the next slides) and one big dial, a true 0-100 scale,
// dominates the line: adopt. Step 0 shows the running loop with an unread dial; step 1 lights the signposts; step 2
// swings the needle to 3.1, brings a person to the dial and lets the signposts step back with their lamps still green. The numbers, and
// 'most were never put to a person' (3,825 of 5,250), are copied from delivered-is-not-adopted with its period and n.
// The belt and readout run on the deck clock (`tick`); ambient motion is capped by animationLoops and dropped under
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
    .s-ev-evb { position: absolute; right: var(--u-mx); top: 312px; z-index: 5; visibility: hidden; }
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
    .s-ev-src { font: 400 26px/1 var(--sans); fill: var(--u-ink-3); }
    .s-ev-k, .s-ev-name, .s-ev-t, .s-ev-src { paint-order: stroke; stroke: var(--u-canvas); stroke-width: 6px; stroke-linejoin: round; }
    .s-ev-kept { fill: var(--u-green); stroke: var(--u-ink); stroke-width: 3; }
    .s-ev-arm { stroke: var(--u-ink); stroke-width: 4; }
    .s-ev-lamp { fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 3; transition: fill .4s; }
    .s-ev-lit .s-ev-lamp { fill: var(--u-green); }
    .s-ev-sign { font: 400 32px/1 var(--sans); fill: var(--u-ink); }
    .s-ev-tick { stroke: var(--u-ink); stroke-width: 3; }
    .s-ev-arc { fill: none; stroke: var(--u-muted); stroke-width: 40; }
    .s-ev-arc-on { fill: none; stroke: var(--u-purple); stroke-width: 40; }
    .s-ev-needle { stroke: var(--u-purple); stroke-width: 11; stroke-linecap: round; transform-origin: 1440px 560px; transition: transform 1.4s cubic-bezier(.22,.8,.3,1); }
    .s-ev-hub { fill: var(--u-ink); }
    .s-ev-adopt { font: 400 48px/1 var(--display); fill: var(--u-ink); }
    .s-ev-big { font: 400 78px/1 var(--display); letter-spacing: -.03em; fill: var(--u-ink-3); }
    .s-ev-s2 .s-ev-big { fill: var(--u-purple-ink); }
    .s-ev-of { font: 400 30px/1 var(--sans); fill: var(--u-ink); }
    .s-ev-st { transition: opacity .5s ease; }
    .s-ev-dim * { transition: fill .5s, stroke .5s; }
    .s-ev-s2 .s-ev-dim .s-ev-ink { stroke: var(--u-muted); }
    .s-ev-s2 .s-ev-dim .s-ev-arm { stroke: var(--u-muted); }
    .s-ev-s2 .s-ev-dim .s-ev-sign { fill: var(--u-ink-3); }
    .s-ev-cap { opacity: 0; transition: opacity .5s ease; }
    .s-ev-s1 .s-ev-c1, .s-ev-s2 .s-ev-c1, .s-ev-s2 .s-ev-c2 { opacity: 1; }
    .still .s-ev-dim *, .still .s-ev-st, .still .s-ev-cap, .still .s-ev-lamp, .still .s-ev-needle,
    .motion-off .s-ev-dim *, .motion-off .s-ev-st, .motion-off .s-ev-cap, .motion-off .s-ev-lamp, .motion-off .s-ev-needle { transition: none !important; }
    @media (prefers-reduced-motion: reduce) {
      .s-ev-dim *, .s-ev-st, .s-ev-cap, .s-ev-lamp, .s-ev-needle { transition: none !important; }
    }
  `,
  build: ({ h, s, stepper, eyebrow, frame }) => {
    const D = window.CracktroDeck, aw = D.aw;
    const tx = (x, y, cls, text, a = {}) => s("text", { x, y, class: cls, ...a }, text);

    const DELIVERED = 5250, ADOPTED = 164;  // delivered-is-not-adopted: retained deliveries, adopted by a person
    const SHARE = ADOPTED * 100 / DELIVERED; // 3.1 in 100
    const fmt = v => window.CracktroMeasurements.format({ value: v, digits: 0 });

    // Racetrack belt, clockwise: top run left to right, right bend, bottom run back, left bend into the factory.
    const X0 = 300, X1 = 1700, TOP = 770, R = 80, CY = TOP + R, BOT = TOP + 2 * R;
    const RUN = X1 - X0, BEND = Math.PI * R, PER = 2 * RUN + 2 * BEND;
    const at = d => {
      d = ((d % PER) + PER) % PER;
      if (d < RUN) return [X0 + d, TOP];
      if (d < RUN + BEND) { const t = (d - RUN) / R; return [X1 + R * Math.sin(t), CY - R * Math.cos(t)]; }
      if (d < 2 * RUN + BEND) return [X1 - (d - RUN - BEND), BOT];
      const t = (d - 2 * RUN - BEND) / R; return [X0 - R * Math.sin(t), CY + R * Math.cos(t)];
    };
    const track = `M${X0} ${TOP} H${X1} A${R} ${R} 0 0 1 ${X1} ${BOT} H${X0} A${R} ${R} 0 0 1 ${X0} ${TOP} Z`;
    const FX0 = 380, FX1 = 680, EXIT = FX1 - X0, FADE = RUN + BEND + RUN * .55, KEEP = 1690 - X0;
    const N = 12, GAP = PER / N, T = 16000;
    const tiles = Array.from({ length: N }, () => s("g", { class: "s-ev-tile" },
      s("rect", { x: -28, y: -24, width: 56, height: 48, rx: 8 }), aw.icon("repo", 0, 0, 28, null)));
    const beltDash = s("path", { d: track, class: "s-ev-belt-d" });
    const belt = s("g", {},
      s("path", { d: track, class: "s-ev-belt-o" }), s("path", { d: track, class: "s-ev-belt-i" }), beltDash,
      ...tiles);

    // The factory straddles the top run; boxes vanish inside and leave as the next build.
    const FY = 640;
    const roof = [`M${FX0} ${FY}`];
    for (let x = FX0; x < FX1; x += 75) roof.push(`L${x} ${FY - 60} L${x + 75} ${FY}`);
    const factory = s("g", {},
      s("rect", { x: FX1 - 70, y: FY - 100, width: 34, height: 70, class: "s-ev-ink" }),
      s("path", { d: `${roof.join(" ")} Z`, class: "s-ev-ink" }),
      s("rect", { x: FX0, y: FY, width: FX1 - FX0, height: 172, class: "s-ev-ink" }),
      s("rect", { x: FX0 - 6, y: TOP - 30, width: 18, height: 60, class: "s-ev-dk" }),
      s("rect", { x: FX1 - 12, y: TOP - 30, width: 18, height: 60, class: "s-ev-dk" }),
      tx(FX0 + 34, FY + 30, "s-ev-k", "Factory"),
      s("g", { fill: "var(--u-ink)" }, aw.icon("repo", FX0 + 56, FY + 84, 44, null)),
      tx(FX0 + 92, FY + 102, "s-ev-name", "gh-aw"));

    const loopNote = tx(400, CY + 10, "s-ev-t", "gh-aw builds gh-aw: each build is the next one's raw material");

    // Three signposts: a name and a lamp, no reading. Their numbers have their own windows on the next slides.
    const signs = [["Ships", 708, 132], ["Runs", 860, 124], ["Evolves", 1004, 164]].map(([name, x, w]) => {
      return s("g", { class: "s-ev-st s-ev-dim" },
        s("line", { x1: x + w / 2, y1: 690, x2: x + w / 2, y2: TOP - 26, class: "s-ev-arm" }),
        s("rect", { x, y: 628, width: w, height: 62, rx: 8, class: "s-ev-ink" }),
        s("circle", { cx: x + 22, cy: 659, r: 9, class: "s-ev-lamp" }),
        tx(x + 38, 670, "s-ev-sign", name));
    });

    // Adopt: a real 0–100 dial, so the needle position is the share. It stands on the belt like the other stations.
    const AX = 1440, AY = 560, AR = 250, BAND = AR - 40;
    const ang = v => (-90 + 180 * v / 100) * Math.PI / 180;
    const pt = (v, r) => [AX + r * Math.sin(ang(v)), AY - r * Math.cos(ang(v))];
    const arc = (v0, v1, r) => { const [a, b] = pt(v0, r), [c, d] = pt(v1, r);
      return `M${a.toFixed(1)} ${b.toFixed(1)} A${r} ${r} 0 0 1 ${c.toFixed(1)} ${d.toFixed(1)}`; };
    const ticks = Array.from({ length: 11 }, (_, i) => { const [a, b] = pt(i * 10, BAND - 20), [c, d] = pt(i * 10, BAND - (i % 5 ? 32 : 42));
      return s("line", { x1: a.toFixed(1), y1: b.toFixed(1), x2: c.toFixed(1), y2: d.toFixed(1), class: "s-ev-tick" }); });
    const needle = s("line", { x1: AX, y1: AY, x2: AX - BAND + 4, y2: AY, class: "s-ev-needle", "data-cr-chart-mark": "" });
    const fill = s("path", { d: arc(0, 0.01, BAND), class: "s-ev-arc-on" });
    const adoptVal = tx(AX, AY + 82, "s-ev-big", "?", { "text-anchor": "middle" });
    const adopt = s("g", { "data-cr-chart": "" },
      s("path", { d: `M${AX - AR} ${AY} a${AR} ${AR} 0 0 1 ${2 * AR} 0 V${TOP - 26} H${AX - AR} Z`, class: "s-ev-ink" }),
      s("path", { d: arc(0, 100, BAND), class: "s-ev-arc" }), fill, ...ticks,
      tx(AX - BAND, AY + 34, "s-ev-src", "0", { "text-anchor": "middle" }),
      tx(AX + BAND, AY + 34, "s-ev-src", "100", { "text-anchor": "middle" }),
      tx(AX, AY - 66, "s-ev-adopt", "Adopted", { "text-anchor": "middle" }),
      needle, s("circle", { cx: AX, cy: AY, r: 15, class: "s-ev-hub" }), adoptVal,
      tx(AX, AY + 135, "s-ev-of s-ev-cap s-ev-c2", `${fmt(ADOPTED)} of ${fmt(DELIVERED)} outputs in 17 days`, { "text-anchor": "middle" }),
      tx(AX, AY + 172, "s-ev-of s-ev-cap s-ev-c2", "Most were never put to a person", { "text-anchor": "middle" }));
    // a person at the adopt station keeps one box; the rest pass back grey
    const person = s("g", { class: "s-ev-cap s-ev-c2" },
      s("g", { fill: "var(--u-ink)" }, aw.icon("person", 1775, 680, 128, null)),
      s("rect", { x: 1743, y: 540, width: 64, height: 54, rx: 9, class: "s-ev-kept" }),
      s("g", { fill: "var(--u-canvas)" }, aw.icon("check", 1775, 567, 36, null)));

    const src = s("g", {},
      tx(200, 996, "s-ev-t s-ev-l1", "Three stations are busy. The next slides put a number on each."),
      tx(200, 996, "s-ev-t s-ev-l2", "Measured on github/gh-aw: outputs delivered 17 Nov – 3 Dec 2026, snapshot 7 Dec 2026."));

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
      belt, factory, loopNote, ...signs, adopt, person, src);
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
      const r2 = step === 2 ? e : 0;
      const v = SHARE * r2;
      fill.setAttribute("d", arc(0, Math.max(v, 0.01), BAND));
      fill.style.opacity = r2 ? 1 : 0;
      needle.style.opacity = step === 2 ? 1 : 0;
      adoptVal.textContent = step === 2 ? `${Math.round(r2 * 3)} in 100` : "?";
    };
    const show = (k, instant) => {
      const was = step;
      step = k; calm = instant; now = t0 = D.now();
      if (!belt0) belt0 = now;
      slideEl.classList.remove("s-ev-s0", "s-ev-s1", "s-ev-s2");
      slideEl.classList.add(`s-ev-s${k}`);
      signs.forEach(m => m.classList.toggle("s-ev-lit", k > 0));
      if (k < was) calm = true;
      // the needle rests at 0 and sweeps to the share: 1.8 degrees per point on the 0–100 dial
      needle.style.transitionDuration = calm ? "0s" : "";
      needle.style.transform = `rotate(${k === 2 ? SHARE * 1.8 : 0}deg)`;
      draw();
    };

    const SAY = [
      "A conveyor loop fills the stage. Repo boxes ride clockwise through a sawtooth factory labelled gh-aw, leave it purple as the next build, and turn grey on the way back round to re-enter as raw material: gh-aw builds gh-aw. Three small signposts stand over the belt, Ships, Runs and Evolves, with unlit lamps, and one much larger dial, Adopted, on a scale from 0 to 100, reads a question mark. The heading: gh-aw is built by its own factory. Let's read its gauges.",
      "The three signpost lamps light green: it ships, it runs, it evolves. No numbers yet; the next slides measure each one. The big Adopted dial still reads a question mark. The heading's second line: It ships, runs and keeps evolving.",
      `Peak: the signposts step back, lamps still green, and the big dial's needle barely leaves zero: 3 in 100. ${fmt(ADOPTED)} of ${fmt(DELIVERED)} delivered outputs were adopted by a person in 17 days; most were never put to a person. A person now stands beside the dial with one green, checked box; past them the belt's boxes turn grey and flow back unadopted. A source line gives the dial's own period: outputs delivered 17 Nov – 3 Dec 2026, snapshot 7 Dec 2026 (metrics/lifecycle.json). The heading's second line: Yet people adopt 3 outputs in 100.`,
    ];
    const st = stepper(2, {
      el: root,
      onStep: (k, n, o) => show(k, o.instant || D.reducedMotion() || (k === 0 && o.direction > 0) || o.direction < 0),
      describe: k => SAY[k],
    });
    return {
      group: "evidence",
      notes: `What: gh-aw is built by its own agentic workflows, so the repository is both the factory and its product. Three signposts say it ships, runs and evolves; their numbers wait for the next slides, each with its own period: workflow PRs merge in a median 55 min at a median 34 lines; 144 workflows are scheduled daily, at most 17 an hour; one workflow, Go Fan, took 42 commits in a year. Only the adopt dial is read here: of ${fmt(DELIVERED)} outputs delivered in 17 days, ${fmt(ADOPTED)}, 3 in 100, were adopted by a person. Most were never put to a person: 3,825 of the 5,250 (72.9%) had no person asked.\nSources: ship: 2,724 merged workflow PRs, GitHub API, opened 12 Aug 2025 – 28 Oct 2026, snapshot 13 Nov 2026; run: daily schedules in .github/workflows, snapshot 17 Nov 2026; evolve: git history of go-fan.md, 29 Nov 2025 – 17 Nov 2026, snapshot 2 Dec 2026; adopt: metrics/lifecycle.json, 17 Nov – 3 Dec 2026, snapshot 7 Dec 2026.\nWhy: Open the evidence band with its question, does a factory of agentic workflows actually ship, run and get adopted, and show up front that three stations are busy while the adoption dial reads nearly empty.\nWhen: Opens the gh-aw builds gh-aw band, before how PRs land. Press Next twice: the three lamps, then the adopt dial.`,
      reading: { blocks: [
        { type: "text", text: "Every value is measured on github/gh-aw and detailed on the next four slides, each with its own period and Show evidence. The slide itself shows only the adopt reading." },
        { type: "table", caption: "Station readings, each with its own period (only Adopt is on the slide)", columns: ["Gauge", "Reading", "Source"], rows: [
          ["Ship", "55 min median merge, median 34 lines (workflow PRs)", "GitHub API, 2,724 merged workflow PRs opened 12 Aug 2025 – 28 Oct 2026, snapshot 13 Nov 2026"],
          ["Run", "144 daily workflows, at most 17 in one UTC hour", ".github/workflows schedules, snapshot 17 Nov 2026"],
          ["Evolve", "42 commits to Go Fan's workflow file", "git history of .github/workflows/go-fan.md, 29 Nov 2025 – 17 Nov 2026, snapshot 2 Dec 2026"],
          ["Adopt", `${fmt(ADOPTED)} of ${fmt(DELIVERED)} delivered outputs adopted by a person (3 in 100); 3,825 had no person asked`, "metrics/lifecycle.json, 17 Nov – 3 Dec 2026, snapshot 7 Dec 2026"],
        ] },
      ] },
      el: root,
      ...st,
      remaining() { return calm ? 0 : Math.max(0, DUR - (now - t0)); },
      tick(t) { now = t; draw(); },
    };
  },
});
