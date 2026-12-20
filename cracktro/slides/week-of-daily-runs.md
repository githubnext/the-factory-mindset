### No midnight, no stampede: 144 daily workflows, at most 17 an hour. {#week-of-daily-runs}

#### Summary

A factory has to keep running when nobody is watching, without stampeding the infrastructure it shares. Measured on gh-aw
(snapshot 17 Nov 2026): 144 workflows run on a daily schedule. Placed by the UTC hour of their compiled cron, they fill
every weekday with 144 runs and every weekend day with 111 (33 run on weekdays only). Fuzzy schedules never pick 00–01
UTC, weight 02–05 UTC three times, and scatter the rest: the busiest hour holds 17 workflows, under 12% of the fleet, and
midnight holds none.

#### Keywords

week of daily runs, schedule, daily, fuzzy schedule, scattered cron, cron, UTC, heat map, weekday, weekend, load spikes,
thundering herd, fleet, GitHub Actions, gh-aw, measured, show evidence

#### Captions

- It ships. But a factory runs every day, nobody watching. A hundred and forty-four daily workflows: what happens at midnight?
- Nothing. Every weekday the grid fills hour by hour, and 00 and 01 UTC stay empty.
- So where do they all go?
- The scheduler scatters them. It prefers 02 to 05 UTC, three times the weight, but even the busiest hour holds just seventeen.
- And weekends?
- Lighter: thirty-three are weekday-only. Under twelve percent of the fleet at peak, none at midnight. Spread, not stacked. So how do workflows get better?

#### Steps

- Measured on gh-aw: a grid of seven weekdays by 24 UTC hours fills as a playhead sweeps the day; each cell counts the
  daily workflows whose compiled cron fires in that hour, deeper purple for more; runs a day count up on the right, 144 on
  weekdays and 111 on weekends.
- The scheduler's bands: a dashed outline marks 00–01 UTC, never chosen and empty; a purple outline marks 02–05 UTC,
  weighted ×3, the busiest stretch; the busiest cell is outlined: 17 at 05 UTC on weekdays.
- Saturday and Sunday are outlined: weekends run lighter, 111 runs a day instead of 144, because 33 workflows run on
  weekdays only.
- Peak: The busiest hour holds under 12% of the fleet. Midnight holds none. Snapshot 17 Nov 2026.

#### Reading

[
  {"type": "text", "text": "Heading: No midnight, no stampede: 144 daily workflows, at most 17 an hour. Measured on gh-aw (snapshot 17 Nov 2026): 144 workflows in .github/workflows with a daily schedule, placed by the UTC hour of the first cron in each compiled lock file. Monday to Friday share one row of counts; Saturday and Sunday share another."},
  {"type": "table", "caption": "Daily workflows per UTC hour, weekdays and weekends", "columns": ["UTC hour", "Mon–Fri", "Sat–Sun"], "rows": [["00", "0", "0"], ["01", "0", "0"], ["02", "8", "7"], ["03", "13", "11"], ["04", "8", "8"], ["05", "17", "15"], ["06", "4", "4"], ["07", "7", "5"], ["08", "9", "7"], ["09", "7", "6"], ["10", "7", "4"], ["11", "11", "7"], ["12", "6", "4"], ["13", "5", "2"], ["14", "11", "4"], ["15", "6", "4"], ["16", "0", "0"], ["17", "3", "3"], ["18", "5", "5"], ["19", "3", "3"], ["20", "6", "6"], ["21", "1", "1"], ["22", "3", "1"], ["23", "4", "4"], ["Runs a day", "144", "111"]]},
  {"type": "text", "text": "The fuzzy scheduler never picks 00–01 UTC and weights 02–05 UTC three times over 06–23 UTC. The busiest cell is 17 workflows at 05 UTC on weekdays, under 12% of the fleet; 33 workflows run on weekdays only. Peak: The busiest hour holds under 12% of the fleet. Midnight holds none."}
]

#### Visualization

slide-type: data
analytical-intent: distribution, temporal
narrative-pattern: overview-to-detail, rhythm
techniques: heatmap, bar-chart
composition: juxtaposed
animation: playhead
devices: highlight, annotation, direct-labels, evidence-drill
continuity: answers the question #how-prs-land hands off (does the factory keep running all week?) with a measured week of daily schedules; hands off to #workflows-evolve by asking how the workflows themselves get better
