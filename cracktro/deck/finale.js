window.CracktroDeck.slide({
  id: "finale",
  scope: true,
  build: ({ h, px }) => ({
    group: "finale",
    notes: "What: The factory mindset. Build human-agent processes you trust.\nWhy: Leave one sentence to remember and one place to start.\nWhen: End here; point at the gh-aw docs link and take questions.",
    el: h("section", { class: "slide s-finale" },
      h("p", { class: "s-finale-k" }, "GitHub Agentic Workflows"),
      h("h2", { class: "s-finale-h" },
        h("span", { "--n": 0 }, "The factory mindset."), " ",
        h("span", { "--n": 1 }, "Build human-agent processes"), " ",
        h("span", { "--n": 2, class: "u-em" }, "you trust.")),
      h("a", { class: "u-pill u-green s-finale-link", href: "https://github.github.com/gh-aw/", target: "_blank", rel: "noopener noreferrer" },
        "github.github.com/gh-aw →"),
      px([[1, 1, "u-green"], [2, 2, "u-green"], [3, 1, "u-mustard"]])),
  }),
});
