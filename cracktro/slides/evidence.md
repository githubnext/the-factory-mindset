### gh-aw is built by its own factory, and its adoption gauge reads 3 in 100 {#evidence}

#### Summary

gh-aw builds itself with its own agentic workflows, so its repository is both the factory and the product. Does a
factory of agentic workflows actually ship, run and get adopted? Its measured gauges say it ships, runs and keeps
evolving, yet people adopt only 3 in 100 delivered outputs; the band reads each gauge in turn.

#### Keywords

evidence, gh-aw, measured, dogfooding, pull requests, workflow runs, adoption, ouroboros, gauges

#### Captions

- Big claims are easy. Does any team actually run its own project like a factory, and does anyone use what it makes?
- The gh-aw team does: its workflows build gh-aw, and each build feeds the next. So we can put meters on that line.
- Three of those meters are busy: merging, running, changing. So why does the adoption dial barely move?
- Because delivered is not adopted. Most outputs are accepted silently or never decided; a person adopts about three in a hundred. The next slides read each gauge.

#### Reading

[{"type":"text","text":"gh-aw is built by its own factory: repository boxes ride a loop belt through the gh-aw factory and return as the next build's raw material. Four station meters read the band's measured gauges; each previews one following slide."},{"type":"table","caption":"The four gauges (values from the band's slides)","columns":["Gauge","Reading","Detail","Slide"],"rows":[["Ships","55 min","Median time to merge for workflow PRs; median 34 lines","#how-prs-land"],["Runs","144","gh-aw workflows on a daily schedule","#week-of-daily-runs"],["Evolves","42","Commits to one workflow (Go Fan)","#workflows-evolve"],["Adopted","3.1 in 100","164 of 5,250 delivered outputs over 17 days","#delivered-is-not-adopted"]]},{"type":"text","text":"Takeaway: it ships, runs and keeps evolving, yet people adopt about 3 outputs in 100."}]

#### Visualization

slide-type: concept
techniques: illustration, custom:counter-meters, custom:dial-gauge
composition: custom:ouroboros-conveyor-with-stations
animation: custom:counter-roll, custom:needle-sweep, custom:sieve-at-station, ambient
analytical-intent: part-to-whole
narrative-pattern: contrast, overview-to-detail
devices: pictograms, direct-labels
continuity: opens the gh-aw builds gh-aw band; each meter previews one following slide (how-prs-land, week-of-daily-runs, workflows-evolve, delivered-is-not-adopted)

#### Rank

total: 52.6
scores: thesis 2, arc 2, focus 2, encoding 1, evidence -, voice 2, memorability 0
fingerprint: 425d80605133
rubric: 3
ranked: 2026-12-21
why: Boringness 3: four bordered caption cards under a title.
fix: Visual metaphor: gh-aw factory line with four station gauges, the last nearly empty. Title: 'gh-aw is built by its own factory, so let's read its gauges.'

