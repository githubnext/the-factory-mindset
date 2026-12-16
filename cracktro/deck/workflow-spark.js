window.CracktroDeck.slide({
  id: "workflow-spark",
  scope: true,
  css: `
    .s-workflow-spark .u-h { font-size: 96px; }
    .s-workflow-spark .u-h.u-em { color: var(--u-accent); }
    .s-workflow-spark table { width: 100%; margin-top: 44px; border-collapse: collapse; text-align: left; }
    .s-workflow-spark caption { text-align: left; font-size: 40px; margin-bottom: 24px; }
    .s-workflow-spark .u-pill { vertical-align: middle; margin-left: 24px; }
    .s-workflow-spark th, .s-workflow-spark td { font-weight: 400; padding: 0; }
    .s-workflow-spark thead th { padding-bottom: 16px; font: 400 23px/1.2 var(--mono);
      text-transform: uppercase; letter-spacing: .08em; color: var(--u-ink-2); }
    .s-workflow-spark tbody tr { border-top: var(--u-stroke) solid var(--u-rule); }
    .s-workflow-spark tbody th { width: 18%; font-size: 38px; }
    .s-workflow-spark td { height: 104px; width: 22%; }
    .s-workflow-spark td:last-child { width: 16%; font-size: 48px; }
    .s-workflow-spark .action { display: inline-block; padding: 12px 26px; border: var(--u-stroke) solid var(--u-ink-3);
      border-radius: var(--u-r); font: 400 32px/1.25 var(--mono); }
    .s-workflow-spark .fetch { color: var(--u-accent-ink); border-color: currentColor; }
    .s-workflow-spark .reuse { border-style: dashed; color: var(--u-ink-2); }
    .s-workflow-spark .safety { position: absolute; bottom: 240px; left: var(--u-mx); right: var(--u-mx);
      border-top: var(--u-stroke) solid var(--u-ink); padding-top: 26px; display: flex; align-items: center; gap: 20px;
      font-size: 44px; }
    .s-workflow-spark .safety svg { fill: var(--u-accent-ink); }
    .s-workflow-spark .safety span { margin-left: auto; color: var(--u-ink-2); font-size: 34px; }
  `,
  build: ({ h, s, eyebrow, frame, stepper }) => {
    const line = h("p", { class: "u-h u-em" });
    const action = (reuse = false) => h("td", {},
      h("span", { class: reuse ? "action reuse" : "action" }, reuse ? "Reuse PRs" : "Fetch PRs"));
    const total = h("td", {}, "3 fetches");
    const first = h("tr", {}, h("th", { scope: "row" }, "First run"), action(), action(), action(), total);
    const next = h("tr", {}, h("th", { scope: "row" }, "Next run"), action(), action(true), action(true), h("td", {}, "1 fetch"));
    const trace = h("table", {},
      h("caption", {}, "Weekly deck refresh: run traces", h("span", { class: "u-pill" }, "Synthetic")),
      h("thead", {}, h("tr", {}, ["Workflow", "PR volume", "PR size", "Merge time", "Total"].map(
        text => h("th", { scope: "col" }, text)))),
      h("tbody", {}, first, next));
    const safety = h("div", { class: "safety" },
      s("svg", { width: 52, height: 52, viewBox: "0 0 52 52", "aria-hidden": "true" },
        window.CracktroDeck.aw.icon("shieldCheck", 26, 26, 48, null)),
      "Safety is never an experiment.",
      h("span", {}, "Read-only agent. You review the pull request."));
    return {
      group: "process",
      notes:
        "What: The first version of an agentic workflow is a spark. It may fail or waste work. That's OK. These weekly deck refresh traces are synthetic.\nWhy: A trace is the record of what the agent did. Look back across runs for wasted work. Here each chart fetches the same pull requests. Share one snapshot within the run, then check that all three charts still match and count the fetches again. Repeat as the workflow evolves.\nWhen: Close Agents are Power Tools. Point to the safety rule before the first run and again after the optimization. The agent stays read-only and a person reviews the pull request in every version. Move from that partnership to the factory definition.",
      el: frame("u-process s-workflow-spark", eyebrow("Improving an agentic workflow"),
        h("h2", { class: "u-h" }, "Version one is a spark."), line, trace, safety),
      ...stepper(2, {
        onStep(k) {
          line.textContent = ["It may break. That’s OK.", "Read the trace. Spot the waste.", "Iterate. Measure. Optimize."][k];
          trace.querySelectorAll(".action:not(.reuse)").forEach(el => el.classList.toggle("fetch", k > 0));
          trace.querySelector("thead th:last-child").style.visibility = total.style.visibility = k ? "visible" : "hidden";
          next.hidden = k < 2;
        },
        describe: [
          "The first run highlights three identical fetches of the same pull requests, one for each chart.",
          "The next run fetches the pull requests once and reuses them for the other two charts. The safety rule stays fixed.",
        ],
      }),
    };
  },
});
