window.CracktroDeck.slide({
  id: "factory-in-our-pocket",
  scope: true,
  build: ({ h, eyebrow, stepper, how }) => {
    const css = `
      .pocket .u-h { margin: 0; font-size: 108px; line-height: 1.1; letter-spacing: -.04em; }
      .pocket-phone { position: relative; margin: 66px auto 52px; width: 1550px; height: 454px;
        box-sizing: border-box; border: 15px solid var(--u-ink); border-radius: 84px;
        background: white; color: var(--u-ink); }
      .pocket-phone::before, .pocket-phone::after { content: ""; position: absolute;
        top: 50%; transform: translateY(-50%); background: var(--u-ink); border-radius: 24px; }
      .pocket-phone::before { left: 20px; width: 34px; height: 134px; }
      .pocket-phone::after { right: 16px; width: 7px; height: 184px; }
      .pocket-line { position: absolute; inset: 0 100px; display: grid;
        grid-template-columns: 1fr auto 1fr auto 1fr; align-items: start; padding-top: 42px;
        text-align: center; font: 500 46px/1.2 var(--display); }
      .pocket-arrow { width: 0; display: flex; justify-content: center; color: var(--u-blue-ink); }
      .pocket-belt { position: absolute; bottom: 86px; left: 78px; right: 78px; height: 46px; box-sizing: border-box;
        border: 4px solid currentColor; border-radius: 32px; display: flex;
        align-items: center; justify-content: space-around; }
      .pocket-belt i { width: 20px; height: 20px; border: 3px solid currentColor; border-radius: 50%; }
      .pocket-ticket { position: absolute; bottom: 132px; left: 220px; width: 160px; height: 144px;
        border-radius: 20px; background: var(--u-blue-ink); color: white;
        display: grid; place-items: center; font: 600 66px/1 var(--mono); }
      .pocket-ticket span { grid-area: 1/1; }
      .pocket-ticket span:last-child, .pocket-review { opacity: 0; }
      .pocket-review { position: absolute; bottom: 25px; right: 0; width: 33.333%;
        color: var(--u-green); font: 500 36px/1.2 var(--display); }
      .pocket.ready .pocket-ticket { transform: translateX(880px); background: var(--u-green); }
      .pocket.ready .pocket-ticket span:first-child { opacity: 0; }
      .pocket.ready .pocket-ticket span:last-child, .pocket.ready .pocket-review { opacity: 1; }
      .pocket.moving .pocket-ticket { animation: pocket-transfer 1.8s both; }
      .pocket.moving .pocket-ticket span { transition: opacity .15s .82s; }
      .pocket.moving .pocket-review { transition: opacity .22s 1.65s; }
      @keyframes pocket-transfer {
        0% { transform: translateX(0); background: var(--u-blue-ink); }
        38%, 62% { transform: translateX(440px); background: var(--u-purple); }
        50% { transform: translateX(440px) scaleY(.78); transform-origin: bottom; }
        100% { transform: translateX(880px); background: var(--u-green); }
      }
      .pocket-copy { margin: 0; text-align: center; font: 400 56px/1.2 var(--display); letter-spacing: -.025em; }
      :is(.still, .motion-off) .pocket.moving * { animation: none; transition: none; }
      @media (prefers-reduced-motion: reduce) { .pocket.moving * { animation: none; transition: none; } }
    `;
    if (!document.getElementById("pocket-css")) document.head.append(h("style", { id: "pocket-css" }, css));
    const states = [
      "A prompt waits on the phone's production line. The cloud agent will write the code.",
      "The cloud agent turns the prompt into a pull request. The line stops for our review.",
    ];
    const line = h("div", { class: "pocket-phone", role: "img", "aria-label": states[0] },
      h("div", { class: "pocket-line" },
        h("span", {}, "Prompt"), h("span", { class: "pocket-arrow" }, "→"),
        h("span", {}, "Cloud agent"), h("span", { class: "pocket-arrow" }, "→"),
        h("span", {}, "PR (pull request)"),
        h("div", { class: "pocket-belt" }, ...Array.from({ length: 24 }, () => h("i"))),
        h("div", { class: "pocket-ticket" }, h("span", {}, ">_"), h("span", {}, "PR")),
        h("span", { class: "pocket-review" }, "Waiting for our review")));
    const scene = h("div", { class: "u-slide pocket" }, eyebrow(),
      h("h2", { class: "u-h" }, "A factory in our pocket"), line,
      h("p", { class: "pocket-copy" }, "We were producing software without writing the code ourselves."));
    return {
      group: "phone",
      el: h("div", { class: "slide" }, scene),
      notes: "What: We were producing software without writing the code ourselves.\nWhy: We supplied the intent and reviewed the change. The cloud agent wrote the code and opened a pull request.\nWhen: After the phone story, advance once. Let the pull request stop for review, then ask what else we would change about the production line.",
      ...stepper(1, {
        onStep(k, n, o) {
          const via = how(k, n, o);
          scene.classList.toggle("moving", k === 1 && via !== "enter" && via !== "still" && !window.CracktroDeck.reducedMotion());
          scene.classList.toggle("ready", k === 1);
          line.setAttribute("aria-label", states[k]);
        },
        describe: k => states[k],
      }),
    };
  },
});
