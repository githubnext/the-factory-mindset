window.CracktroDeck.slide({
  id: "evidence",
  scope: true,
  css: `
    .s-ev-chart { margin-top: 88px; }
    .s-ev-total { margin: 0 0 22px; color: var(--u-ink-2); }
    .s-ev-bar { display: grid; border-radius: var(--u-r); overflow: hidden; }
    .s-ev-part { padding: 32px 44px 40px; background: var(--u-muted); }
    .s-ev-tests { background: var(--u-purple); color: var(--u-canvas); }
    .s-ev-label { font-size: 44px; }
    .s-ev-share { display: block; margin: 12px 0 20px; font-size: 132px; }
    .s-ev-count { font-size: 32px; }
    .s-ev-source { margin-top: 64px; font: 400 26px/1.6 var(--mono); color: var(--u-ink-3); }
    .s-ev-limit { font: 400 30px/1.5 var(--sans); color: var(--u-ink-2); }
  `,
  build: ({ h, stepper, eyebrow, frame }) => {
    const commit = "9e7e0d98769ec10028527d10927fce764e72c37b";
    const total = 1384116, files = 5643, tests = 892052, testFiles = 3091;
    const fmt = value => window.CracktroMeasurements.format({ value, digits: 0 });
    const share = lines => `${(100 * lines / total).toFixed(1)}%`;
    const rows = [
      ["Test files", tests, testFiles],
      ["Other Go files", total - tests, files - testFiles],
    ];
    const title = "Nearly two thirds of gh-aw’s Go lines are in test files.";
    const source = `github/gh-aw · ${commit.slice(0, 12)} · 29 Dec 2026`;
    const limit = "Counts include blank lines, comments and generated code. They tell us neither test coverage nor who wrote the code.";
    const recipe = `At https://github.com/github/gh-aw/tree/${commit}, run git ls-files -z '*.go' | xargs -0 cat | wc -l in a clean checkout. Repeat with '*_test.go' for test files.`;
    const root = frame("u-evidence s-ev", eyebrow("Evidence · gh-aw builds gh-aw"),
      h("h2", { class: "u-h u-h-s" }, "Nearly two thirds of gh-aw’s Go lines ", h("br"),
        h("span", { class: "u-em" }, "are in test files.")),
      h("div", { class: "s-ev-chart", "data-cr-chart": "" },
        h("p", { class: "s-ev-total" }, `${fmt(total)} lines across ${fmt(files)} tracked Go files`),
        h("div", { class: "s-ev-bar", style: `grid-template-columns: ${tests}fr ${total - tests}fr` },
          ...rows.map(([label, lines, count], i) =>
            h("div", { class: i ? "s-ev-part" : "s-ev-part s-ev-tests", "data-cr-chart-mark": "" },
              h("div", { class: "s-ev-label" }, label),
              h("span", { class: "u-num s-ev-share" }, share(lines)),
              h("div", { class: "s-ev-count" }, `${fmt(lines)} lines in ${fmt(count)} files`))))),
      h("div", { class: "s-ev-source" }, `${source} · *_test.go vs. all other .go files`,
        h("div", { class: "s-ev-limit" }, limit)));
    return {
      group: "evidence",
      notes: `What: ${title} ${fmt(tests)} of ${fmt(total)} lines. ${limit}\nSource: ${source}. ${recipe}\nWhy: gh-aw builds itself with its own workflows. Look at how much of the repository is devoted to checking changes.\nWhen: Open the gh-aw builds gh-aw band. In the full deck, move from the repository to daily schedules.`,
      reading: { blocks: [
        { type: "text", text: `${title} ${limit}` },
        { type: "table", caption: source, columns: ["Go files", "Files", "Lines", "Share of lines"],
          rows: [...rows, ["Total", total, files]].map(([label, lines, count]) => [label, fmt(count), fmt(lines), share(lines)]) },
        { type: "text", text: recipe },
      ] },
      el: root,
      ...stepper(0, { el: root, describe: () => `${title} A single bar splits ${fmt(total)} lines into ${share(tests)} in test files and ${share(total - tests)} in other Go files. ${limit}` }),
    };
  },
});
