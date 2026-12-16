window.CracktroDeck.slide({
  id: "factory-definition",
  scope: true,
  css: `
    .s-factory-definition .u-h { margin-top: 170px; }
    .s-factory-definition .u-h > span { display: block; }
    .s-factory-definition .s-definition-mona { position: absolute; right: -130px; bottom: 24px;
      width: 540px; height: auto; transform: rotate(-20deg) scaleX(-1); pointer-events: none; }
    .active .s-factory-definition .s-definition-mona { animation: s-definition-float 8s ease-in-out infinite; }
    .motion-off .active .s-factory-definition .s-definition-mona { animation: none; }
    @media (prefers-reduced-motion: reduce) {
      .active .s-factory-definition .s-definition-mona { animation: none; }
    }
    @keyframes s-definition-float { 50% { translate: 0 -24px; } }
  `,
  build: ({ h, eyebrow, frame }) => ({
    group: "definition",
    notes: "What: A software factory is made of human agent processes.\nWhy: The factory is the process people and agents participate in, not just an individual tool.\nWhen: Define the factory after the Agents are Power Tools band, before showing how to transform an existing process.",
    el: frame("u-process s-factory-definition", eyebrow("Definition"),
      h("h2", { class: "u-h" },
        h("span", {}, "A software factory is"), " ",
        h("span", { class: "u-em" }, "made of human agent processes.")),
      h("img", { class: "s-definition-mona", src: "./assets/universe-mona.webp", alt: "", draggable: "false" })),
  }),
});
