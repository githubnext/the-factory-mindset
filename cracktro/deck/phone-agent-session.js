window.CracktroDeck.slide({
  id: "phone-agent-session",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow }) => {
    const P = "s-phone-agent-session";
    // Before/after split of one job: the dead laptop used to hold both halves (write the code, decide what ships).
    // After, the agent's panel takes the writing, the phone keeps the decision, and the stamp lands on the phone.
    // The phone is the hero: it grows on the last step while the agent's panel shrinks and fades.
    const CSS = `
      .${P} { --${P}-ink: var(--u-ink); --${P}-mute: var(--u-ink-3); }
      .${P} .${P}-title { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 96px; margin: 0; font-size: 60px;
        line-height: 1.28; letter-spacing: -.025em; }
      .${P}-title span { display: block; animation: ${P}-rise .7s cubic-bezier(.2,.8,.2,1) both; }
      .${P} .${P}-title .u-em { color: var(--u-green); animation-delay: .25s; }
      .${P}-stage { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 268px; height: 752px;
        color: var(--${P}-ink); }
      .${P}-ctx { position: absolute; left: 0; top: 22px; margin: 0; color: var(--${P}-mute);
        font: 400 22px/1 var(--mono); letter-spacing: .1em; }
      .${P} .${P}-tag { position: absolute; right: 0; top: 12px; --u-c: var(--u-ink-3); color: var(--${P}-mute); font-size: 20px; }
      .${P}-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
      .${P}-way { opacity: 0; transition: opacity .35s ease; }
      .${P}-way path { fill: none; stroke: currentColor; stroke-width: 11; stroke-linejoin: round; }
      .${P}-way .${P}-line { stroke-dasharray: 1; stroke-dashoffset: 1; }
      .${P}-way .${P}-head { fill: currentColor; stroke-width: 6; opacity: 0; }
      .${P}-way text { fill: currentColor; font: 500 34px/1 var(--display); }
      .${P}-task { color: var(--u-blue-ink); }
      .${P}-back { color: var(--u-green); }
      .${P}.is-s1:not(.is-s2) .${P}-task, .${P}.is-s2 .${P}-back { opacity: 1; }
      .${P}.is-s1 .${P}-task .${P}-line { stroke-dashoffset: 0; transition: stroke-dashoffset .5s ease .1s; }
      .${P}.is-s1 .${P}-task .${P}-head { opacity: 1; transition: opacity .15s ease .5s; }
      .${P}.is-s2 .${P}-back .${P}-line { stroke-dashoffset: 0; transition: stroke-dashoffset .7s ease .3s; }
      .${P}.is-s2 .${P}-back .${P}-head { opacity: 1; transition: opacity .15s ease .9s; }

      .${P}-old { position: absolute; left: 30px; top: 170px; width: 360px; transition: opacity .6s ease; }
      .${P}.is-s1 .${P}-old { opacity: .6; }
      .${P}.is-s2 .${P}-old { opacity: .3; }
      .${P}-laptop { transform: rotate(-3deg); }
      .${P}-lid { box-sizing: border-box; height: 220px; padding: 14px; border: 3px solid var(--u-ink); border-radius: 16px 16px 4px 4px;
        background: #24292f; }
      .${P}-lcd { position: relative; height: 100%; border-radius: 6px; background: #05080d; overflow: hidden; }
      .${P}-lcd::after { content: ""; position: absolute; inset: 0; background: #9fc8f5;
        opacity: 0; animation: ${P}-die 1.1s steps(1, end) .15s both; }
      .${P}-batt { position: absolute; left: 50%; top: 50%; z-index: 1; display: flex; align-items: center; gap: 14px;
        transform: translate(-50%, -50%); color: #f85149; font: 400 22px/1 var(--mono); letter-spacing: .1em;
        animation: ${P}-fade .4s ease 1.2s both; }
      .${P}-batt i { position: relative; width: 52px; height: 26px; border: 3px solid currentColor; border-radius: 5px; }
      .${P}-batt i::before { content: ""; position: absolute; left: 3px; top: 3px; bottom: 3px; width: 6px; border-radius: 2px;
        background: currentColor; }
      .${P}-batt i::after { content: ""; position: absolute; right: -9px; top: 6px; width: 4px; height: 8px; border-radius: 0 2px 2px 0;
        background: currentColor; }
      .${P}-base { height: 18px; margin: 0 -24px; border-radius: 4px 4px 16px 16px; background: var(--u-ink-2); }

      .${P}-phone { position: absolute; left: 610px; top: -4px; box-sizing: border-box; width: 340px; height: 570px; padding: 10px;
        border: 3px solid var(--u-ink); border-radius: 44px; background: #fff;
        scale: 1.08; transform-origin: 50% 0; transition: scale .8s cubic-bezier(.3,1.2,.5,1) .2s;
        animation: ${P}-wake .7s cubic-bezier(.2,.8,.2,1) 1.05s both; }
      .${P}.is-s2 .${P}-phone { scale: 1.2; }
      .${P}-notch { position: absolute; top: 20px; left: 50%; z-index: 3; width: 84px; height: 22px; border-radius: 12px;
        background: var(--u-ink); transform: translateX(-50%); }
      .${P}-screen { position: relative; box-sizing: border-box; height: 100%; overflow: hidden; border: 2px solid var(--u-rule);
        border-radius: 34px; background: #fff; }
      .${P}-pane { position: absolute; inset: 0; box-sizing: border-box; display: flex; flex-direction: column;
        padding: 64px 20px 24px; transition: transform .7s cubic-bezier(.6,0,.2,1), opacity .5s ease; }
      .${P}-k { margin: 0 0 14px; color: var(--${P}-mute); font: 400 18px/1.2 var(--mono); letter-spacing: .08em; }
      .${P}-prompt { margin: 0; padding: 18px; border: 2px solid var(--u-blue); border-radius: 16px; background: #fff;
        font: 400 28px/1.2 var(--display); }
      .${P}-go { display: flex; align-items: center; justify-content: center; height: 66px; margin-top: auto;
        border-radius: 16px; background: var(--u-blue-dk); color: #fff; font: 500 24px/1 var(--display);
        outline: 3px solid #168ffb00; animation: ${P}-ping 1.6s ease-out 2s 2 both; }
      .${P}-pane-b, .${P}-pane-c { transform: translateX(105%); }
      .${P}-other { flex: 1; display: grid; gap: 14px; align-content: start; }
      .${P}-other i { display: block; height: 22px; border-radius: 8px; background: var(--u-rule); }
      .${P}-other i:nth-child(1) { height: 110px; background: #e6efff; }
      .${P}-other i:nth-child(3) { width: 70%; } .${P}-other i:nth-child(5) { width: 50%; }
      .${P}-sent { margin: 0; color: var(--u-blue-ink); font: 400 17px/1 var(--mono); letter-spacing: .1em; }
      .${P}.is-s1 .${P}-pane-a { transform: translateX(-105%); opacity: 0; }
      .${P}.is-s1 .${P}-pane-b { transform: none; transition-delay: .4s; }
      .${P}.is-s2 .${P}-pane-b { transform: translateX(-105%); opacity: 0; transition-delay: 0s; }
      .${P}.is-s2 .${P}-pane-c { transform: none; transition-delay: .5s; }
      .${P}-pane-c h3 { margin: 0 0 14px; color: var(--u-ink); font: 500 28px/1.1 var(--display); letter-spacing: -.01em; }
      .${P}-pane-c .${P}-k { color: var(--u-green-ink); }
      .${P}-diff { margin: 0; padding: 12px 14px; border: 1px solid var(--u-rule); border-radius: 12px; background: var(--u-canvas);
        color: var(--u-green-ink); font: 400 17px/1.5 var(--mono); }
      .${P}-diff span { display: block; }
      .${P}-bubble { margin: 14px 0 0 18px; padding: 12px 16px; border: 2px solid var(--u-blue); border-radius: 18px 18px 18px 4px;
        background: #e6efff; color: var(--u-ink); font: 400 22px/1.2 var(--display); opacity: 0; transform: translateX(30px);
        transition: opacity .4s ease 1.3s, transform .5s cubic-bezier(.2,.8,.2,1) 1.3s; }
      .${P}-bubble small { display: block; margin-bottom: 6px; color: var(--${P}-mute); font: 400 17px/1 var(--mono); letter-spacing: .04em; }
      .${P}.is-s2 .${P}-bubble { opacity: 1; transform: none; }
      .${P}-stamp { position: absolute; left: -76px; bottom: 12px; z-index: 4; padding: 18px 28px; border: 5px solid #fff; border-radius: 16px;
        background: var(--u-green); color: #fff; font: 500 46px/1 var(--display); letter-spacing: -.015em; white-space: nowrap;
        box-shadow: 0 14px 30px #0b3d1a33; opacity: 0; transform: rotate(-8deg) scale(2.2);
        transition: opacity .15s ease 2s, transform .4s cubic-bezier(.3,1.5,.5,1) 2s; }
      .${P}.is-s2 .${P}-stamp { opacity: 1; transform: rotate(-8deg); }

      .${P}-agent { position: absolute; left: 1180px; top: 100px; width: 612px; transform-origin: 100% 30%;
        transition: transform .8s cubic-bezier(.6,0,.2,1), opacity .6s ease; }
      .${P}.is-s2 .${P}-agent { transform: scale(.72); opacity: .5; }
      .${P}-desk { box-sizing: border-box; padding: 28px 28px 20px; border: 3px solid var(--u-muted); border-radius: 22px;
        background: #fff; transition: border-color .5s ease; }
      .${P}.is-s1 .${P}-desk { border-color: var(--u-blue); }
      .${P}.is-s2 .${P}-desk { border-color: var(--u-muted); }
      .${P}-ah { display: flex; align-items: center; justify-content: space-between; margin: 0 0 22px; color: var(--${P}-mute);
        font: 400 22px/1 var(--mono); letter-spacing: .06em; }
      .${P}-state { display: inline-flex; align-items: center; gap: 10px; color: var(--u-ink-3); transition: color .3s ease; }
      .${P}-state i { width: 12px; height: 12px; border-radius: 50%; background: currentColor; }
      .${P}-state b { font-weight: 400; }
      .${P}-state .is-run, .${P}-state .is-done { display: none; }
      .${P}.is-s1 .${P}-state { color: var(--u-blue-ink); }
      .${P}.is-s1 .${P}-state .is-run, .${P}.is-s2 .${P}-state .is-done { display: inline; }
      .${P}.is-s1 .${P}-state .is-idle, .${P}.is-s2 .${P}-state .is-run { display: none; }
      .${P}.is-s2 .${P}-state { color: var(--u-green-ink); }
      .${P}-code { counter-reset: ln; font: 400 26px/1 var(--mono); }
      .${P}-code > div { display: flex; align-items: center; gap: 18px; height: 58px; counter-increment: ln; }
      .${P}-code > div::before { content: counter(ln); width: 28px; text-align: right; color: var(--u-muted); }
      .${P}-code > div > * { transform-origin: 0 50%; transform: scaleX(0); opacity: 0;
        transition: transform .35s ease, opacity .2s ease; }
      .${P}-code i { display: block; height: 18px; border-radius: 6px; background: var(--u-rule); }
      .${P}-code span { color: var(--u-green-ink); white-space: nowrap; }
      .${P}.is-s1 .${P}-code > div > * { transform: none; opacity: 1; }
      ${Array.from({ length: 5 }, (_, i) => `.${P}.is-s1 .${P}-code > div:nth-child(${i + 1}) > * { transition-delay: ${(0.9 + i * 0.36).toFixed(2)}s; }`).join("\n      ")}
      .${P}-cursor { display: inline-block; width: 14px; height: 26px; margin-left: 6px; background: var(--u-blue); opacity: 0; }
      .${P}.is-s1 .${P}-code .${P}-cursor { opacity: 0; transform: none; }
      .${P}.is-s1:not(.is-s2) .${P}-code .${P}-cursor { animation: ${P}-blink 1s steps(1, end) 2.7s var(--${P}-loops, infinite); }
      .${P}-foot { margin: 0; font: 500 40px/1.1 var(--display); letter-spacing: -.015em; white-space: nowrap; }
      .${P}-old .${P}-foot { margin-top: 34px; font-weight: 400; }
      .${P}-did { opacity: 0; translate: 0 14px; transition: opacity .3s ease, translate .4s ease; }
      .${P}-agent .${P}-did { margin-top: 24px; color: var(--u-blue-ink); }
      .${P}-mine { position: absolute; left: 480px; top: 692px; width: 600px; color: var(--u-green-ink); text-align: center; }
      .${P}.is-s1 .${P}-agent .${P}-did, .${P}.is-s2 .${P}-mine { opacity: 1; translate: 0 0; }
      .${P}.is-s1:not(.is-s2) .${P}-agent .${P}-did { transition-delay: 2.8s; }
      .${P}.is-s2 .${P}-mine { transition-delay: 2.3s; }

      @keyframes ${P}-rise { from { opacity: 0; transform: translateY(22px); } }
      @keyframes ${P}-fade { from { opacity: 0; } }
      @keyframes ${P}-die { 0% { opacity: .9; } 30% { opacity: .2; } 40% { opacity: .75; } 55% { opacity: .05; }
        62% { opacity: .5; } 75%, 100% { opacity: 0; } }
      @keyframes ${P}-wake { from { opacity: .15; transform: translateY(16px) scale(.97); } }
      @keyframes ${P}-ping { 0% { outline-color: #168ffb; outline-offset: 0; } 70%, 100% { outline-color: #168ffb00; outline-offset: 14px; } }
      @keyframes ${P}-blink { 0% { opacity: 1; } 50% { opacity: 0; } 100% { opacity: 1; } }
      .${P}.is-still *, .motion-off .${P} * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) {
        .${P}, .${P} * { transition: none !important; animation: none !important; }
      }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const laptop = h("div", { class: `${P}-laptop`, "aria-hidden": "true" },
      h("div", { class: `${P}-lid` },
        h("div", { class: `${P}-lcd` }, h("span", { class: `${P}-batt` }, h("i", {}), "0%"))),
      h("div", { class: `${P}-base` }));

    const phone = h("div", { class: `${P}-phone` },
      h("span", { class: `${P}-notch`, "aria-hidden": "true" }),
      h("div", { class: `${P}-screen` },
        h("div", { class: `${P}-pane ${P}-pane-a` },
          h("p", { class: `${P}-k` }, "NEW TASK"),
          h("p", { class: `${P}-prompt` }, "Add retry guidance to the sample."),
          h("div", { class: `${P}-go` }, "Assign to agent ↗")),
        h("div", { class: `${P}-pane ${P}-pane-b` },
          h("p", { class: `${P}-k` }, "MEANWHILE · ANOTHER TASK"),
          h("div", { class: `${P}-other`, "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("i"), h("i")),
          h("p", { class: `${P}-sent` }, "● Handed off")),
        h("div", { class: `${P}-pane ${P}-pane-c` },
          h("p", { class: `${P}-k` }, "PULL REQUEST · REVIEW"),
          h("h3", {}, "Retry guidance for the sample"),
          h("p", { class: `${P}-diff` },
            h("span", {}, "+ explain when retries stop"),
            h("span", {}, "+ keep the final error visible")),
          h("p", { class: `${P}-bubble` }, h("small", {}, "MY REVIEW COMMENT"), "Show when retries stop?"))),
      h("span", { class: `${P}-stamp` }, "I decide what ships"));

    const line = w => h("div", {}, h("i", { style: `width:${w}px` }));
    const add = t => h("div", {}, h("span", {}, t));
    const agent = h("div", { class: `${P}-agent` },
      h("div", { class: `${P}-desk` },
        h("p", { class: `${P}-ah` }, h("span", {}, "CLOUD AGENT"),
          h("span", { class: `${P}-state` }, h("i", { "aria-hidden": "true" }),
            h("b", { class: "is-idle" }, "STANDING BY"),
            h("b", { class: "is-run" }, "WRITING THE CODE"), h("b", { class: "is-done" }, "PULL REQUEST OPEN"))),
        h("div", { class: `${P}-code`, "aria-hidden": "true" },
          line(380), add("+ explain when retries stop"), line(260),
          add("+ keep the final error visible"),
          h("div", {}, h("i", { style: "width:180px" }), h("b", { class: `${P}-cursor` })))),
      h("p", { class: `${P}-foot ${P}-did` }, "Wrote the code"));

    const way = (cls, d, head, label, x, y) => s("g", { class: `${P}-way ${cls}` },
      s("path", { class: `${P}-line`, d, pathLength: 1 }), s("path", { class: `${P}-head`, d: head }),
      s("text", { x, y, "text-anchor": "middle" }, label));
    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1792 752", "aria-hidden": "true", focusable: "false" },
      way(`${P}-task`, "M984 250H1130", "M1128 222L1164 250L1128 278Z", "Task", 1066, 214),
      way(`${P}-back`, "M1334 300H1056", "M1062 262L1006 300L1062 338Z", "Pull request", 1176, 258));

    const title = h("h2", { class: `u-h ${P}-title` },
      h("span", {}, "With a dead laptop, the agent wrote the code —"), " ",
      h("span", { class: "u-em" }, "and I still decided what shipped."));
    const root = h("div", { class: "slide" },
      h("div", { class: `u-slide ${P}` }, eyebrow(), title,
        h("section", { class: `${P}-stage`, "aria-label": "Illustrative: the laptop is dead; a phone hands a coding task to a cloud agent that writes the code, and the pull request comes back to the phone, where the person reviews it and decides what ships" },
          h("p", { class: `${P}-ctx` }, "SUMMER 2025  ·  TRAVELING"),
          h("span", { class: `u-pill ${P}-tag` }, "Illustrative mock-up"),
          h("div", { class: `${P}-old` }, laptop, h("p", { class: `${P}-foot` }, "No dev machine")), agent, svg, phone,
          h("p", { class: `${P}-foot ${P}-did ${P}-mine` }, "Decided what shipped"))));
    const slideEl = root.firstChild;
    const loops = window.CracktroDeck.animationLoops();
    slideEl.style.setProperty(`--${P}-loops`, loops === Infinity ? "infinite" : String(loops));

    const paint = k => {
      slideEl.classList.toggle("is-s1", k >= 1);
      slideEl.classList.toggle("is-s2", k >= 2);
    };
    const SAY = [
      "The laptop is dead: no dev machine. The phone shows a new task, ready to assign to the agent.",
      "The task goes to the cloud agent, which writes the code while the phone moves on to another task.",
      "The pull request comes back to the phone; I review it, leave a comment, and the 'I decide what ships' stamp lands on the phone.",
    ];
    const st = stepper(2, {
      onStep: (k, n, o) => {
        const via = how(k, n, o);
        const jump = via === "still" || (via === "enter" && k > 0) || window.CracktroDeck.reducedMotion();
        slideEl.classList.toggle("is-still", jump);
        if (via === "enter" && k === 0 && !jump) {
          // replay the blackout: restart one-shot keyframes on forward entry
          slideEl.classList.add("is-still");
          paint(k);
          void slideEl.offsetWidth;
          slideEl.classList.remove("is-still");
          return;
        }
        paint(k);
        if (via === "enter" && k > 0 && !window.CracktroDeck.reducedMotion()) {
          void slideEl.offsetWidth;
          slideEl.classList.remove("is-still");
        }
      },
      describe: k => SAY[k],
    });
    return {
      group: "phone",
      notes:
        "What: Traveling with a dead laptop, I assigned a coding task to a cloud agent from my phone, switched to another task while it wrote the code, then reviewed the pull request on the phone, left a comment, and decided what shipped. The interface is an illustrative mock-up, not a specific product screen or a completion-time claim.\nWhy: The keyboard moved to the agent; the shipping decision stayed with the person.\nWhen: Immediately after the title. Next hands the task to the agent and the code fills its panel; the second Next returns the pull request to the phone and lands 'I decide what ships'. Then hand off to the outside lens on rebuilding work rather than accelerating the old workflow.",
      el: root,
      ...st,
    };
  },
});
