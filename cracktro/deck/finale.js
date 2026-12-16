// RepoTown runs dimmed behind the finale: one synthetic town of 64 Copilot-delegating NPCs turning a backlog into
// features, loaded from RepoTown's GitHub Pages and set up entirely by its ?configz= URL flag.
const REPOTOWN = "https://githubnext.github.io/repotown/";
const NPCS = 64, DOMAINS = ["ui", "api", "db", "ops", "ci", "test", "a11y", "release"];

function townConfig(motion) {
  const people = [], developers = {};
  for (let i = 1; i <= NPCS; i++) {
    const id = `dev-${i}`;
    people.push({ id, label: `Developer ${i}`, avatar: i % 2 ? "mona" : "ducky", script: "idle" });
    developers[id] = { team: `Team ${1 + (i % 8)}`, sessionLimit: 2, proficiency: i % 3 ? "experienced" : "learning",
      affinity: { [DOMAINS[i % DOMAINS.length]]: 5 } };
  }
  const issues = Array.from({ length: NPCS * 2 }, (_, i) => ({ id: `issue-${i + 1}`, number: i + 1,
    title: `Feature ${i + 1}`, work: { domain: DOMAINS[i % DOMAINS.length] } }));
  const ids = people.map(p => p.id);
  return {
    data: { name: "synthetic/factory", people, issues },
    game: { game: "town", seed: "factory", simulation: { developers } },
    playbooks: ["town.delegate", "town.code", "town.review"].map(manifest => ({ manifest, developers: ids })),
    view: { sound: false, ...(!motion && { motion: false }) },
  };
}

// RepoTown's ?configz= is the JSON compressed with deflate-raw and base64url encoded.
async function townUrl(motion) {
  const stream = new Blob([JSON.stringify(townConfig(motion))]).stream().pipeThrough(new CompressionStream("deflate-raw"));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  const z = btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  return `${REPOTOWN}?practice&minimal&navigationButtons=0&counters=&configz=${z}`;
}

window.CracktroDeck.slide({
  id: "finale",
  scope: true,
  css: `
    .s-finale-town { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
    .s-finale-town iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0;
      opacity: 0; filter: saturate(.6); transition: opacity 1.2s ease; }
    .s-finale-town iframe.on { opacity: .16; }
    .motion-off .s-finale-town iframe { transition: none; }
  `,
  build: ({ h, px }) => {
    const town = h("div", { class: "s-finale-town", "aria-hidden": "true" });
    let generation = 0;
    return {
      group: "finale",
      notes: "What: Agents are power tools; agentic workflows are machine tools; connected workflows are production lines; production lines create factories. Behind the metaphor, a dimmed RepoTown simulation: 64 synthetic NPCs delegating a backlog to Copilot and reviewing the pull requests.\nWhy: Connect individual agents to the processes and production lines that make a factory.\nWhen: End here; point at the gh-aw docs link and take questions.",
      el: h("section", { class: "slide s-finale" },
        town,
        h("p", { class: "s-finale-k" }, "The factory mindset"),
        h("h2", { class: "s-finale-h" },
          h("span", { "--n": 0 }, "Agents are ", h("span", { class: "u-em" }, "power tools.")), " ",
          h("span", { "--n": 1 }, "Agentic workflows are ", h("span", { class: "u-em" }, "machine tools.")), " ",
          h("span", { "--n": 2 }, "Connected workflows are ", h("span", { class: "u-em" }, "production lines.")), " ",
          h("span", { "--n": 3 }, "Production lines create ", h("span", { class: "u-em" }, "factories."))),
        h("a", { class: "u-pill u-green s-finale-link", href: "https://github.github.com/gh-aw/", target: "_blank", rel: "noopener noreferrer" },
          "github.github.com/gh-aw →"),
        px([[1, 1, "u-green"], [2, 2, "u-green"], [3, 1, "u-mustard"]])),
      async enter() {
        const token = ++generation;
        if (town.firstChild || typeof CompressionStream !== "function") return;
        const src = await townUrl(!window.CracktroDeck.reducedMotion());
        if (token !== generation) return;
        const frame = h("iframe", { src, title: "RepoTown simulation (decorative)", tabindex: "-1", loading: "eager" });
        frame.addEventListener("load", () => frame.classList.add("on"), { once: true });
        town.replaceChildren(frame);
      },
      leave() {
        generation++;
        town.replaceChildren();
      },
    };
  },
});
