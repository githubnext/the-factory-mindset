### A swarm stalls at review. One steady agent finishes first. {#tortoise-and-hare}

#### Summary

An illustrative race, not a measurement: a swarm of twelve agents bursts ahead, then stalls at the review gate behind a
tower of its own pull requests, while one steady agent keeps a single pace, opening one small
pull request per beat; each is reviewed at the gate, then merges beyond it, and the agent finishes first. Review capacity, not agent count, sets throughput, so a factory pays off by being
reliable, predictable and manageable.

#### Keywords

tortoise and hare, agent swarm, burst, stall, review gate, review queue, pull request pile-up, human reviewer, steady agent,
constant pace, small pull requests, throughput, reliability, predictability, manageability, illustrative

#### Captions

- The checks are trusted now. So why not unleash a swarm of agents and let them race?
- For a couple of seconds it looks brilliant. Twelve agents sprint off while the steady one has barely left the start.
- So where does the swarm lose the lead?
- At the one gate both lanes share: a human review. Every agent drops pull requests faster than anyone can read them, so the queue becomes a tower.
- And the single agent just keeps going?
- Same pace, one small pull request at a time, a quick skim each, and it crosses first. Review capacity sets the speed, not the number of agents.
- Then what's the real lesson for a factory?
- It pays off by being reliable, predictable and manageable. You can't schedule a burst, but you can plan around a steady beat.

#### Reading

[{"type": "text", "text": "Illustrative race, not a measurement, that plays by itself in about eleven seconds. Heading: A swarm stalls at review. One steady agent finishes first."}, {"type": "text", "text": "Self-running, about eleven seconds, no presses (reduced motion and stills show the final frame). 0–2 s, the burst: twelve swarm agents launch at once and race ahead toward the Review gate; one steady agent sets off at a constant pace. 2–9 s, the pile-up: pull request cards stack two wide into a tower against the gate (Review queue piles up: 12 agents, one human reviewer) while the swarm jitters in place behind it; the steady agent opens a small pull request on every beat; each runs to the gate, is reviewed there (a check) and only then lands past it as a merge. 11 s, the finish: the steady agent crosses the finish line (Finished first: small PRs, reviewed one at a time) with ten merges past the gate; the swarm is still stuck behind its pile."}, {"type": "table", "caption": "Two lanes in the same race (illustrative)", "columns": ["Lane", "Start", "At review", "Merges", "Finish"], "rows": [["Swarm (pink): 12 agents at once", "Bursts far ahead", "A tower of 20 waiting pull requests", "None through the gate", "Still stuck behind the pile"], ["Steady (blue): 1 agent, one pace", "Constant pace", "Small PR, quick skim", "Ten, each after its review", "Finished first"]]}]

#### Visualization

slide-type: concept
techniques: swimlane, unit-chart, illustration
composition: juxtaposed
animation: playhead, progressive-reveal
devices: direct-labels, pictograms, annotation, highlight
continuity: follows #steady-throughput (a steady intake beats a flood) by racing a swarm against one steady agent through the same review gate, calling back #trust-your-process's quick skim; releases into #freight-not-race-cars, which asks why, if steady wins, setting it up feels slow at first

#### Rank

total: 84.2
scores: thesis 3, arc 3, focus 2, encoding 2, evidence -, voice 2, memorability 3
fingerprint: b90d8553d085
rubric: 3
ranked: 2026-12-21
why: Faded stray annotations add noise.
fix: Swimlane + unit chart with one red reverted count. Title: 'A swarm sprints into review and stalls. One steady agent finishes first.'

