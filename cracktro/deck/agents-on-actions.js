window.CracktroDeck.slide({
  id: "agents-on-actions",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, frame }) => {
    const P = "s-agents-on-actions";
    const CSS = `
      .${P}-h { font-size: 104px; }
      .u-slide .${P}-lede { margin-top: 20px; max-width: none; font-size: 36px; }
      .${P}-scene { position: absolute; top: 350px; left: var(--u-mx); right: var(--u-mx);
        display: grid; grid-template-columns: 430px 244px minmax(0, 1fr); margin: 0; }
      .${P}-k { height: 46px; margin: 0; display: flex; align-items: flex-start; gap: 12px;
        font: 400 22px/1.2 var(--mono); letter-spacing: .1em; text-transform: uppercase; }
      .${P}-choices { display: grid; gap: 14px; margin: 0; padding: 0; list-style: none; }
      .${P}-choice { height: 76px; padding: 0 20px; border: 2px solid var(--u-rule);
        border-radius: var(--u-r); display: flex; align-items: center; gap: 14px; font-size: 34px; }
      .${P}-choice.is-example { border-color: var(--u-blue-ink); color: var(--u-blue-ink); }
      .${P}-dot { flex: 0 0 16px; height: 16px; border: 2px solid currentColor; border-radius: 50%; }
      .${P}-choice.is-example .${P}-dot { background: currentColor; }
      .${P}-tag { margin-left: auto; font: 400 18px/1 var(--mono); text-transform: uppercase; }
      .${P}-rails { display: block; width: 244px; height: 360px; margin-top: 46px; }
      .${P}-branch, .${P}-route { fill: none; stroke: var(--u-ink-3); stroke-width: 2; stroke-dasharray: 6 8; }
      .${P}-route { stroke: var(--u-blue-ink); stroke-width: 4; stroke-dasharray: none; }
      .${P}-head { fill: var(--u-blue-ink); }
      .${P}-run { border: 2px solid var(--u-blue-ink); border-radius: var(--u-r); overflow: hidden;
        background: color-mix(in srgb, var(--u-blue) 6%, var(--u-canvas)); }
      .${P}-run h3 { margin: 0; padding: 10px 24px; font: 400 48px/1.16 var(--display); }
      .${P}-guard { border-top: 2px solid var(--u-blue-ink); padding: 18px 24px 24px; }
      .${P}-guard .${P}-k { height: 36px; }
      .${P}-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 0; }
      .${P}-grid > div + div { border-left: 2px solid var(--u-rule); padding-left: 20px; }
      .${P}-grid dt, .${P}-cost dt { font-size: 32px; line-height: 1.15; }
      .${P}-grid dd, .${P}-cost dd { color: var(--u-ink-2); font-size: 24px; margin: 6px 0 0; }
      .${P}-billing { margin-top: 44px; }
      .${P}-cost { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 0; }
      .${P}-cost > div { border: 2px solid var(--u-ink-3); border-radius: var(--u-r); padding: 18px 24px; }
      .${P}-cost > div + div { border-color: var(--u-blue-ink); }
      .${P}-reveal.is-entering { animation: ${P}-reveal .38s cubic-bezier(.2,.8,.2,1) both; }
      @keyframes ${P}-reveal { from { opacity: 0; transform: translateY(10px); } }
      .motion-off .${P}-reveal.is-entering { animation: none; }
      @media (prefers-reduced-motion: reduce) { .${P}-reveal.is-entering { animation: none; } }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const heading = (text) => h("p", { class: `${P}-k` }, text);
    const terms = (className, entries) => h("dl", { class: `${P}-${className}` },
      entries.map(([term, desc]) => h("div", {}, h("dt", {}, term), h("dd", {}, desc))));
    const engines = h("div", {},
      heading("Pick one engine / examples"),
      h("ul", { class: `${P}-choices` },
        [["GitHub Copilot"], ["Claude Code"], ["OpenAI Codex"], ["Pi"]].map(([name, tag], i) =>
          h("li", { class: `${P}-choice${i === 0 ? " is-example" : ""}` },
            h("span", { class: `${P}-dot`, "aria-hidden": "true" }), name,
            tag ? h("span", { class: `${P}-tag` }, tag) : null))));
    const rails = s("svg", { class: `${P}-rails`, viewBox: "0 0 244 360", "aria-hidden": "true", focusable: "false" },
      s("defs", {}, s("marker", { id: `${P}-arrow`, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 4, markerHeight: 4, orient: "auto" },
        s("path", { class: `${P}-head`, d: "M0 0L10 5L0 10z", "data-cracktro-arrow": "ignore" }))),
      s("path", { class: `${P}-branch`, d: "M0 128H96Q132 128 160 83T216 38 M0 218H72Q108 218 144 128T216 38 M0 308H48Q90 308 132 173T216 38" }),
      s("path", { class: `${P}-route`, d: "M0 38H240", "marker-end": `url(#${P}-arrow)` }));
    const guard = h("div", { class: `${P}-guard ${P}-reveal` },
      heading("Workflow guardrails"),
      terms("grid", [["Firewalled", "Agent execution"], ["Read-only", "By default"], ["Safe outputs", "Declared, checked writes"]]));
    const billing = h("div", { class: `${P}-billing ${P}-reveal` },
      heading("Workflow costs"),
      terms("cost", [["Actions minutes", "Runner compute"], ["Model inference", "Integrated billing with Copilot"]]));
    const root = frame(`u-process ${P}`, eyebrow("GitHub Agentic Workflows"),
      h("h2", { class: `u-h ${P}-h` }, "Pick the agent. ", h("span", { class: "u-em" }, "Keep Actions.")),
      h("p", { class: `u-lede ${P}-lede` }, "Model options include GPT, Claude Opus and Gemini, depending on your engine and access."),
      h("div", { class: `${P}-scene` }, engines, rails,
        h("div", {},
          heading("Run the workflow"),
          h("div", { class: `${P}-run` }, h("h3", {}, "GitHub Actions"), guard),
          billing)));
    return {
      group: "process",
      notes:
        "What: Copilot is highlighted as the default, not a required engine. GitHub Agentic Workflows also document Claude Code, OpenAI Codex and Pi (engine: pi). Engine, inference provider and model are different choices. GPT, Claude Opus and Gemini are examples in the Copilot catalog; a workflow's options depend on credentials, entitlements and organization policy. GitHub Models and its inference API retired July 30, 2026; they are separate from Copilot.\nWhy: Actions is the common workflow runtime, and gh-aw adds a firewalled agent run, read-only repository access by default and declared safe outputs checked before writes. Actions minutes pay for runner compute. Copilot inference can use the organization's Copilot AI Credits when central billing is enabled on an org-owned repo, the workflow uses an eligible Actions token with copilot-requests: write, and the compiled lockfile is committed. When the workflow uses a provider's API key, that provider bills inference directly.\nWhen: After the prompt becomes a workflow, show one engine choice on the common Actions rail. Reveal guardrails, then the two costs side by side. Ask what makes this safe enough to leave running and advance to controlled explosions.",
      el: root,
      ...stepper(2, {
        onStep(k, n, opts) {
          const animate = how(k, n, opts) === "next" && !window.CracktroDeck.reducedMotion();
          [guard, billing].forEach((el, i) => {
            el.hidden = k <= i;
            el.classList.toggle("is-entering", animate && k === i + 1);
          });
        },
        describe: [
          "The GitHub Actions workflow reveals a firewalled agent run, read-only access by default and safe outputs for declared, checked writes.",
          "Two costs appear side by side: Actions minutes for runner compute and model inference with integrated billing through Copilot.",
        ],
      }),
    };
  },
});
