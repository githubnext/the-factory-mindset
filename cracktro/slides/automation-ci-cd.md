### CI/CD already runs the script. It stops where judgment starts. {#automation-ci-cd}

#### Notes

illustrative

#### Summary

CI/CD on GitHub Actions is automation the audience already runs: a push to main triggers build, test and
deploy, the same scripted steps every run with nobody typing them. It automates only what can be scripted; work that
needs judgment, such as triage, docs drift, flaky-test investigation, code cleanup and review prep, is still done by
hand. The same rails (triggers, runners, permissions) could carry that work and end in a pull request a person reviews.

#### Keywords

automation, CI/CD, GitHub Actions, pipeline, build, test, deploy, triggers, runners, permissions, deterministic,
scripted steps, judgment, triage, docs drift, flaky tests, code cleanup, review prep, manual work, pull request

#### Captions

- Everyone here already automates. What happens on your repository the moment a change lands on main?
- Actions picks it up: build, test, deploy. Same steps every time, and nobody types them. That's the automation stage from the quote.
- Then why does the team still feel buried in work?
- Because that line only runs what you can script. Sorting new issues, docs that drift, a flaky test, cleanup, getting a change ready for review: each needs judgment, so we still do it by hand.
- Could that judgment work ride the same line?
- Same triggers, same runners, same permissions. The stations are empty for now, and what comes out isn't a deploy but a pull request you review. Filling those stations means changing what we build: the process, not each change by hand.

#### Steps

- "It stops where judgment starts." completes the title; the pipeline fades back and three pink cards drop in below
  it under "Still by hand · needs judgment": triage issues, fix docs drift, chase flaky tests.
- A dashed rail branches off the same trigger under "Same Actions rails: triggers, runners, permissions"; its three
  stations are empty and it ends in a "PR · you review" pill.

#### Reading

[{"type":"text","text":"Title: CI/CD already runs the script. Below it, a pipeline: a blue trigger pill, \"push to main\", feeds three stations on one line, Build, Test and Deploy, ending in a green \"Shipped\" pill. A pulse runs the line and each station turns green. Under it: \"Scripted · same steps every run · nobody types them\". Next the title gains \"It stops where judgment starts.\" in pink, the pipeline fades back, and three pink cards appear below it under \"Still by hand · needs judgment\": Triage issues, Fix docs drift, Chase flaky tests. Last, a dashed rail branches down from the same trigger, labelled \"Same Actions rails: triggers, runners, permissions\". Its three stations are empty dashed squares, and it ends in a green \"PR · you review\" pill."}]

#### Visualization

slide-type: diagram
narrative-pattern: contrast
techniques: flow-diagram, custom:empty-rail
composition: superposed
animation: progressive-reveal, outcome-loop
devices: direct-labels, annotation
continuity: grounds the quote's automation stage in the CI/CD pipeline this audience already runs; its empty dashed rail and "PR · you review" output set up #agents-on-actions, which puts an agent on those same rails
