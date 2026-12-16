window.CracktroDeck.slide({
  id: "phone-agent-session",
  scope: true,
  build: ({ h, s, stepper, how, eyebrow }) => {
    const P = "s-phone-agent-session";
    // One light in a blackout: the laptop goes dark, the phone is the only lit object, its signal arcs up to a cloud
    // agent (step 1) and comes back down as a pull request the person reviews and decides on (step 2).
    const CSS = `
      .${P} { --${P}-glow: #58a6ff; --${P}-ok: #3fb950; --${P}-ink: #f0f6fc; --${P}-mute: #8ea3bb; }
      .${P}-title { position: absolute; left: var(--u-mx); top: 116px; margin: 0; font-size: 80px; line-height: 1;
        letter-spacing: -.03em; white-space: nowrap; }
      .${P}-title span { display: inline-block; animation: ${P}-rise .7s cubic-bezier(.2,.8,.2,1) both; }
      .${P}-title span + span { margin-left: .28em; animation-delay: 1.15s; }
      .${P}-stage { position: absolute; left: var(--u-mx); right: var(--u-mx); top: 236px; height: 784px;
        overflow: hidden; border-radius: 28px; color: var(--${P}-ink);
        background: radial-gradient(ellipse 70% 80% at 50% 20%, #12263f 0%, #0b1422 55%, #070b12 100%);
        box-shadow: 0 30px 90px #070b1240; }
      .${P}-stage::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .14;
        background-image: radial-gradient(#9cc4ee 1.2px, transparent 1.2px); background-size: 32px 32px; }
      .${P}-ctx { position: absolute; left: 44px; top: 36px; margin: 0; color: var(--${P}-mute);
        font: 400 20px/1 var(--mono); letter-spacing: .14em; }
      .${P} .${P}-tag { position: absolute; right: 40px; top: 28px; --u-c: #50657d; color: var(--${P}-mute); font-size: 18px; }
      .${P}-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
      .${P}-arc { fill: none; stroke: var(--${P}-glow); stroke-width: 5; stroke-linecap: round;
        stroke-dasharray: 1; stroke-dashoffset: 1; opacity: .55; transition: stroke-dashoffset 1s cubic-bezier(.5,0,.3,1); }
      .${P}-head { fill: none; stroke: #e3f1ff; stroke-width: 12; stroke-linecap: round;
        stroke-dasharray: .015 2; stroke-dashoffset: .015; opacity: 0; filter: drop-shadow(0 0 14px var(--${P}-glow)); }
      .${P}-arc-up.${P}-arc { transition-delay: .1s; }
      .${P}.is-s1 .${P}-arc-up, .${P}.is-s2 .${P}-arc-down { stroke-dashoffset: 0; }
      .${P}.is-s1 .${P}-head-up, .${P}.is-s2 .${P}-head-down { animation: ${P}-fly 1.1s cubic-bezier(.5,0,.3,1) .1s both; }

      .${P}-laptop { position: absolute; left: 44px; top: 360px; width: 380px; transform: rotate(-3deg); }
      .${P}-lid { box-sizing: border-box; height: 232px; padding: 14px; border: 3px solid #2c3a4c; border-radius: 16px 16px 4px 4px;
        background: #0d141e; }
      .${P}-lcd { position: relative; height: 100%; border-radius: 6px; background: #05080d; overflow: hidden; }
      .${P}-lcd::after { content: ""; position: absolute; inset: 0; background: linear-gradient(160deg, #9fc8f5, #3b6ea8);
        opacity: 0; animation: ${P}-die 1.1s steps(1, end) .15s both; }
      .${P}-batt { position: absolute; left: 50%; top: 50%; z-index: 1; display: flex; align-items: center; gap: 14px;
        transform: translate(-50%, -50%); color: #f85149; font: 400 22px/1 var(--mono); letter-spacing: .1em;
        animation: ${P}-fade .4s ease 1.2s both; }
      .${P}-batt i { position: relative; width: 52px; height: 26px; border: 3px solid currentColor; border-radius: 5px; }
      .${P}-batt i::before { content: ""; position: absolute; left: 3px; top: 3px; bottom: 3px; width: 6px; border-radius: 2px;
        background: currentColor; }
      .${P}-batt i::after { content: ""; position: absolute; right: -9px; top: 6px; width: 4px; height: 8px; border-radius: 0 2px 2px 0;
        background: currentColor; }
      .${P}-base { height: 18px; margin: 0 -26px; border-radius: 4px 4px 16px 16px; background: #1c2735; }
      .${P}-cap { position: absolute; left: 0; right: 0; top: 270px; margin: 0; color: #5d6f84; text-align: center;
        font: 400 20px/1 var(--mono); letter-spacing: .14em; }

      .${P}-phone { position: absolute; left: 400px; top: 150px; box-sizing: border-box; width: 290px; height: 520px; padding: 14px;
        border: 3px solid #d7e4f2; border-radius: 42px; background: #0e1724;
        box-shadow: 0 0 0 8px #ffffff08, 0 0 80px #58a6ff40, 0 24px 60px #000a;
        animation: ${P}-wake .7s cubic-bezier(.2,.8,.2,1) 1.05s both; }
      .${P}-notch { position: absolute; top: 24px; left: 50%; z-index: 3; width: 84px; height: 22px; border-radius: 12px;
        background: #000; transform: translateX(-50%); }
      .${P}-screen { position: relative; height: 100%; overflow: hidden; border-radius: 30px;
        background: linear-gradient(165deg, #1c3250, #0f1a2a 70%); }
      .${P}-pane { position: absolute; inset: 0; box-sizing: border-box; display: flex; flex-direction: column;
        padding: 66px 22px 26px; transition: transform .7s cubic-bezier(.6,0,.2,1), opacity .5s ease; }
      .${P}-k { margin: 0 0 14px; color: var(--${P}-mute); font: 400 18px/1 var(--mono); letter-spacing: .12em; }
      .${P}-prompt { margin: 0; padding: 18px; border: 2px solid #3a5577; border-radius: 16px; background: #15243a;
        font: 400 28px/1.2 var(--display); }
      .${P}-go { display: flex; align-items: center; justify-content: center; gap: 12px; height: 66px; margin-top: auto;
        border-radius: 16px; background: #1f6feb; color: #fff; font: 500 24px/1 var(--display);
        box-shadow: 0 0 0 0 #58a6ff99; animation: ${P}-ping 1.6s ease-out 2s 2 both; }
      .${P}-pane-b { transform: translateX(105%); padding-top: 160px; }
      .${P}-other { flex: 1; display: grid; gap: 14px; align-content: start; }
      .${P}-other i { display: block; height: 22px; border-radius: 8px; background: #2a3d57; }
      .${P}-other i:nth-child(1) { height: 92px; background: #223650; }
      .${P}-other i:nth-child(3) { width: 70%; } .${P}-other i:nth-child(5) { width: 50%; }
      .${P}-sent { display: flex; align-items: center; gap: 10px; margin: 0; color: var(--${P}-glow);
        font: 400 18px/1 var(--mono); letter-spacing: .1em; }
      .${P}.is-s1 .${P}-pane-a { transform: translateX(-105%); opacity: 0; }
      .${P}.is-s1 .${P}-pane-b { transform: none; transition-delay: .55s; }
      .${P}-toast { position: absolute; left: 12px; right: 12px; top: 58px; z-index: 2; box-sizing: border-box; padding: 14px 16px;
        border: 2px solid var(--${P}-ok); border-radius: 18px; background: #12241fee;
        font: 500 22px/1.15 var(--display); opacity: 0; transform: translateY(-140%);
        transition: transform .55s cubic-bezier(.2,1.4,.4,1) 1.05s, opacity .3s ease 1.05s; }
      .${P}-toast small { display: block; margin-bottom: 6px; color: #7ee787; font: 400 15px/1 var(--mono); letter-spacing: .12em; }
      .${P}.is-s2 .${P}-toast { opacity: 1; transform: none; }

      .${P}-agent { position: absolute; left: 820px; top: 70px; width: 340px; text-align: center; }
      .${P}-orb { position: relative; width: 240px; height: 240px; margin: 0 auto; }
      .${P}-ring { position: absolute; inset: 0; border: 2px solid #58a6ff38; border-radius: 50%; }
      .${P}-ring + .${P}-ring { inset: 26px; border-style: dashed; border-color: #58a6ff66; }
      .${P}-core { position: absolute; inset: 62px; border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #2a3e58, #142133 70%); box-shadow: inset 0 0 0 2px #2f4561;
        transition: background .6s ease 1s, box-shadow .6s ease 1s, transform .6s cubic-bezier(.2,1.6,.4,1) 1s; }
      .${P}-sat { position: absolute; inset: 0; opacity: 0; transition: opacity .4s ease 1s; }
      .${P}-sat::before { content: ""; position: absolute; left: 50%; top: -8px; width: 16px; height: 16px; margin-left: -8px;
        border-radius: 50%; background: #cfe6ff; box-shadow: 0 0 18px var(--${P}-glow); }
      .${P}.is-s1 .${P}-core { background: radial-gradient(circle at 35% 30%, #9ed0ff, #1f6feb 70%);
        box-shadow: 0 0 60px #1f6febcc, 0 0 140px #1f6feb55; transform: scale(1.08); }
      .${P}.is-s1 .${P}-sat { opacity: 1; animation: ${P}-spin 6s linear 1s var(--${P}-loops, infinite); }
      .${P}.is-s1 .${P}-ring + .${P}-ring { animation: ${P}-spin 24s linear 1s var(--${P}-loops, infinite) reverse; }
      .${P}-name { margin: 22px 0 0; font: 400 22px/1 var(--mono); letter-spacing: .14em; color: var(--${P}-mute); }
      .${P}-state { display: inline-flex; align-items: center; gap: 10px; height: 26px; margin-top: 14px;
        font: 400 20px/1 var(--mono); letter-spacing: .1em; color: #5d6f84; transition: color .3s ease 1s; }
      .${P}-state i { width: 10px; height: 10px; border-radius: 50%; background: currentColor; }
      .${P}.is-s1 .${P}-state { color: #79c0ff; }
      .${P}-state b { font-weight: 400; }
      .${P}-state .is-run, .${P}-state .is-done { display: none; }
      .${P}.is-s1 .${P}-state .is-run, .${P}.is-s2 .${P}-state .is-done { display: inline; }
      .${P}.is-s1 .${P}-state .is-idle, .${P}.is-s2 .${P}-state .is-run { display: none; }
      .${P}.is-s2 .${P}-state { color: #7ee787; }

      .${P}-pr { position: absolute; right: 56px; top: 286px; box-sizing: border-box; width: 560px; padding: 26px 28px 30px;
        border: 2px solid #2f6b42; border-radius: 22px; background: linear-gradient(160deg, #13261fF2, #0d1720f2);
        box-shadow: 0 24px 60px #0009; opacity: 0; transform: translateY(-60px) scale(.94);
        transition: opacity .4s ease .95s, transform .7s cubic-bezier(.2,1.3,.4,1) .95s; }
      .${P}.is-s2 .${P}-pr { opacity: 1; transform: none; }
      .${P}-pr-top { display: flex; align-items: center; justify-content: space-between; color: #7ee787;
        font: 400 18px/1 var(--mono); letter-spacing: .12em; }
      .${P}-pr h3 { margin: 18px 0 16px; font: 500 34px/1.1 var(--display); letter-spacing: -.01em; }
      .${P}-diff { margin: 0; padding: 14px 18px; border: 1px solid #2d4057; border-radius: 12px; background: #0a121b;
        font: 400 20px/1.6 var(--mono); }
      .${P}-diff span { display: block; white-space: nowrap; color: #c9d8e8; }
      .${P}-diff .add { color: #7ee787; }
      .${P}-bubble { margin: 18px 0 0 34px; padding: 14px 18px; border: 2px solid #4d6580; border-radius: 18px 18px 18px 4px;
        background: #182840; font: 400 24px/1.2 var(--display); opacity: 0; transform: translateX(30px);
        transition: opacity .4s ease 1.7s, transform .5s cubic-bezier(.2,.8,.2,1) 1.7s; }
      .${P}-bubble small { display: block; margin-bottom: 6px; color: var(--${P}-mute); font: 400 15px/1 var(--mono); letter-spacing: .12em; }
      .${P}.is-s2 .${P}-bubble { opacity: 1; transform: none; }
      .${P}-stamp { position: absolute; right: 36px; bottom: -40px; padding: 16px 26px; border: 4px solid #fff; border-radius: 14px;
        background: #1f6feb; color: #fff; font: 500 30px/1 var(--display); letter-spacing: -.01em; white-space: nowrap;
        box-shadow: 0 0 0 8px #1f6feb33, 0 18px 40px #000a; opacity: 0; transform: rotate(-4deg) scale(1.8);
        transition: opacity .2s ease 2.4s, transform .45s cubic-bezier(.3,1.6,.5,1) 2.4s; }
      .${P}.is-s2 .${P}-stamp { opacity: 1; transform: rotate(-4deg); }

      .${P}-beats { position: absolute; left: 44px; right: 44px; bottom: 30px; display: grid;
        grid-template-columns: 1fr 1fr 1fr; gap: 24px; margin: 0; padding: 0; list-style: none; }
      .${P}-beats li { display: flex; align-items: baseline; gap: 14px; padding-top: 16px; border-top: 2px solid #26364a;
        color: #4c5d71; font: 400 30px/1.1 var(--display); transition: color .4s ease, border-color .4s ease; }
      .${P}-beats b { font: 400 20px/1 var(--mono); letter-spacing: .1em; }
      .${P}-beats li:nth-child(1), .${P}.is-s1 .${P}-beats li:nth-child(2), .${P}.is-s2 .${P}-beats li:nth-child(3) {
        color: var(--${P}-ink); border-color: var(--${P}-glow); }
      .${P}.is-s1 .${P}-beats li:nth-child(1), .${P}.is-s2 .${P}-beats li:nth-child(2) { color: #8ea3bb; border-color: #3a5577; }
      .${P}.is-s1 .${P}-beats li:nth-child(2) { transition-delay: 1s; }
      .${P}.is-s2 .${P}-beats li:nth-child(3) { transition-delay: 1s; }

      @keyframes ${P}-rise { from { opacity: 0; transform: translateY(26px); } }
      @keyframes ${P}-fade { from { opacity: 0; } }
      @keyframes ${P}-die { 0% { opacity: .9; } 30% { opacity: .2; } 40% { opacity: .75; } 55% { opacity: .05; }
        62% { opacity: .5; } 75%, 100% { opacity: 0; } }
      @keyframes ${P}-wake { from { opacity: .15; transform: translateY(16px) scale(.97);
        box-shadow: 0 0 0 8px #ffffff00, 0 0 0 #58a6ff00, 0 24px 60px #000a; } }
      @keyframes ${P}-ping { 70%, 100% { box-shadow: 0 0 0 18px #58a6ff00; } }
      @keyframes ${P}-fly { 0% { opacity: 1; stroke-dashoffset: .015; } 92% { opacity: 1; } 100% { opacity: 0; stroke-dashoffset: -1; } }
      @keyframes ${P}-spin { to { transform: rotate(360deg); } }
      .${P}.is-still *, .motion-off .${P} * { transition: none !important; animation: none !important; }
      @media (prefers-reduced-motion: reduce) {
        .${P}, .${P} * { transition: none !important; animation: none !important; }
      }
    `;
    if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

    const laptop = h("div", { class: `${P}-laptop`, "aria-hidden": "true" },
      h("div", { class: `${P}-lid` },
        h("div", { class: `${P}-lcd` }, h("span", { class: `${P}-batt` }, h("i", {}), "0%"))),
      h("div", { class: `${P}-base` }),
      h("p", { class: `${P}-cap` }, "NO DEV MACHINE"));

    const phone = h("div", { class: `${P}-phone` },
      h("span", { class: `${P}-notch`, "aria-hidden": "true" }),
      h("div", { class: `${P}-screen` },
        h("div", { class: `${P}-toast` }, h("small", {}, "PULL REQUEST"), "Ready to review"),
        h("div", { class: `${P}-pane ${P}-pane-a` },
          h("p", { class: `${P}-k` }, "NEW TASK"),
          h("p", { class: `${P}-prompt` }, "Add retry guidance to the sample."),
          h("div", { class: `${P}-go` }, "Assign to agent ↗")),
        h("div", { class: `${P}-pane ${P}-pane-b` },
          h("p", { class: `${P}-k` }, "MEANWHILE · ANOTHER TASK"),
          h("div", { class: `${P}-other`, "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("i"), h("i")),
          h("p", { class: `${P}-sent` }, "● Handed off"))));

    const agent = h("div", { class: `${P}-agent` },
      h("div", { class: `${P}-orb`, "aria-hidden": "true" },
        h("span", { class: `${P}-ring` }), h("span", { class: `${P}-ring` }),
        h("span", { class: `${P}-sat` }), h("span", { class: `${P}-core` })),
      h("p", { class: `${P}-name` }, "CLOUD AGENT"),
      h("span", { class: `${P}-state` }, h("i", { "aria-hidden": "true" }),
        h("b", { class: "is-idle" }, "STANDING BY"),
        h("b", { class: "is-run" }, "WORKING ON ITS OWN"), h("b", { class: "is-done" }, "PULL REQUEST OPENED")));

    const pr = h("div", { class: `${P}-pr` },
      h("div", { class: `${P}-pr-top` }, h("span", {}, "PULL REQUEST"), h("span", {}, "● OPEN")),
      h("h3", {}, "Retry guidance for the sample"),
      h("p", { class: `${P}-diff` },
        h("span", { class: "add" }, "+ explain when retries stop"),
        h("span", { class: "add" }, "+ keep the final error visible")),
      h("p", { class: `${P}-bubble` }, h("small", {}, "MY REVIEW COMMENT"), "Show when retries stop?"),
      h("span", { class: `${P}-stamp` }, "I decide what ships"));

    const svg = s("svg", { class: `${P}-svg`, viewBox: "0 0 1792 784", "aria-hidden": "true", focusable: "false" },
      s("path", { class: `${P}-arc ${P}-arc-up`, pathLength: 1, d: "M 700 260 C 720 120 790 90 880 150" }),
      s("path", { class: `${P}-head ${P}-head-up`, pathLength: 1, d: "M 700 260 C 720 120 790 90 880 150" }),
      s("path", { class: `${P}-arc ${P}-arc-down`, pathLength: 1, d: "M 1110 150 C 1230 90 1320 160 1360 270" }),
      s("path", { class: `${P}-head ${P}-head-down`, pathLength: 1, d: "M 1110 150 C 1230 90 1320 160 1360 270" }));

    const title = h("h2", { class: `u-h ${P}-title` },
      h("span", {}, "My laptop died."),
      " ",
      h("span", { class: "u-em" }, "The work kept moving."));
    const root = h("div", { class: "slide" },
      h("div", { class: `u-slide ${P}` }, eyebrow(), title,
        h("section", { class: `${P}-stage`, "aria-label": "Illustrative: a phone starts a coding task, a cloud agent works on it, and a pull request returns for the person to review" },
          h("p", { class: `${P}-ctx` }, "SUMMER 2025  ·  TRAVELING"),
          h("span", { class: `u-pill ${P}-tag` }, "Illustrative mock-up"),
          svg, laptop, agent, pr, phone,
          h("ol", { class: `${P}-beats` },
            h("li", {}, h("b", {}, "01"), "Start it from a phone"),
            h("li", {}, h("b", {}, "02"), "The agent works. I move on."),
            h("li", {}, h("b", {}, "03"), "I review. I decide.")))));
    const slideEl = root.firstChild;
    const loops = window.CracktroDeck.animationLoops();
    slideEl.style.setProperty(`--${P}-loops`, loops === Infinity ? "infinite" : String(loops));

    const paint = k => {
      slideEl.classList.toggle("is-s1", k >= 1);
      slideEl.classList.toggle("is-s2", k >= 2);
    };
    const SAY = [
      "On the road, I lost my only machine. For a moment, I thought the workday was over.",
      "I didn't watch a progress bar. I gave my attention to the next task instead.",
      "The agent couldn't decide it was done. I reviewed the change, left direction, and chose what shipped.",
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
        "What: Traveling without a development machine, a person starts a coding task on a phone, moves to another task while a cloud agent works, then reviews and comments on the returned pull request. The interface is an illustrative mock-up, not a specific product screen or a completion-time claim.\nWhy: Work no longer waits for the laptop, but the shipping decision stays with the person.\nWhen: Immediately after the title. Next launches the task to the cloud agent; the second Next brings back the pull request and lands on 'I decide what ships'. Then hand off to the outside lens on rebuilding work rather than accelerating the old workflow.",
      el: root,
      ...st,
    };
  },
});
