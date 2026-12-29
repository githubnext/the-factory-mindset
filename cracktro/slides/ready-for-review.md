### Agents play the review rounds, so a person steps in once. {#ready-for-review}

#### Notes

illustrative

#### Summary

Two illustrative rallies on the same grid of review rounds. Before, a pull request bounces between its author and a
person, who is pulled in every round: nits, missing tests, re-review, merge. With agents first, marking the pull
request ready for review flips the same pull request from draft to ready and starts a rally between five agent reviewers
(code, tests, security, maintainability, specs) and PR Sous Chef, which applies their reviews and sends it back until
it converges; a person touches it once, to review and merge a clean pull request. The round counts are illustrative.
Measured on github/gh-aw: pull requests merged 15 Oct to 13 Nov 2026 went from ready for review to merged in a median
1.8 hours (n = 678 agent-reviewed PRs, snapshot 14 Nov 2026; one repository, no baseline without agents, not a
controlled comparison).

#### Keywords

ready for review, pull request review, draft pull request, ready pull request, state change, review rounds, rally,
human touch, parallel reviewers, agentic review, code review, tests, security, maintainability, specs, PR Sous Chef,
feedback loop, review pass, converge, Copilot coding agent, evidence, time to merge, median, github/gh-aw, show
evidence, measured, illustrative, no baseline

#### Captions

- Now review. That workflow opens a pull request. In the old rally a person hits it back every round. Who plays those rounds now?
- Agents do. Marking it ready for review flips the same pull request from draft to ready, and that flip starts five agent reviewers at once.
- Five reviews landing together. Who returns all those shots?
- PR Sous Chef. It applies the reviews and serves the pull request back, so agents recheck the fixes until it converges, not you.
- So a person touches it once, at the end?
- Once, to merge a clean pull request. On gh-aw that took a median 1.8 hours from ready. One repo, and no baseline without agents.

#### Steps

- On entry, before (illustrative): one pull request bounces like a rally ball over the net between its author and a human
  reviewer; Mona pops up at each human round (nits, tests?, re-review, merge) and the counter climbs to 4. First press,
  agents review first (illustrative): a second table appears with 5 agent reviewers on one side and PR Sous Chef on the
  other, a counter at 0 human touches, and the same pull request as a dashed grey Draft pill.
- Ready for review: the pill flips from dashed grey Draft to solid green Ready, and the flip starts the agent rally:
  the pull request bounces between a row of five purple reviewer dots and PR Sous Chef, which applies their reviews,
  for three review passes until the last row ticks converged. The human counter stays 0.
- Clean PR: a green line carries the pull request to a single Mona, clean PR, review and merge; the counter turns to 1
  human touch against 4 above.
- The 4 and the 1 stay; ruled off below, one small measured line: 1.8 h, the median from ready for review to merge on
  github/gh-aw for 678 agent-reviewed pull requests merged 15 Oct to 13 Nov 2026 (snapshot 14 Nov 2026; one repository,
  no baseline without agents, not a controlled comparison).

#### Reading

[{"type": "text", "text": "Two illustrative rallies, one above the other. Heading: Agents play the review rounds, so a person steps in once. Before: the pull request bounces between its author and a human reviewer, 4 human review rounds (nits, tests?, re-review, merge). Agents review first: 5 agent reviewers and PR Sous Chef play the rounds, and there is 1 human touch."}, {"type": "table", "caption": "One pull request through ready for review (illustrative)", "columns": ["Stage", "Who", "What happens"], "rows": [["Draft pull request", "Agent", "The agent opens the pull request as a draft and is still working on it"], ["Ready for review", "Event", "The same pull request changes state from Draft to Ready; that event starts the reviewers"], ["Parallel reviewers", "Five agents", "Code, tests, security, maintainability and specs review at the same time"], ["PR Sous Chef", "Agent", "Takes the reviews and applies them"], ["Feedback loop", "PR Sous Chef to reviewers", "Sends the pull request back for another review pass until it converges"], ["Clean PR + evidence", "Human", "Reviews applied, tests pass, evidence linked; a person reviews and merges a clean pull request"]]}, {"type": "text", "text": "Measured: median 1.8 hours from ready for review to merge on github/gh-aw, pull requests merged 15 Oct to 13 Nov 2026, snapshot 14 Nov 2026, n = 678 reviewed pull requests; one repository, not a controlled comparison. Also 938 of 1,263 merged pull requests checked by agents first, 1,337 reviews and 965 Copilot fix commits. In gh-aw, reviewer workflows start on ready_for_review and the PR Sous Chef workflow (.github/workflows/pr-sous-chef.md) nudges the Copilot coding agent to apply their reviews; the five reviewer lanes follow the talk's slide and the three review passes are illustrative."}]

#### Visualization

slide-type: data
analytical-intent: comparison, flow
narrative-pattern: contrast, journey
techniques: custom:rally-strip, big-number
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight, direct-labels, evidence-drill
continuity: brings the Transform your process band to its worked example, the review process teams already run with agents woven in; contrasts a person pulled into every review round with agents playing the rounds and a person stepping in once; hands off to #feedback-loops, which lifts that loop out of review into a pattern for any process

#### Rank

total: 78.8
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 2, voice 3, memorability 1
fingerprint: dd38d5df3ca1
rubric: 3
ranked: 2026-12-21
why: Boringness 2: predictable box-and-arrow pipeline; 1.8 h median has no baseline.
fix: Before/after strip plot with a baseline beside the 1.8 h median. Title: 'Agents review first, so humans merge a clean PR in 1.8 hours.'

