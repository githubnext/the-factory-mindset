### Meter the ramps and more cars leave the same road. {#steady-throughput}

#### Notes

illustrative

#### Summary

Two simulated three-lane highways share the same road and the same demand (on stage: ramp = agent work queue, merge =
review, meter = paced release): three diamond-interchange on-ramps fed in
platoons by cross-street signals. Unmetered, platoons merge at once, the merges break down, the jam spills back over the
whole road and the exit discharges about 3,500 vehicles an hour. Metered, ramp signals release one car at a time, holding the density just
downstream of each merge below critical, and the exit carries about 5,400, roughly half again as many from the same road. The
rates and the exit counters stay hidden until the takeaway step fast-forwards both roads to their converged state, so the revealed readouts and delta match these figures. A
second-order macroscopic traffic model in Saint-Venant form runs in Cracktro's built-in 1D PDE engine; a slide worker
animates the cars and WebGL draws them. Simulated and labelled so on stage; illustrative, not calibrated. The link to a factory is an analogy: release
agent work at the rate review can absorb.

#### Keywords

steady, throughput, flow, traffic, ramp metering, ALINEA, feedback control, stop-and-go waves, traffic jam, capacity
drop, Saint-Venant, Payne-Whitham, Kerner-Konhäuser, PDE, exit counter, agent work queue, review, macroscopic traffic model, on-ramp, diamond interchange,
clothoid, acceleration lane, simulation, Web Worker, WebGL, intake, backpressure, review capacity, illustrative

#### Captions

- More workflows means more pull requests. Why not open the gates and let every agent push work in at once?
- Watch two simulated highways, same road, same cars. On top, every on-ramp floods in at once; the merges break down and the jam spills back over the whole road.
- And the bottom road? It has the same on-ramps.
- Same ramps, plus a meter. Cars wait a moment and merge one at a time. Fast-forward to steady state: about half again as many cars an hour leave the exit.
- So what does that mean for a factory?
- In this model, steady beats a stampede. The bet for a factory: release agent work at the rate review can absorb.

#### Steps

- Illustrative simulation, running live. On-road labels map the metaphor: ramp = agent work queue, merge = review,
  meter = paced release. Two highways, three lanes eastbound, each with three diamond interchanges whose on-ramps curve
  in on spiral transitions to an acceleration lane under the cross-street overpass. Identical demand: cross-street
  signals release platoons onto each ramp. Top, unmetered: cars pour in, the merges jam and the queue spills back until
  the whole road is pink, stop-and-go. Bottom, metered: a signal at each ramp releases one car at a time, blue cars wait
  at the meter, the freeway stays green. The steady-state exit rates show as question marks and nothing on stage
  gives the answer away. A dashed stamp marks it simulated, illustrative, not
  calibrated. The one in-slide step fast-forwards both roads to their converged state at model time 24: the question
  marks resolve to about 3,500 and 5,400 veh/h, a counter at each exit shows cars out since start, a note says A short wait at
  the ramp, no jam on the road, and the
  takeaway replaces the lede: same road, same demand, +54% higher exit rate, labelled simulated steady state.
  That compares rates; the counters add up every car since the start, warm-up included, so their gap is smaller.

#### Reading

[{"type": "text", "text": "Illustrative simulation. Heading: Meter the ramps and more cars leave the same road. Ramp = agent work queue, merge = review, meter = paced release. Two simulated three-lane highways share the same road and demand: three diamond-interchange on-ramps fed in platoons by cross-street signals. Top, unmetered on-ramps: platoons merge at once, the merges break down and the jam spills back over the whole road. Bottom, metered on-ramps: ramp signals release one car at a time, holding density just downstream of each merge below critical, so the freeway flows near capacity."}, {"type": "table", "caption": "Simulated steady state at the exit (illustrative, not calibrated)", "columns": ["Highway", "Throughput", "Mean speed"], "rows": [["Unmetered on-ramps", "about 3,500 veh/h", "about 15 km/h, stop-and-go"], ["Metered on-ramps", "about 5,400 veh/h", "about 90 km/h"]]}, {"type": "text", "text": "Model: rho_t + q_x = S and q_t + (q v + c0^2 rho)_x = nu q_xx + rho (Ve(rho) - v) / tau, a second-order Saint-Venant-form traffic model with a Kerner–Konhäuser equilibrium speed, solved by Cracktro's built-in 1D PDE engine using a finite-volume Rusanov scheme on 300 cells in a Web Worker. Meters use ALINEA-style integral feedback on downstream density. Takeaway: same road, same demand, about half again as high an exit rate when the intake is steady. The exit counters include the warm-up, so their gap is smaller. The analogy for a factory: release agent work at the rate review can absorb."}]

#### Visualization

slide-type: data
analytical-intent: comparison, temporal
narrative-pattern: contrast
techniques: custom:traffic-simulation, big-number, custom:exit-counter
composition: juxtaposed
animation: custom:continuous, custom:webgl-particles
devices: direct-labels, highlight, evidence-drill, predict-reveal
continuity: answers the question #trust-your-process hands off (once checks are trusted, why not let every agent push work in at once?) with a flow lesson from traffic engineering; opens The Steady Factory band after #the-steady-factory and hands off to #tortoise-and-hare, which races a swarm against one steady agent

#### Rank

total: 78.8
scores: thesis 2, arc 3, focus 2, encoding 3, evidence 2, voice 1, memorability 3
fingerprint: 5af22011ee55
rubric: 3
ranked: 2026-12-21
why: Captions claim ~50% more throughput but the frame shows ~+19%; takeaway overlaps toolbar.
fix: Freeze a converged big number, match captions to shown delta. Title: 'Metered intake moves more cars through the same road.'

