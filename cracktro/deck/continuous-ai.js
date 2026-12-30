import { conveyor } from "./automation-ci-cd.js";

window.CracktroDeck.slide({
  id: "continuous-ai",
  scope: true,
  css: `
    .ca-line .ca-station { width: 188px; margin-left: -94px; font-size: 36px; color: var(--u-blue-ink); }
    .ca-line .ca-reason { color: var(--u-pink-ink); }
    .ca-line .ca-reason .s-acd-ink { stroke: var(--u-pink); }
    .ca-line .ca-reason .s-acd-dk { fill: var(--u-pink); }
    .ca-line .ca-work text { font-weight: 600; font-size: 30px; }
  `,
  build: ({ h, s, frame, eyebrow, stepper, how }) => {
    const D = window.CracktroDeck;
    const { P, art, labels, place, EMPTY, gantry, outlines, pile, mover, who } = conveyor({ h, s });
    place(0);
    const presses = EMPTY.map(x => gantry(x));
    presses[0].g.classList.add("ca-reason");
    const names = ["Reasoning", "Review"].map((name, i) => {
      outlines[i].after(presses[i].g);
      return h("p", { class: `${P}-st ca-station${i ? "" : " ca-reason"}`, style: { left: `${EMPTY[i]}px` } }, name);
    });
    const work = mover.querySelector(`.${P}-box text`);
    const reviewer = s("g", {},
      s("path", { class: `${P}-ln`, d: "M-30 0L0 -96L24 0M0 -96L-6 -162M-4 -140L-42 -102L-72 -114M-4 -140L20 -106L4 -88" }),
      s("circle", { class: `${P}-ink`, cx: -10, cy: -184, r: 18 }));
    who.after(reviewer);
    const beats = ["We set the goal.", "The agent works out the steps.", "The agent proposes. We decide."];
    const beat = h("span", { class: "u-em" }, beats[0]);
    const root = frame(`u-process ${P} is-gap is-rail ${P}-still ca-line`,
      eyebrow("CI/CD → CA · Continuous AI"),
      h("h2", { class: `u-h ${P}-t` }, h("span", {}, "Reasoning enters the production line."), " ", beat),
      art, labels, names);

    const ease = t => {
      const u = Math.max(0, Math.min(1, t));
      return u * u * (3 - 2 * u);
    };
    const draw = (step, progress) => {
      const reason = step === 1 ? progress : Number(step === 2);
      const review = step === 2 ? progress : 0;
      const solid = ease(reason * 3);
      presses.forEach(({ g }, i) => {
        outlines[i].style.opacity = 1 - solid;
        g.style.opacity = names[i].style.opacity = solid;
      });
      // Keep the Cleanup parcel that just left the pile, including its inherited rail offset.
      const travel = ease(reason) - ease((review - .34) / .66);
      mover.style.transform = `translateX(${(EMPTY[0] - EMPTY[1]) * travel}px)`;
      mover.classList.toggle("ca-work", reason > .4);
      work.textContent = reason < .4 ? "Cleanup" : review < .18 ? "Goal" : "Proposal";
      presses[0].head.setAttribute("transform", `translate(0 ${20 * Math.sin(Math.PI * Math.min(1, review / .36))})`);

      // The backlog stays visible behind the reviewer; only a proposal reaches the stop.
      const turn = ease(review / .75);
      pile.forEach(box => { box.style.transform = `translateX(${178 * turn}px)`; });
      who.style.opacity = 1 - ease(review * 3);
      reviewer.style.opacity = ease((review - .65) / .35);
      reviewer.setAttribute("transform", `translate(${1340 - 44 * turn} 1000) scale(2.1)`);
    };
    let step = 0, start = 0, duration = 0;
    draw(0, 1);
    return {
      group: "process",
      el: root,
      notes: "What: That pink box came off our pile. We know the goal, but we haven't written the steps.\nWhy: Continuous AI lets an agent reason about those steps. It can miss important context.\nWhen: Advance to bring the goal under Reasoning. Advance again to hold the proposal at Review. We decide. How do we keep a wrong call from doing damage?",
      ...stepper(2, {
        el: root.firstChild,
        onStep(k, n, o) {
          step = k;
          beat.textContent = beats[k];
          start = D.now();
          duration = how(k, n, o) === "next" && !D.reducedMotion() ? (k === 1 ? 850 : 1250) : 0;
          draw(step, duration ? 0 : 1);
        },
        describe: k => [
          "Cleanup has just left the pink pile. Two stations are empty and a person still carries boxes.",
          "The same pink parcel now reads Goal under Reasoning. The next station is Review.",
          "Reasoning stamps Proposal on the parcel. It stops at Review beside the person, now standing upright.",
        ][k] + " " + beats[k],
      }),
      tick(t) {
        if (!duration) return;
        const progress = D.reducedMotion() ? 1 : Math.min(1, Math.max(0, (t - start) / duration));
        draw(step, progress);
        if (progress === 1) duration = 0;
      },
      remaining: () => D.reducedMotion() ? 0 : Math.max(0, start + duration - D.now()),
    };
  },
});
