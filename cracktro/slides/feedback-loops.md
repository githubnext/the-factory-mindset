### Open loop, agents drift. Close the loop and they converge. {#feedback-loops}

#### Notes

illustrative

#### Summary

An agent run open loop, fire and forget, drifts away from its intent. Control systems keep a process on target by
closing the loop: the intent is the setpoint, the agent is the plant, CI, tests, agent reviewers and evals are the
sensor, and a controller turns the error between intent and measured output into the next fix. Mostly proportional (P)
correction does the work; a little integral clears lingering drift and a little derivative damps overshoot. Too much
gain thrashes, too little never arrives. Reliability is a property of the loop you build, not of the agent. The traces
are illustrative.

#### Keywords

feedback loops, control systems, control theory, closed loop, open loop, PID controller, proportional control, integral,
derivative, gain, setpoint, error, plant, sensor, controller, CI, tests, agent reviewers, evals, stability, convergence,
drift, overshoot, reliability, illustrative

#### Captions

- Last slide the reviewers looped on one pull request. Isn't a sharper prompt enough to keep an agent on track?
- A prompt is open loop: fire and forget. Nothing measures the output, so it drifts off the intent. These traces are illustrative, not measured.
- So what changes when you close the loop?
- A sensor, your CI, tests, reviewers and evals, measures the output. The gap to the intent is the error, and a controller turns it into the next fix.
- Control engineers say PID. How much of that do we need?
- Mostly P: fix in proportion to the error. A little I for drift, a little D for overshoot. Review was one loop; triage, docs and releases close the same way. Reliability isn't in the agent; it's in the loop you build.

#### Steps

- Open loop, illustrative: intent goes straight to the agent, fire and forget. On the chart of output over agent rounds
  a dashed orange trace rises toward the blue dotted setpoint, overshoots it and keeps drifting away.
- Close the loop: a green sensor (CI, tests, reviewers, evals) measures the output and feeds it back; it is compared
  with the intent, the orange difference is the error, and a black controller turns the error into the next fix. A
  signal circulates the loop; an orange bracket marks the error on the chart.
- PID, mostly P: inside the controller three black bars, a long P (fix in proportion to the error), a short I (clear
  drift that lingers) and a shorter D (damp the overshoot), with u = Kp·e + Ki·∫e dt + Kd·de/dt. Too much gain
  thrashes, too little never arrives. A solid green closed-loop trace overshoots once and settles on the setpoint.
- Peak, an original line from this talk: “Reliability isn't a property of the agent. It's a property of the loop you
  build.”

#### Reading

[{"type": "text", "text": "Illustrative control-loop diagram beside an illustrative output trace. Heading: Open loop, agents drift. Close the loop and they converge."}, {"type": "table", "caption": "The control loop mapped to agents (illustrative)", "columns": ["Control-systems part", "In the factory", "Role"], "rows": [["Setpoint", "Intent: the spec in the issue", "Where the output should be"], ["Plant", "The agent and the codebase it changes", "The system being driven"], ["Sensor", "CI, tests, agent reviewers, evals", "Measures the output"], ["Error", "Intent minus measured output", "How far off the work is"], ["Controller", "The process that turns the error into the next prompt or fix", "Correction, mostly proportional"]]}, {"type": "table", "caption": "PID weights, mostly P (illustrative)", "columns": ["Term", "Weight", "What it does"], "rows": [["P, proportional", "Large", "Fix in proportion to the error"], ["I, integral", "Small", "Clear drift that lingers"], ["D, derivative", "Smaller", "Damp the overshoot"]]}, {"type": "text", "text": "Formula: u = Kp·e + Ki·∫e dt + Kd·de/dt. Too much gain thrashes, too little never arrives. Illustrative trace: open loop rises, overshoots and drifts away from the setpoint; closed loop overshoots once and settles on it. Quote, an original line from this talk: Reliability isn't a property of the agent. It's a property of the loop you build."}]

#### Visualization

slide-type: diagram
techniques: flow-diagram, line-chart
composition: juxtaposed
animation: progressive-reveal, outcome-loop
devices: annotation, direct-labels, reference-line, highlight
continuity: lifts the review loop in #ready-for-review into a control loop any transformed process can close; #aspire-qa-loops puts another loop inside a single agent run
