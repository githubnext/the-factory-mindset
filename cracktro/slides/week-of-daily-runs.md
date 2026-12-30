### Fuzzy schedules flatten a would-be 144-run midnight spike to at most 17 an hour. {#week-of-daily-runs}

#### Summary

A factory has to keep running when nobody is watching, without stampeding the infrastructure it shares. If every daily
workflow used the same fixed cron, such as `0 0 * * *`, they would all fire in one hour: an illustrative, hypothetical
midnight spike. Measured on gh-aw (snapshot 17 Nov 2026): 144 workflows run on a daily schedule, and fuzzy schedules
scatter them by the UTC hour of their compiled cron. Plain `daily` never lands on 00–01 UTC and
weights 02–05 UTC three times; some authors ask for `daily around` an hour, and the compiler scatters around that. The
busiest hour holds 17 workflows, under 12% of the fleet. Weekends run lighter (111 a day; 33 are weekday-only).

#### Keywords

week of daily runs, schedule, daily, fuzzy schedule, scattered cron, cron, UTC, skyline, unit chart, midnight spike,
counterfactual, load spikes, thundering herd, fleet, GitHub Actions, gh-aw, measured, illustrative, show evidence

#### Captions

- We've counted test files. Now look at what runs every day in that same repo. A hundred and forty-four workflows say "daily". What if they all meant midnight?
- That tower, and it's hypothetical: one fixed cron, every agent hitting the same runners and rate limits in the same hour.
- So what does the compiler actually do with "daily"?
- Plain daily hashes the repository and file path into a scattered time: never 00 or 01 UTC, triple weight on 02 to 05. Some authors ask for an hour, and it scatters around that.
- And the tallest stack after that?
- Seventeen of a hundred and forty-four, and midnight stays empty. No author had to coordinate it. So how do the workflows themselves get better?

#### Steps

- Measured on gh-aw: the blocks fly from the hypothetical tower to the UTC hour in each workflow's compiled fuzzy
  cron on weekdays; the tallest stack falls from 144 to 17, a dashed outline keeps the tower's height, and each hour
  shows its count.
- The scheduler's bands for plain daily: a dashed outline marks 00–01 UTC, never chosen and empty; a purple band marks 02–05 UTC,
  weighted ×3; the busiest column is outlined: 17 at 05 UTC.
- Peak: The busiest hour holds under 12% of the fleet. Midnight holds none. Snapshot 17 Nov 2026.

#### Reading

[
  {"type": "text", "text": "Heading: Fuzzy schedules flatten a would-be 144-run midnight spike to at most 17 an hour. Illustrative and hypothetical: if all 144 daily workflows shared one fixed cron, 0 0 * * *, they would stack into one tower of 144 runs at 00 UTC. Measured on gh-aw (snapshot 17 Nov 2026): 144 workflows in .github/workflows with a daily schedule, placed by the UTC hour of the first cron in each compiled lock file. One block is one workflow; the skyline shows Monday to Friday."},
  {"type": "table", "caption": "Daily workflows per UTC hour, weekdays and weekends", "columns": ["UTC hour", "Mon–Fri", "Sat–Sun"], "rows": [["00", "0", "0"], ["01", "0", "0"], ["02", "8", "7"], ["03", "13", "11"], ["04", "8", "8"], ["05", "17", "15"], ["06", "4", "4"], ["07", "7", "5"], ["08", "9", "7"], ["09", "7", "6"], ["10", "7", "4"], ["11", "11", "7"], ["12", "6", "4"], ["13", "5", "2"], ["14", "11", "4"], ["15", "6", "4"], ["16", "0", "0"], ["17", "3", "3"], ["18", "5", "5"], ["19", "3", "3"], ["20", "6", "6"], ["21", "1", "1"], ["22", "3", "1"], ["23", "4", "4"], ["Runs a day", "144", "111"]]},
  {"type": "text", "text": "For plain daily, the fuzzy scheduler never picks 00–01 UTC and weights 02–05 UTC three times over 06–23 UTC. Workflows that say daily around an hour are scattered near the hour their author chose. The tallest stack falls from a hypothetical 144 to a measured 17 at 05 UTC on weekdays, under 12% of the fleet; 33 workflows run on weekdays only. Peak: The busiest hour holds under 12% of the fleet. Midnight holds none."}
]

#### Visualization

slide-type: data
analytical-intent: distribution, comparison
narrative-pattern: contrast, transformation
techniques: unit-chart, big-number
composition: single
animation: morph
devices: highlight, annotation, direct-labels, reference-line, evidence-drill
continuity: shifts from the share of gh-aw's Go files that are tests in #evidence to when its daily workflows run, scattering a hypothetical midnight tower into the measured skyline; hands off to #workflows-evolve by asking how the workflows themselves get better

#### Rank

total: 80.3
scores: thesis 3, arc 2, focus 2, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 8e4c0ae975b0
rubric: 3
ranked: 2026-12-21
why: Five identical weekday rows repeat the same numbers.
fix: Single hero chart: 24-hour clock-face bars with an empty midnight wedge. Title: 'The scheduler keeps midnight empty: 144 daily workflows, never more than 17 an hour.'

