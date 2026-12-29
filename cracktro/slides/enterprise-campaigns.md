### Change one campaign; eleven factories follow. The unenrolled repo never connects. {#enterprise-campaigns}

#### Notes

illustrative

#### Summary

Scaling up to enterprise problems: one control repository (gh cao, Central Agentic Ops, a GitHub Next research prototype
whose interfaces may change) holds centralized campaigns for compliance, security and quality. Its dispatcher sends one
worker per repository with a one-mission prompt through a single gate that widens in stages: review reaches one repo,
limited live a few, scheduled live every enrolled repo. A repo that is not enrolled sits behind a padlocked barrier and never
connects. Campaign workers run from the control repo, each against one enrolled repo. Centralized campaigns, many repositories,
less maintenance toil. Simulated and illustrative, not operational data; the counts are invented.

#### Keywords

enterprise, centralized campaigns, gh cao, Central Agentic Ops, control repo, dispatcher, worker, one repo per worker,
one mission per prompt, repo factories, compliance, security, quality, staged rollout, widening gate, review, limited live,
scheduled live, enrolled, not enrolled, padlock, hub and spoke, less maintenance toil, research prototype, illustrative

#### Captions

- Every repo now has its own factory. Who keeps compliance, security and quality consistent across all of them without editing each one?
- A control repo holds the campaigns. Its dispatcher sends one worker per repo with one mission, and a gate decides how many repos it may reach.
- So what stops a bad campaign from hitting everything at once?
- The gate widens in stages: review touches one repo, limited live a few, scheduled live every enrolled one. Each stage is a chance to stop.
- And the repo that never signed up?
- It sits behind a weld that never opens. Enrolment is the opt-in. Illustrative counts, and gh cao is still a research prototype.

#### Steps

- Security gets one edited line, File one issue, and enters review. A pulse rings out from the control repo, the gate
  opens a narrow slot and one worker travels to repo A, which turns green. Counter: 1 of 11.
- Limited live: the gate opens wider and workers reach B and C. Counter: 3 of 11.
- Scheduled live: the gate opens all the way round to the padlocked barrier in front of L. Workers fan out to D
  through K and every enrolled repo is green. L is never reached. Counter: 11 of 11.
- Peak: Compliance and Quality pass the same gates: the wall swings shut, then opens in the same three stages while
  their workers reach each enrolled repo. L stays behind the barrier. Line: One edit in one repo. No per-repo copies.

#### Reading

[{"type": "text", "text": "Illustrative diagram. Eyebrow: Scaling up to enterprise problems. Heading: Change one campaign; eleven factories follow. The unenrolled repo never connects. Left: one control repo holds a Security campaign card, with Compliance and Quality as small icons below. Right: the control repo is a hub inside a closed circular gate; twelve repos, A to L, stand in a ring outside it. L, at the bottom, is not enrolled: a heavy striped barrier with a padlock stands in front of it. Counter: 0 of 11 repos reached, gate closed. Security gets one edited line, File one issue, and enters review. A pulse rings out from the control repo, the gate opens a narrow slot and one worker travels to repo A, which turns green. Counter: 1 of 11. Limited live: the gate opens wider and workers reach B and C. Counter: 3 of 11. Scheduled live: the gate opens all the way round to the padlocked barrier in front of L. Workers fan out to D through K and every enrolled repo is green. L is never reached. Counter: 11 of 11. Peak: Compliance and Quality pass the same gates: the wall swings shut, then opens in the same three stages while their workers reach each enrolled repo. L stays behind the barrier. Line: One edit in one repo. No per-repo copies. The slide is labelled illustrative: a simulated rollout, not operational data; campaigns, repos and counts are invented. gh cao, Central Agentic Ops, is a GitHub Next research prototype whose interfaces may change; after the gh-aw cracktro centralized campaigns slide. Simplified: in CAO, review also routes output to a review repository instead of the target, and scheduled live normally starts with a small max_repos rather than every enrolled repo (gh-cao docs, rollout-and-routing.md)."}]

#### Visualization

slide-type: diagram
techniques: custom:hub-and-spoke, custom:widening-gate
composition: custom:radial, sequential
animation: staged-transition, custom:travelling-workers, progressive-reveal
devices: highlight, direct-labels, annotation
continuity: answers the question #factory-of-factories leaves open (every repo has its own factory; how do you keep enterprise concerns consistent across them?) with one control repo whose campaigns pass a widening gate to every enrolled factory; closes the Scale the factory band and hands off to #evidence, which asks whether gh-aw's own factory measurably ships

#### Rank

total: 74.2
scores: thesis 3, arc 2, focus 2, encoding 2, evidence 3, voice 2, memorability 1
fingerprint: c77202b7d6ec
rubric: 3
ranked: 2026-12-21
why: Boringness 2: predictable 4x3 card grid whose icons turn green.
fix: Staged rollout hub-and-spoke through widening gates. Title: 'Change one campaign; eleven factories follow and the unenrolled repo never connects.'

