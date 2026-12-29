### Daily small PRs overtake one giant PR. {#subscriptions-to-goodness}

#### Summary

Every pull request's value decays as docs drift, tests rot and dependencies age, big or small. In one illustrative
month under that single decay rule, one giant agent pull request lands tall on day one and melts toward zero, while a
scheduled workflow that lands one small, reviewable pull request a day keeps refilling: its older tiles fade too, yet it
overtakes the one-off within about ten days and then holds steady. gh-aw runs 144 workflows on a daily schedule
(measured, snapshot 17 Nov 2026), a count of schedules rather than merged pull requests. Harvest goodness constantly.

#### Keywords

daily small PRs, one giant PR, one-off, subscription, decay, same decay, crossover, overtake, plateau, holds steady,
refill, scheduled workflows, daily schedule, reviewable, docs drift, tests rot, deps age, 144 daily workflows,
schedules not merged PRs, gh-aw, measured, illustrative month, show evidence, harvest goodness

#### Captions

- The train runs on a timetable now. So what do we ship on it? One huge agent pull request that fixes everything at once?
- That's a one-off. Huge on day one, then it wears off. And to be fair, small pull requests wear off at exactly the same rate.
- Then why would the small ones ever win?
- Because the schedule keeps refilling. Old fixes fade, a fresh one lands every morning. Within about ten days the stream passes the big bang, then it just holds.
- Is anyone actually running that many schedules?
- The month is illustrative; the count isn't. gh-aw runs a hundred forty-four daily workflows. That's schedules, not merged pull requests, but each one is a tap. Harvest goodness constantly.

#### Steps

- The month shrinks and dims. A large measured 144 takes the stage, gh-aw workflows on a daily schedule, over 144 small plateau marks, one per daily schedule (schedules, not merged PRs; snapshot 17 Nov 2026), with Show evidence.

#### Reading

[{"type": "text", "text": "Illustrative month, labelled on stage with its assumptions (every PR loses about 13% of its value a day; giant PR = 16 small PRs), with one measured count after it. The month plays by itself in about nine seconds; one press reveals the count. Heading: Daily small PRs overtake one giant PR. Lede: Every PR decays the same way. Only a schedule keeps refilling."}, {"type": "text", "text": "On entry (reduced motion and stills show each end state): a playhead walks a 30-day month under one rule, every PR keeps e to the minus age over seven of its value. Day one: one tall orange block, One giant agent PR. It is a single silhouette that melts as the days pass: docs drift, tests rot, deps age, and nothing refills it. In front of it a blue stack gains one full tile a day while its older tiles thin and pale. Where the stack passes the block a marker reads Day 9: overtaken. At day thirty the blue stack reads Small daily PRs hold steady; the orange remainder reads Melts toward zero. Press 1: the month shrinks to the left and dims, and a large Measured 144 leads: gh-aw workflows on a daily schedule, snapshot 17 Nov 2026, above 144 small plateau marks, one per daily schedule, not a merged PR; with a Show evidence button."}, {"type": "table", "caption": "One decay rule, two ways to spend the timetable (illustrative month)", "columns": ["Lane", "Day one", "Days 2–30", "Day thirty"], "rows": [["One giant agent PR (orange)", "A tall block, 16 small PRs' worth", "Melts: same decay, nothing refills it", "Near zero"], ["One small PR a day (blue tiles)", "One tile", "One fresh tile a day, older tiles fade; overtakes on day nine", "Holds steady at about 7.5 small PRs' worth"]]}, {"type": "text", "text": "Measured: 144 workflows in github/gh-aw .github/workflows with a daily schedule, snapshot 17 Nov 2026 (the count on #week-of-daily-runs; a 15 Dec 2026 re-measure found 146; recount with cracktro/refresh/week-of-daily-runs.md). It counts schedules, not merged pull requests. Show evidence quotes gh-aw's schedule syntax docs."}]

#### Visualization

slide-type: data
techniques: unit-chart, area-chart, big-number
composition: superposed
animation: playhead, progressive-reveal
analytical-intent: temporal
narrative-pattern: contrast
devices: direct-labels, annotation, pictograms, evidence-drill, highlight
continuity: answers the question #freight-not-race-cars hands off (once the rails run on a timetable, what do you ship on it?) with an illustrative month where every PR decays at the same rate, so one giant PR melts away while a daily stream of small PRs overtakes and holds steady, anchored by the measured 144 daily gh-aw workflows; releases into #eat-the-toil, which asks what that steady stream buys the people in the factory

#### Rank

total: 63.6
scores: thesis 3, arc 2, focus 1, encoding 2, evidence 1, voice 2, memorability 2
fingerprint: 7456dc05f55f
rubric: 3
ranked: 2026-12-21
why: Two stacked takeaways crowd the navigator; 'many daily workflows' has no count or source.
fix: Unit chart vs decay bar with a measured count. Title: 'Subscriptions compound. One-offs decay.'

