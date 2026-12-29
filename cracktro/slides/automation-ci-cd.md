### CI/CD runs every script. Judgment work still rides on your back. {#automation-ci-cd}

#### Notes

illustrative

#### Summary

CI/CD on GitHub Actions is automation the audience already runs: a push to main and the same build, test and deploy
steps ship every change with nobody typing them. It automates only what can be scripted. Work that needs judgment,
such as issue triage, docs drift, flaky-test investigation, code cleanup and review prep, passes the stations unstamped
and piles up for a person to carry by hand. The same rails (triggers, runners, permissions) have room for more
stations, and what would come out of them is a pull request a person reviews.

#### Keywords

automation, CI/CD, GitHub Actions, pipeline, build, test, deploy, triggers, runners, permissions, deterministic,
scripted steps, judgment, triage, docs drift, flaky tests, code cleanup, review prep, manual work, pull request

#### Captions

- Everyone here already automates. What happens on your repository the moment a change lands on main?
- Actions picks it up: build, test, deploy. Same steps every time, and nobody types them. That's the automation stage of the three-stage lens from earlier.
- Then why does the team still feel buried in work?
- Because that line only runs what you can script. Sorting new issues, docs that drift, a flaky test, cleanup, getting a change ready for review: each needs judgment, so it still lands on someone's back.
- Could that judgment work ride the same line?
- Same triggers, same runners, same permission controls. The stations are empty for now, and what comes out isn't a deploy but a pull request you review. Filling those stations means changing what we build: the process, not each change by hand.

#### Steps

- "Judgment work still rides on your back." completes the title; pink "?" parcels now ride the belt and the presses
  stay up. Past the Shipped bin a heap of pink parcels (triage, docs drift, flaky test, review prep, cleanup) drops in
  under "Needs judgment · by hand", and a person carries two more strapped to their back.
- The two empty dashed stations at the end of the belt turn blue under "Same rails · triggers, runners, permissions.
  These stations stand empty.", followed by a dashed "→ PR · you review" tag.

#### Reading

[{"type":"text","text":"Illustrative line-art scene, not data. Title: CI/CD runs every script. A conveyor belt starts at a hopper marked \"push to main\" and runs under three stations, Build, Test and Deploy; each press stamps a parcel, which turns green with a check and falls into a Shipped bin. Two more stations at the end of the belt are empty dashed outlines. Under the belt: \"Scripted · same steps every run · nobody types them\". Next the title gains \"Judgment work still rides on your back.\" in pink. Pink parcels marked \"?\" ride the belt unstamped; past the Shipped bin a heap of pink parcels labelled Triage, Docs drift, Flaky test, Review prep and Cleanup piles up under \"Needs judgment · by hand\", and a stick figure carries two more strapped to their back. Last, the two empty stations turn blue under \"Same rails · triggers, runners, permissions. These stations stand empty.\" with a dashed \"→ PR · you review\" tag."}]

#### Visualization

slide-type: concept
narrative-pattern: contrast
techniques: illustration, custom:conveyor-pile
composition: custom:belt-and-heap
animation: progressive-reveal, ambient
devices: pictograms, direct-labels, annotation
continuity: reuses the line-art conveyor of the #process opener (its pin 1, "Rails: the CI/CD you run") and leaves the empty stations and "PR · you review" tag for #agents-on-actions, which mounts an agent on those same rails

#### Rank

total: 87.7
scores: thesis 3, arc 3, focus 2, encoding 3, evidence -, voice 2, memorability 2
fingerprint: dd9bf9db605d
rubric: 3
ranked: 2026-12-21
why: Two rails, three chips and a long label dilute focus.
fix: Contrast archetype: empty stations pulse as judgment chips drop in. Title: 'CI/CD runs the script. Judgment work still waits for hands.'

