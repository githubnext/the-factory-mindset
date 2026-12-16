window.CracktroDeck.slide({
  id: "starts-with-a-prompt",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-starts-with-a-prompt";
    const aw = window.CracktroDeck.aw;
    const CSS = `
      .${P}-h { font-size: 92px; }
      .${P}-h > span { display: block; }
      .${P}-h .is-off { visibility: hidden; }
      .${P}-scene { position: absolute; top: 424px; left: var(--u-mx); right: var(--u-mx); margin: 0;
        display: grid; grid-template-columns: 416px 124px 392px 124px minmax(0, 1fr); }
      .${P}-scene > :nth-child(1) { grid-column: 1; } .${P}-scene > :nth-child(2) { grid-column: 2; }
      .${P}-scene > :nth-child(3) { grid-column: 3; } .${P}-scene > :nth-child(4) { grid-column: 4; }
      .${P}-scene > :nth-child(5) { grid-column: 5; }
      .${P}-scene > * { grid-row: 1; }
      .${P}-k { height: 46px; margin: 0; display: flex; align-items: flex-start; gap: 14px;
        font: 400 22px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; white-space: nowrap; }
      .${P}-k b { font-weight: 400; color: var(--u-ink-3); }
      .${P}-card { --u-c: var(--u-ink-3); box-sizing: border-box; height: 404px; border: 2px solid var(--u-c);
        border-radius: var(--u-r); overflow: hidden; }
      .${P}-skill { --u-c: var(--u-accent-ink); }
      .${P}-bar { box-sizing: border-box; height: 54px; display: flex; align-items: center; gap: 12px; padding: 0 22px;
        border-bottom: 2px solid var(--u-c); font: 400 22px/1 var(--mono); color: var(--u-ink-2); white-space: nowrap; }
      .${P}-real .${P}-bar { color: var(--u-ink); }
      .${P}-bar .u-pill { margin-left: auto; padding: 5px 12px; font-size: 19px; }
      .${P}-me { display: flex; gap: 16px; align-items: flex-start; padding: 24px 22px 0; }
      .${P}-av { flex: 0 0 64px; width: 64px; height: 64px; border-radius: 50%; border: 2px solid var(--u-ink); }
      .${P}-bubble { margin: 0; padding: 12px 18px; border: 2px solid var(--u-ink); border-radius: 4px 22px 22px 22px;
        font-size: 32px; line-height: 1.2; color: var(--u-ink); }
      .${P}-reply { margin: 20px 22px 0 102px; font: 400 24px/1.5 var(--mono); color: var(--u-ink-2); }
      .${P}-reply > span { display: block; }
      .${P}-reply > span::before { content: "✓ "; color: var(--u-ink-3); }
      .${P}-files { margin: 0; padding: 10px 22px; list-style: none; }
      .${P}-files li { box-sizing: border-box; height: 60px; display: flex; align-items: center; justify-content: space-between;
        gap: 12px; border-bottom: 2px solid var(--u-rule); font: 400 26px/1 var(--mono); }
      .${P}-files li:last-child { border-bottom: 0; }
      .${P}-files li:first-child { color: var(--u-accent-ink); }
      .${P}-files span { font: 400 24px/1 var(--sans); color: var(--u-ink-3); }
      .${P}-code { margin: 0; padding: 14px 22px; font: 400 24px/34px var(--mono); white-space: pre; color: var(--u-ink-2); }
      .${P}-code > span { display: block; }
      .${P}-code .is-skill { color: var(--u-accent-ink); margin: 0 -22px; padding: 0 22px;
        background: color-mix(in srgb, var(--u-accent) 10%, transparent); }
      .${P}-code .is-prompt { color: var(--u-ink); }
      .${P}-link { display: block; width: 124px; height: 450px; overflow: visible; }
      .${P}-wire { fill: none; stroke: var(--u-accent-ink); stroke-width: 3; }
      .${P}-head { fill: var(--u-accent-ink); }
      .${P}-word { font: 400 22px/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; fill: var(--u-accent-ink); }
      .${P}-lane { display: flex; align-items: center; gap: 16px; height: 64px; margin-top: 22px; font-size: 26px;
        color: var(--u-ink-2); white-space: nowrap; }
      .${P}-lane .u-pill { font-size: 19px; }
      .${P}-pr { display: flex; align-items: center; gap: 14px; }
      .${P}-pr .${P}-av { flex-basis: 52px; width: 52px; height: 52px; }
      .${P}-reveal.is-entering { animation: ${P}-reveal .42s cubic-bezier(.2,.8,.2,1) both; }
      .${P}-reveal.is-entering .${P}-wire { stroke-dasharray: 200; animation: ${P}-draw .55s ease-out both; }
      @keyframes ${P}-reveal { from { opacity: 0; transform: translateX(-14px); } }
      @keyframes ${P}-draw { from { stroke-dashoffset: 200; } }
      .motion-off .${P}-reveal.is-entering, .motion-off .${P}-reveal.is-entering .${P}-wire { animation: none; }
      @media (prefers-reduced-motion: reduce) {
        .${P}-reveal.is-entering, .${P}-reveal.is-entering .${P}-wire { animation: none; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const kicker = (n, text) => h("p", { class: `${P}-k` }, h("b", {}, n), text);
    const bar = (name, tag) => h("div", { class: `${P}-bar` }, name, tag ? h("span", { class: "u-pill" }, tag) : null);
    const lane = (pill, ...kids) => h("div", { class: `${P}-lane` }, h("span", { class: "u-pill" }, pill), ...kids);
    const mona = () => h("img", { class: `${P}-av`, src: aw.avatars.mona, alt: "" });
    // Arrows in scene coordinates (the kicker row is 46px): Reuse runs from the chat bubble to the SKILL.md row
    // (y 140); Automate runs from SKILL.md to the highlighted skills: lines of the workflow file (y 250).
    const link = (word, y0, y1) => h("div", { class: `${P}-reveal` },
      s("svg", { class: `${P}-link`, viewBox: "0 0 124 450", "aria-hidden": "true", focusable: "false" },
        s("defs", {}, s("marker", { id: `${P}-arrow-${word}`, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 4, markerHeight: 4, orient: "auto" },
          s("path", { class: `${P}-head`, d: "M0 0L10 5L0 10z", "data-cracktro-arrow": "ignore" }))),
        s("text", { class: `${P}-word`, x: 62, y: Math.min(y0, y1) - 22, "text-anchor": "middle" }, word),
        s("path", { class: `${P}-wire`, d: `M6 ${y0}C62 ${y0} 62 ${y1} 114 ${y1}`, "marker-end": `url(#${P}-arrow-${word})` })));

    const chat = h("div", {},
      kicker("01", "Chat"),
      h("div", { class: `${P}-card ${P}-real` },
        bar("This slide's real prompt"),
        h("div", { class: `${P}-me` }, mona(),
          h("p", { class: `${P}-bubble` }, "Add a slide on how the factory is built")),
        h("p", { class: `${P}-reply` }, h("span", {}, "slide drafted"), h("span", {}, "checks run"), h("span", {}, "preview ready"))),
      lane("One-off", "You, every time"));
    const reuse = link("Reuse", 196, 140);
    const skill = h("div", { class: `${P}-reveal` },
      kicker("02", "Skill"),
      h("div", { class: `${P}-card ${P}-skill` },
        bar("githubnext/cracktro"),
        h("ul", { class: `${P}-files` },
          [["SKILL.md", "instructions"], ["scaffold.mjs", "scripts"], ["verify/", "checks"], ["voice.md …", "references"]]
            .map(([file, role]) => h("li", {}, file, h("span", {}, role))))),
      lane("Reusable", "Anyone, any agent"));
    const automate = link("Automate", 140, 250);
    const code = [
      ["---"], ["on:"], ["  schedule: weekly"], ["skills:", "is-skill"],
      ["  - githubnext/cracktro/skills/cracktro@v0.5.4", "is-skill"], ["safe-outputs:"], ["  create-pull-request:"],
      ["---"], ["Refresh the deck's evidence slides.", "is-prompt"],
    ];
    const flow = h("div", { class: `${P}-reveal` },
      kicker("03", "Agentic workflow"),
      h("div", { class: `${P}-card` },
        bar(".github/workflows/refresh-deck.md", "Illustrative"),
        h("p", { class: `${P}-code` }, code.map(([line, cls]) => h("span", cls ? { class: cls } : {}, line)))),
      lane("Automated", h("span", { class: `${P}-pr` }, "Pull request →", mona(), "you review")));

    const reuseIt = h("span", {}, "Reuse it.");
    const automateIt = h("span", {}, " Then automate it.");
    const root = frame(`u-process ${P}`, eyebrow("How a factory is built"),
      h("h2", { class: `u-h ${P}-h` },
        h("span", {}, "Every factory starts with a prompt."),
        h("span", { class: "u-em" }, reuseIt, automateIt)),
      h("div", { class: `${P}-scene` }, chat, reuse, skill, automate, flow));
    const stages = [[reuse, skill], [automate, flow]];
    return {
      group: "process",
      notes:
        "What: Every factory starts with a prompt. Solve the task once in chat with an agent; capture what worked as a skill, a folder of instructions, scripts and references (SKILL.md) that an agent loads on demand; then an agentic workflow declares that skill in its skills: frontmatter, which gh-aw installs before the agent runs, and runs it on a trigger, ending in a pull request you review. The prompt shown is the real request that produced this slide, and the skill is the cracktro skill that builds this deck. The workflow file is illustrative.\nWhy: Factories are not a platform project up front. They grow from one-off chat to reusable skill to automated workflow, so each stage reuses the last one's work.\nWhen: Close the Agents are Power Tools band by showing how a prompt becomes a reusable process. Show the chat, reveal the skill (reuse), then the workflow and its pull request (automate). Ask what to call a process that brings people and agents together to build software, then advance to the factory definition.",
      el: root,
      ...stepper(2, {
        onStep(k, n, opts) {
          const animate = how(k, n, opts) === "next" && !window.CracktroDeck.reducedMotion();
          stages.forEach((els, i) => els.forEach((el) => {
            el.hidden = k <= i;
            el.classList.toggle("is-entering", animate && k === i + 1);
          }));
          [reuseIt, automateIt].forEach((el, i) => el.classList.toggle("is-off", k <= i));
        },
        describe: [
          "\"Reuse it.\" joins the heading. A Reuse arrow runs from the chat prompt to a skill card: the githubnext/cracktro skill folder with SKILL.md instructions, scripts, checks and reference guides. Its lane reads Reusable: anyone, any agent.",
          "\"Then automate it.\" completes the heading. An Automate arrow runs from SKILL.md to the highlighted skills: lines of an illustrative agentic workflow file that runs weekly and may create a pull request. Its lane reads Automated: pull request, you review.",
        ],
      }),
    };
  },
});
