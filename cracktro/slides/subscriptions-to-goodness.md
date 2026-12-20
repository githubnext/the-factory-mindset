### Don't buy one-offs. Subscribe to goodness. {#subscriptions-to-goodness}

#### Summary

A self-running illustrative month, plus one measured figure. A one-off, one giant agent pull request, lands on day one as a big
spike, then the value it still pays off decays as docs drift, tests rot and dependencies age. Below it, five subscriptions
(docs freshness, test coverage, dependency hygiene, dead-code cleanup, issue triage), each a scheduled agentic workflow, drop
one small, reviewable pull request every day, and every tile stays. On gh-aw, many workflows already run on a daily schedule,
and each one is a subscription. Harvest goodness constantly.

#### Keywords

subscriptions to goodness, one-off, burst, giant pull request, decay, subscription, scheduled workflows, daily workflows,
docs freshness, test coverage, dependency hygiene, dead-code cleanup, issue triage, small pull requests, reviewable, harvest,
continuous improvement, calendar, gh-aw, many daily workflows, measured, show evidence, illustrative month

#### Captions

- The train runs on a timetable now. So what do we ship on it? One huge agent pull request that fixes everything?
- That's a one-off. Watch the top lane: a big spike on day one, then docs drift, tests rot and its value decays within weeks.
- So what fills the timetable instead?
- Subscriptions. Each workflow owns one chore, docs, tests, dependencies, dead code, triage, and drops a small pull request every day. Every tile stays.
- Is anyone actually running that many?
- gh-aw already runs many daily workflows, and each one is a subscription. The month is illustrative. Harvest goodness constantly.

#### Reading

[{"type": "text", "text": "Illustrative month, not a measurement, that plays by itself in about twelve seconds, plus one measured figure. Heading: Don't buy one-offs. Subscribe to goodness. Lede: A one-off spikes once, then decays. (A subscription delivers every day. joins the lede on day eight, about 2.6 seconds in.) Tag: Illustrative month, one tile = one small PR."}, {"type": "text", "text": "Self-running, about twelve seconds, no presses (reduced motion and stills show the final frame). A playhead walks a 30-day calendar, one day every 0.3 seconds. 0.5 s, day one: the One-off lane (pink, One giant agent PR; bar: value still paying off) shows a tall spike, Big burst, done once; the five Subscriptions rows (green, scheduled agentic workflows, one small PR a day each) each get their first tile. Days 2–30, about 0.8–9.2 s: the one-off bars shrink day by day, labelled Docs drift (day 9), Tests rot (day 17) and Deps age (day 25), while every subscription row adds one tile a day and keeps them all. About 9.5 s, end of the month: the one-off lane reads Done once. Then it decays.; a bracket on the subscriptions reads Every day. Small, reviewable, and it all stays. About 10 s, the Peak: gh-aw already runs many daily workflows. Each one is a subscription. with a Show evidence button. About 11 s, the close lands."}, {"type": "table", "caption": "Two ways to spend the timetable (illustrative month)", "columns": ["Lane", "Day one", "Days 2–30", "End of the month"], "rows": [["One-off (pink): one giant agent PR", "A big spike, done once", "Value decays: docs drift, tests rot, deps age", "Done once. Then it decays."], ["Subscriptions (green): docs freshness, test coverage, dependency hygiene, dead-code cleanup, issue triage", "One small PR each", "One small, reviewable PR each, every day", "Thirty tiles per row, and they all stay"]]}, {"type": "text", "text": "Measured: gh-aw already runs many daily workflows (144 workflows in github/gh-aw .github/workflows with a daily schedule, snapshot 17 Nov 2026 (the point-in-time count shown on #week-of-daily-runs; recount with cracktro/refresh/week-of-daily-runs.md, whose 15 Dec 2026 re-measure found 146, not material); the stage says many. Show evidence quotes gh-aw's schedule syntax docs (fuzzy daily schedules). Close: Harvest goodness constantly. Every small win stays."}]

#### Visualization

slide-type: concept
techniques: unit-chart, bar-chart, illustration
composition: juxtaposed
animation: playhead, progressive-reveal
devices: direct-labels, annotation, pictograms, evidence-drill, highlight
continuity: answers the question #freight-not-race-cars hands off (once the rails run on a timetable, what do you ship on them?) with a calendar month where a one-off spike decays while five daily subscriptions add a small tile every day, noting that gh-aw already runs many daily workflows; releases into #eat-the-toil, which asks what those subscriptions buy the people in the factory

#### Rank

total: 81.8
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 2, voice 3, memorability 2
fingerprint: 6d3ec757af09
rubric: 1
ranked: 2026-12-16
why: An action title that is true from frame one. A playhead-driven month builds Establisher (spike), then build (decay with drift, rot and age), then Peak (measured 144), then Release ('Harvest goodness constantly'). The captions are question-led and hand off cleanly. Points are lost for three accent hues, lanes in different units, a cryptic source tail, and dark-theme captures that render light.
fix: Apply the visual-language.md 'one accent' technique with a juxtaposed small-multiples layout on a shared value axis: two lanes measured the same way, muted heading. Fix the dark tokens and trim the source line. New title: 'One-offs decay. Subscriptions compound.'
