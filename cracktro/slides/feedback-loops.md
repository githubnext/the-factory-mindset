### An agent without a sensor can drift. Wire CI and reviewers back in to correct it. {#feedback-loops}

#### Notes

illustrative

#### Summary

An agent run open loop, with no sensor, can drift further from its intent round after round. Tie it to a sensor, CI, tests,
agent reviewers and evals, and the measured gap between intent and output, the error, pulls the next round back: in
this picture it overshoots, then wiggles less each time toward the intent. That is a control loop, mostly proportional
correction; a real loop can also thrash if it overcorrects.
Reliability depends on the loop you build, not on the agent alone. The drift and correction traces are illustrative,
not measured.

#### Keywords

feedback loops, control loop, closed loop, open loop, sensor, tether, spring, drift, error, intent, setpoint, CI, tests,
agent reviewers, evals, overshoot, damped, corrected, thrash, proportional control, reliability, illustrative

#### Captions

- Last slide reviewers looped on one pull request. Isn't a sharper prompt enough to keep an agent on track?
- A prompt fires and forgets. Nothing measures the output, so each round can drift a little further off the intent. This picture is illustrative, not measured.
- So what actually pulls it back?
- A sensor: CI, tests, agent reviewers, evals. It measures the gap between intent and output. That gap, the error, is what the next round fixes.
- And it snaps straight onto the target?
- Not straight away. In this picture it overshoots, then wiggles less each round. A real loop can also thrash if it overcorrects. Review was one loop; triage, docs and releases close the same way. Reliability comes from the loop, not from the agent alone.

#### Steps

- Sensor wired in. On entry, illustrative, an agent marker has drifted off the blue dotted intent rail with no sensor,
  orange dots for each round ending labelled drifted off intent. Now a green trolley on the rail ties to the drifted
  agent with a stretched green spring, labelled CI, tests, agent reviewers, evals; an orange bracket from agent to rail marks the error.
- Closed loop: the drift fades to a ghost, its label still readable; the agent runs again on its spring, starts to drift, is pulled back, overshoots,
  wiggles smaller and reaches the target ring: corrected toward intent. Thin green springs stay where it was pulled back
  and where the overshoot was damped; the sensor trolley parks beside the landed agent.

#### Reading

[{"type": "text", "text": "Illustrative picture, not measured: one agent runs along a dotted intent rail, first with no sensor, then tied to a sensor trolley by a spring. Heading: An agent without a sensor can drift. Wire CI and reviewers back in to correct it."}, {"type": "table", "caption": "The control loop mapped to agents (illustrative)", "columns": ["Control-systems part", "In the factory", "Role"], "rows": [["Setpoint", "Intent: the spec in the issue", "Where the output should be"], ["Plant", "The agent and the codebase it changes", "The system being driven"], ["Sensor", "CI, tests, agent reviewers, evals", "Measures the output"], ["Error", "Intent minus measured output", "How far off the work is"], ["Controller", "The process that turns the error into the next prompt or fix", "Correction, mostly proportional"]]}, {"type": "table", "caption": "Background, not on stage: PID weights, mostly P (illustrative)", "columns": ["Term", "Weight", "What it does"], "rows": [["P, proportional", "Large", "Fix in proportion to the error"], ["I, integral", "Small", "Clear drift that lingers"], ["D, derivative", "Smaller", "Damp the overshoot"]]}, {"type": "text", "text": "Background, not on stage. Formula: u = Kp·e + Ki·∫e dt + Kd·de/dt. Too much gain thrashes, too little never arrives. Illustrative trace: open loop wanders further above the setpoint; closed loop overshoots, then swings less each round toward the setpoint. Sources: the paper Evaluating Goal Drift in Language Model Agents reports some goal drift in every model it evaluated, with near-perfect adherence from the best agent; GitHub Docs say Copilot is more likely to produce good pull requests if it can build, test and validate its changes. Neither measures this trace."}]

#### Visualization

slide-type: diagram
techniques: illustration, dot-plot, line-chart
composition: superposed
animation: progressive-reveal, staged-transition
devices: annotation, direct-labels, reference-line
continuity: lifts the review loop in #ready-for-review into a control loop any process can close; #aspire-qa-loops puts another loop inside a single agent run

#### Rank

total: 91.2
scores: thesis 3, arc 3, focus 2, encoding 3, evidence -, voice 3, memorability 2
fingerprint: 72047461f1bd
rubric: 3
ranked: 2026-12-21
why: Diagram, response chart and pull quote split focus.
fix: Outcome loop; drop the quote to captions. Title: 'Agents drift open loop; close the loop and they converge.'

