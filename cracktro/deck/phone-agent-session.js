window.CracktroDeck.slide({
  id: "phone-agent-session",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow, uid, url }) => {
    const P = "s-phone-agent-session";
    // Before/after split of one job: the dead laptop used to hold both halves (write the code, decide what ships).
    // After, the agent's panel takes the writing, the phone keeps the decision, and the stamp lands on the phone.
    const CSS = `
      .${P} { --${P}-ink: var(--u-ink); --${P}-mute: var(--u-ink-3); }
      .${P} .${P}-title { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 96px; margin: 0; font-size: 60px;
        line-height: 1.28; letter-spacing: -.025em; }
      .${P}-title span { display: block; animation: ${P}-rise .7s cubic-bezier(.2,.8,.2,1) both; }
      .${P} .${P}-title .u-em { color: var(--u-green); animation-delay: .25s; }
      .${P}-stage { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 268px; height: 752px;
        overflow: hidden; box-sizing: border-box; border: 2px solid var(--u-rule); border-radius: 28px; color: var(--${P}-ink);
        background: var(--u-canvas); }
      .${P}-ctx { position: absolute; left: 40px; top: 30px; margin: 0; color: var(--${P}-mute);
        font: 400 20px/1 var(--mono); letter-spacing: .14em; }
      .${P} .${P}-tag { position: absolute; right: 36px; top: 22px; --u-c: var(--u-ink-3); color: var(--${P}-mute); font-size: 18px; }
      .${P}-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
      .${P}-arc { fill: none; stroke-width: 4; stroke-linecap: round; opacity: 0; transition: opacity .5s ease; }
      .${P}-arc-up { stroke: var(--u-blue); }
      .${P}-arc-down { stroke: var(--u-green); }
      .${P}-tip-up { fill: var(--u-blue); }
      .${P}-tip-down { fill: var(--u-green); }
      .${P}.is-s1 .${P}-arc-up, .${P}.is-s2 .${P}-arc-down { opacity: 1; }
      .${P}.is-s2 .${P}-arc-up { opacity: .3; }
      .${P}.is-s2 .${P}-arc-down { transition-delay: .2s; }
      .${P}-arcl { font: 400 17px/1 var(--mono); letter-spacing: .1em; opacity: 0; transition: opacity .4s ease .3s; }
      .${P}-arcl-up { fill: var(--u-blue-ink); }
      .${P}-arcl-down { fill: var(--u-green-ink); }
      .${P}.is-s1 .${P}-arcl-up, .${P}.is-s2 .${P}-arcl-down { opacity: 1; }
      .${P}.is-s2 .${P}-arcl-up { opacity: .35; }

      .${P}-laptop { position: absolute; left: 40px; top: 300px; width: 360px; transform: rotate(-3deg); }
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

      .${P}-phone { position: absolute; left: 520px; top: 64px; box-sizing: border-box; width: 340px; height: 570px; padding: 10px;
        border: 3px solid var(--u-ink); border-radius: 44px; background: #fff;
        animation: ${P}-wake .7s cubic-bezier(.2,.8,.2,1) 1.05s both; }
      .${P}-notch { position: absolute; top: 20px; left: 50%; z-index: 3; width: 84px; height: 22px; border-radius: 12px;
        background: var(--u-ink); transform: translateX(-50%); }
      .${P}-screen { position: relative; box-sizing: border-box; height: 100%; overflow: hidden; border: 2px solid var(--u-rule);
        border-radius: 34px; background: #fff; }
      .${P}-pane { position: absolute; inset: 0; box-sizing: border-box; display: flex; flex-direction: column;
        padding: 64px 20px 24px; transition: transform .7s cubic-bezier(.6,0,.2,1), opacity .5s ease; }
      .${P}-k { margin: 0 0 14px; color: var(--${P}-mute); font: 400 17px/1.2 var(--mono); letter-spacing: .12em; }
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
      .${P}-bubble small { display: block; margin-bottom: 6px; color: var(--${P}-mute); font: 400 14px/1 var(--mono); letter-spacing: .12em; }
      .${P}.is-s2 .${P}-bubble { opacity: 1; transform: none; }
      .${P}-stamp { position: absolute; left: -46px; bottom: 18px; z-index: 4; padding: 18px 28px; border: 5px solid #fff; border-radius: 16px;
        background: var(--u-green); color: #fff; font: 500 42px/1 var(--display); letter-spacing: -.015em; white-space: nowrap;
        box-shadow: 0 14px 30px #0b3d1a33; opacity: 0; transform: rotate(-8deg) scale(2.2);
        transition: opacity .15s ease 2s, transform .4s cubic-bezier(.3,1.5,.5,1) 2s; }
      .${P}.is-s2 .${P}-stamp { opacity: 1; transform: rotate(-8deg); }

      .${P}-agent { position: absolute; left: 1010px; top: 76px; box-sizing: border-box; width: 736px; height: 540px; padding: 26px 30px;
        border: 2px solid var(--u-muted); border-radius: 22px; background: #fff; transition: border-color .5s ease; }
      .${P}.is-s1 .${P}-agent { border-color: var(--u-blue); }
      .${P}.is-s2 .${P}-agent { border-color: var(--u-muted); }
      .${P}-ah { display: flex; align-items: center; justify-content: space-between; margin: 0 0 22px; color: var(--${P}-mute);
        font: 400 20px/1 var(--mono); letter-spacing: .14em; }
      .${P}-state { display: inline-flex; align-items: center; gap: 10px; color: var(--u-ink-3); transition: color .3s ease; }
      .${P}-state i { width: 12px; height: 12px; border-radius: 50%; background: currentColor; }
      .${P}-state b { font-weight: 400; }
      .${P}-state .is-run, .${P}-state .is-done { display: none; }
      .${P}.is-s1 .${P}-state { color: var(--u-blue-ink); }
      .${P}.is-s1 .${P}-state .is-run, .${P}.is-s2 .${P}-state .is-done { display: inline; }
      .${P}.is-s1 .${P}-state .is-idle, .${P}.is-s2 .${P}-state .is-run { display: none; }
      .${P}.is-s2 .${P}-state { color: var(--u-green-ink); }
      .${P}-code { counter-reset: ln; font: 400 24px/1 var(--mono); }
      .${P}-code > div { display: flex; align-items: center; gap: 20px; height: 44px; counter-increment: ln; }
      .${P}-code > div::before { content: counter(ln); width: 28px; text-align: right; color: var(--u-muted); }
      .${P}-code > div > * { transform-origin: 0 50%; transform: scaleX(0); opacity: 0;
        transition: transform .35s ease, opacity .2s ease; }
      .${P}-code i { display: block; height: 18px; border-radius: 6px; background: var(--u-rule); }
      .${P}-code span { color: var(--u-green-ink); white-space: nowrap; }
      .${P}.is-s1 .${P}-code > div > * { transform: none; opacity: 1; }
      ${Array.from({ length: 9 }, (_, i) => `.${P}.is-s1 .${P}-code > div:nth-child(${i + 1}) > * { transition-delay: ${(0.9 + i * 0.22).toFixed(2)}s; }`).join("\n      ")}
      .${P}-cursor { display: inline-block; width: 14px; height: 26px; margin-left: 6px; background: var(--u-blue); opacity: 0; }
      .${P}.is-s1 .${P}-code .${P}-cursor { opacity: 0; transform: none; }
      .${P}.is-s1:not(.is-s2) .${P}-code .${P}-cursor { animation: ${P}-blink 1s steps(1, end) 2.9s var(--${P}-loops, infinite); }
      .${P}-pr { position: absolute; left: 30px; right: 30px; bottom: 26px; display: flex; align-items: center; gap: 14px;
        padding: 16px 20px; border: 2px solid var(--u-green); border-radius: 14px; color: var(--u-green-ink);
        font: 400 20px/1 var(--mono); letter-spacing: .1em; opacity: 0; transform: translateY(16px);
        transition: opacity .4s ease, transform .5s cubic-bezier(.2,1.3,.4,1); }
      .${P}.is-s2 .${P}-pr { opacity: 1; transform: none; }

      .${P}-ledger { position: absolute; top: 650px; margin: 0; padding-top: 14px; border-top: 3px solid var(--u-rule);
        color: var(--u-ink-3); font: 400 28px/1.1 var(--display); transition: color .4s ease, border-color .4s ease; }
      .${P}-ledger b { display: block; margin-bottom: 8px; font: 400 17px/1 var(--mono); letter-spacing: .14em; }
      .${P}-l0 { left: 40px; width: 400px; color: var(--${P}-ink); border-color: var(--u-ink-3); }
      .${P}-l1 { left: 500px; width: 380px; }
      .${P}-l2 { left: 1010px; width: 736px; }
      .${P}.is-s1 .${P}-l0 { color: var(--u-ink-3); border-color: var(--u-rule); }
      .${P}.is-s1 .${P}-l2 { color: var(--${P}-ink); border-color: var(--u-blue); transition-delay: .8s; }
      .${P}.is-s2 .${P}-l2 { color: var(--u-ink-2); border-color: var(--u-muted); transition-delay: 0s; }
      .${P}.is-s2 .${P}-l1 { color: var(--u-green-ink); border-color: var(--u-green); transition-delay: 2s; }
      .${P}-l1 strong { font-weight: 600; }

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
      h("p", { class: `${P}-ah` }, h("span", {}, "CLOUD AGENT"),
        h("span", { class: `${P}-state` }, h("i", { "aria-hidden": "true" }),
          h("b", { class: "is-idle" }, "STANDING BY"),
          h("b", { class: "is-run" }, "WRITING THE CODE"), h("b", { class: "is-done" }, "PR OPEN · YOUR CALL"))),
      h("div", { class: `${P}-code`, "aria-hidden": "true" },
        line(300), line(420), add("+ explain when retries stop"), line(260), line(380),
        add("+ keep the final error visible"), line(340),
        h("div", {}, h("i", { style: "width:180px" }), h("b", { class: `${P}-cursor` }))),
      h("p", { class: `${P}-pr` }, "● PULL REQUEST OPENED → BACK TO THE PHONE"));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1792 752", "aria-hidden": "true", focusable: "false" },
      s("defs", {},
        s("marker", { id: uid("up"), viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 4, markerHeight: 4, orient: "auto" },
          s("path", { class: `${P}-tip-up`, d: "M0 0L10 5L0 10z" })),
        s("marker", { id: uid("dn"), viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 4, markerHeight: 4, orient: "auto" },
          s("path", { class: `${P}-tip-down`, d: "M0 0L10 5L0 10z" }))),
      s("path", { class: `${P}-arc ${P}-arc-up`, d: "M 872 190 C 920 110 960 110 998 150", "marker-end": url("up") }),
      s("text", { class: `${P}-arcl ${P}-arcl-up`, x: 935, y: 98, "text-anchor": "middle" }, "TASK"),
      s("path", { class: `${P}-arc ${P}-arc-down`, d: "M 998 570 C 960 625 920 615 876 556", "marker-end": url("dn") }),
      s("text", { class: `${P}-arcl ${P}-arcl-down`, x: 935, y: 636, "text-anchor": "middle" }, "PR"));

    const title = h("h2", { class: `u-h ${P}-title` },
      h("span", {}, "With my laptop dead, the agent wrote the code —"), " ",
      h("span", { class: "u-em" }, "and I still decided what shipped."));
    const root = h("div", { class: "slide" },
      h("div", { class: `u-slide ${P}` }, eyebrow(), title,
        h("section", { class: `${P}-stage`, "aria-label": "Illustrative: the laptop is dead; a phone hands a coding task to a cloud agent that writes the code, and the pull request comes back to the phone, where the person reviews it and decides what ships" },
          h("p", { class: `${P}-ctx` }, "SUMMER 2025  ·  TRAVELING"),
          h("span", { class: `u-pill ${P}-tag` }, "Illustrative mock-up"),
          laptop, agent, phone, svg,
          h("p", { class: `${P}-ledger ${P}-l0` }, h("b", {}, "BEFORE"), "No dev machine"),
          h("p", { class: `${P}-ledger ${P}-l1` }, h("b", {}, "AFTER · ME"), h("strong", {}, "Decided what shipped")),
          h("p", { class: `${P}-ledger ${P}-l2` }, h("b", {}, "AFTER · THE AGENT"), "Wrote the code"))));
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
