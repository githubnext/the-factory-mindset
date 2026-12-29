### One steady agent merges as much as twelve. The swarm's extra PRs just pile up. {#tortoise-and-hare}

#### Summary

An illustrative race, not a measurement, with one printed assumption: one review per beat in both lanes. Every agent opens
ten small pull requests, one per beat, and the reviewer clears one per beat. One steady agent has ten merged and nothing left
to review, so it crosses the finish. Twelve agents also have ten merged, plus 110 pull requests waiting in a pile that pushes
them back from the gate. When review is the constraint, more agents add waiting, not output.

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

[{"type": "text", "text": "Illustrative race, not a measurement, that plays by itself in about eleven seconds. Heading: One steady agent merges as much as twelve. The swarm's extra PRs just pile up."}, {"type": "text", "text": "Printed assumption at the Review gate: one review per beat, both lanes. Every agent opens ten small pull requests. Finish means nothing left to review."}, {"type": "text", "text": "Self-running, about eleven seconds, no presses (reduced motion and stills show the final frame). The burst: twelve swarm agents race ahead while one steady agent sets off at a constant pace. The pile-up: the swarm opens twelve pull requests per beat and the reviewer clears one, so waiting cards heap up in a crooked pile against the reviewer and push the agents back; the steady agent opens one per beat and each runs along the lane to the reviewer and merges as it arrives. The finish: both lanes have ten merged; the steady agent crosses the line with 0 waiting, the swarm has 110 PRs waiting."}, {"type": "table", "caption": "Two lanes in the same race (illustrative)", "columns": ["Lane", "Opened", "Merged", "Waiting for review", "Finish"], "rows": [["Swarm (pink): 12 agents, 10 PRs each", "120", "10", "110", "Not finished"], ["Steady (blue): 1 agent, 10 PRs", "10", "10", "0", "Crosses the line: nothing left to review"]]}, {"type": "text", "text": "Takeaway: when review is the constraint, more agents add waiting, not output. If reviewers have slack, more agents do help."}]

#### Visualization

slide-type: concept
techniques: swimlane, unit-chart, illustration
composition: juxtaposed
animation: playhead, progressive-reveal
devices: direct-labels, pictograms, annotation, highlight
continuity: follows #steady-throughput (a steady intake beats a flood) by counting what a swarm buys at the same review pace: the same ten merges plus 110 PRs waiting, calling back #trust-your-process's quick skim; releases into #freight-not-race-cars, which asks why, if steady wins, setting it up feels slow at first

#### Rank

total: 84.2
scores: thesis 3, arc 3, focus 2, encoding 2, evidence -, voice 2, memorability 3
fingerprint: b90d8553d085
rubric: 3
ranked: 2026-12-21
why: Faded stray annotations add noise.
fix: Swimlane + unit chart with one red reverted count. Title: 'A swarm sprints into review and stalls. One steady agent finishes first.'

