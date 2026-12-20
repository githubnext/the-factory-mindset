### Steady achieves throughput. {#steady-throughput}

#### Notes

illustrative

#### Summary

Two simulated three-lane highways share the same road and the same demand: three diamond-interchange on-ramps fed in
platoons by cross-street signals. Unmetered, platoons merge at once, the merges break down, the jam spills back over the
whole road and the exit discharges about 3,500 vehicles an hour. Metered, ramp signals release one car at a time, holding the density just
downstream of each merge below critical, and the exit carries about 5,400, roughly half again as many from the same road. A
second-order macroscopic traffic model in Saint-Venant form runs in Cracktro's built-in 1D PDE engine; a slide worker
animates the cars and WebGL draws them. Illustrative, not calibrated. The lesson for a factory: release agent work at
the rate review can absorb.

#### Keywords

steady, throughput, flow, traffic, ramp metering, ALINEA, feedback control, stop-and-go waves, traffic jam, capacity
drop, Saint-Venant, Payne-Whitham, Kerner-Konhäuser, PDE, macroscopic traffic model, on-ramp, diamond interchange,
clothoid, acceleration lane, simulation, Web Worker, WebGL, intake, backpressure, review capacity, illustrative

#### Captions

- More workflows means more pull requests. Why not open the gates and let every agent push work in at once?
- Watch two highways with the same road and the same cars. On top, every on-ramp floods in; the merges break down and the jam spills back over the whole road.
- And the bottom road? It has the same on-ramps.
- But each ramp has a meter. Cars wait a moment, merge one at a time, and the freeway stays near capacity: about half again as many cars out of the exit.
- So what does that mean for a factory?
- Steady beats a stampede. Release agent work at the rate review can absorb, and more of it lands.

#### Steps

- Illustrative simulation, running live. Two highways, three lanes eastbound, each with three diamond interchanges whose
  on-ramps curve in on spiral transitions to an acceleration lane under the cross-street overpass. Identical demand:
  cross-street signals release platoons onto each ramp. Top, unmetered: cars pour in, the merges jam and the
  queue spills back until the whole road is pink, stop-and-go; throughput at the exit about 3,500 veh/h. Bottom, metered: a signal at each ramp
  releases one car at a time, blue cars wait at the meter, the freeway stays green; about 5,400 veh/h. The one in-slide step
  reveals the takeaway under the roads: same road, same demand, +50% throughput when the intake is steady.

#### Reading

[{"type": "text", "text": "Illustrative simulation. Heading: Steady achieves throughput. Two simulated three-lane highways share the same road and demand: three diamond-interchange on-ramps fed in platoons by cross-street signals. Top, unmetered on-ramps: platoons merge at once, the merges break down and the jam spills back over the whole road. Bottom, metered on-ramps: ramp signals release one car at a time, holding density just downstream of each merge below critical, so the freeway flows near capacity."}, {"type": "table", "caption": "Simulated steady state at the exit (illustrative, not calibrated)", "columns": ["Highway", "Throughput", "Mean speed"], "rows": [["Unmetered on-ramps", "about 3,500 veh/h", "about 15 km/h, stop-and-go"], ["Metered on-ramps", "about 5,400 veh/h", "about 90 km/h"]]}, {"type": "text", "text": "Model: rho_t + q_x = S and q_t + (q v + c0^2 rho)_x = nu q_xx + rho (Ve(rho) - v) / tau, a second-order Saint-Venant-form traffic model with a Kerner–Konhäuser equilibrium speed, solved by Cracktro's built-in 1D PDE engine using a finite-volume Rusanov scheme on 300 cells in a Web Worker. Meters use ALINEA-style integral feedback on downstream density. Takeaway: same road, same demand, about half again as much throughput when the intake is steady. Release agent work at the rate review can absorb."}]

#### Visualization

slide-type: data
analytical-intent: comparison, temporal
narrative-pattern: contrast
techniques: custom:traffic-simulation, big-number
composition: juxtaposed
animation: custom:continuous, custom:webgl-particles
devices: direct-labels, highlight, evidence-drill
continuity: answers the question #trust-your-process hands off (once checks are trusted, why not let every agent push work in at once?) with a flow lesson from traffic engineering; opens The Steady Factory band after #the-steady-factory and hands off to #tortoise-and-hare, which races a swarm against one steady agent
