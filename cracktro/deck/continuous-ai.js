window.CracktroDeck.slide({
  id: "continuous-ai",
  scope: true,
  build: ({ h, s, frame, eyebrow, stepper, how }) => {
    const css = `
      .ca-line { --u-accent: var(--u-blue); --u-accent-ink: var(--u-blue-ink); }
      .ca-line .u-h { font-size: 76px; line-height: 1.06; }
      .ca-line .ca-case { margin: 42px 0 0; font: 400 48px/1.2 var(--sans); }
      .ca-line svg { position: absolute; inset: 0; width: 1920px; height: 1080px;
        fill: var(--u-canvas); stroke: var(--u-ink); stroke-width: 4; stroke-linejoin: round; }
      .ca-line .ca-hold { stroke: var(--u-ink-3); stroke-dasharray: 10 10; }
      .ca-line .ca-new { stroke: var(--u-blue); }
      .ca-line .ca-station { position: absolute; top: 474px; width: 180px; text-align: center;
        font: 400 42px/1 var(--display); letter-spacing: -.02em; }
      .ca-line .ca-label { position: absolute; top: 710px; transform: translateX(-50%);
        font: 500 32px/1.2 var(--sans); color: var(--u-blue-ink); }
      .ca-line .ca-pr { position: absolute; left: 1210px; top: 438px; width: 580px;
        border-top: 4px solid var(--u-blue); padding-top: 26px; font: 400 46px/1.15 var(--display); }
      .ca-line .ca-pr small { display: block; margin-bottom: 22px; color: var(--u-blue-ink);
        font: 500 28px/1.2 var(--mono); text-transform: uppercase; }
      .ca-line .ca-diff { display: block; margin: 30px 0 20px; padding: 18px 24px;
        background: var(--u-pink-lt); font: 500 38px/1.3 var(--mono); }
      .ca-line .ca-reveal { opacity: 0; transform: translateY(-18px); }
      .ca-line.ca-open .ca-reveal { opacity: 1; transform: none; }
      .ca-line .ca-rule { position: absolute; top: 909px; left: 150px;
        color: var(--u-blue-ink); font: 400 46px/1.2 var(--sans); }
      @media (prefers-reduced-motion: no-preference) {
        .ca-line.ca-animate .ca-reveal { transition: opacity .3s, transform .3s; }
      }
      .motion-off .ca-line .ca-reveal, .still .ca-line .ca-reveal { transition: none; }
    `;
    if (!document.getElementById("ca-line-css")) document.head.append(h("style", { id: "ca-line-css" }, css));

    const stations = [["Build", 370], ["Test", 530], ["Deploy", 690], ["Agent", 872], ["Review", 1060]];
    const belt = s("svg", { viewBox: "0 0 1920 1080", "aria-hidden": "true" },
      s("path", { d: "M130 640H250L220 724H160Z" }),
      stations.map(([name, x], i) => s("g", { transform: `translate(${x} 0)`,
        class: i > 2 ? "ca-new" : name === "Deploy" ? "ca-hold" : "" },
        s("path", { d: "M-66 820V560H66V820H54V564H-54V820Z" }),
        s("rect", { x: -76, y: 546, width: 152, height: 18, rx: 4 }),
        s("path", { d: "M0 564V636M-36 636H36V686H-36Z" }))),
      s("rect", { x: 150, y: 820, width: 1010, height: 28, rx: 14 }),
      s("path", { d: "M170 834H1140", "stroke-dasharray": "14 10" }),
      s("rect", { x: 494, y: 748, width: 72, height: 72, rx: 6, fill: "var(--u-pink-lt)", stroke: "var(--u-pink)" }),
      s("path", { d: "M514 768L546 800M546 768L514 800", "stroke-width": 6 }),
      s("g", { class: "ca-new" }, s("rect", { x: 1024, y: 748, width: 72, height: 72, rx: 6 }),
        s("path", { d: "M1040 770H1080M1040 784H1080M1040 798H1066" })));
    const reveal = h("div", { class: "ca-reveal" },
      h("code", { class: "ca-diff" }, "Test: $50 → $51"),
      "The test passes. Customers at $50 still pay shipping.");
    const rule = h("div", { class: "ca-rule ca-reveal" }, "Keep the original test. Require human review before merge.");
    const root = frame("u-process ca-line", eyebrow("CI/CD → CA · Continuous AI"),
      h("h2", { class: "u-h" }, "Reasoning enters the production line."),
      h("p", { class: "ca-case" }, "Free shipping starts at $50. The test fails at exactly $50."),
      belt,
      stations.map(([name, x]) => h("div", { class: "ca-station", style: { left: `${x - 90}px` } }, name)),
      h("div", { class: "ca-label", style: { left: "690px" } }, "Paused"),
      h("div", { class: "ca-pr" }, h("small", {}, "Agent’s pull request"),
        "“Checkout uses > $50. I fixed the mismatch.”", reveal), rule);
    return {
      group: "process",
      el: root,
      notes: "What: Continuous AI adds reasoning to CI/CD. In this example an agent reads a failing test and the checkout code, then proposes a patch.\nWhy: The code uses > instead of >=. Moving the test to $51 makes it pass without fixing shipping at $50. Protect the original check and require review.\nWhen: Pause on the agent’s diagnosis. Ask what changed, then advance once to inspect the patch before introducing workflow permissions.",
      ...stepper(1, {
        onStep(k, n, o) {
          const via = how(k, n, o);
          root.firstChild.classList.toggle("ca-animate", via !== "still" && via !== "enter" && !window.CracktroDeck.reducedMotion());
          root.firstChild.classList.toggle("ca-open", k === 1);
          for (const el of [reveal, rule]) el.setAttribute("aria-hidden", String(!k));
        },
        describe: k => k
          ? "The agent moved the test from $50 to $51. It passes, but customers at $50 still pay shipping. Keep the original test and require human review."
          : "Continuous AI adds reasoning to CI/CD. The free shipping test fails at $50, pausing deployment. The agent reads the code and proposes a test change for review.",
      }),
    };
  },
});
