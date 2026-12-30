### Let agents play the review rounds. Aim for one human step. {#ready-for-review}

#### Notes

illustrative

#### Summary

Two illustrative rallies on the same grid of review rounds. Before, a pull request bounces between its author and a
person, who is pulled in every round: nits, missing tests, re-review, merge. With agents first, marking the pull
request ready for review flips the same pull request from draft to ready and starts a rally between five agent reviewers
(code, tests, security, maintainability, specs) and PR Sous Chef, which asks Copilot to address
their reviews. In this picture agents recheck the fixes until the pull request converges, and a person steps in once, to
review and merge it: that is the goal, not a count. The rounds and touch counts are illustrative.

#### Keywords

ready for review, pull request review, draft pull request, ready pull request, state change, review rounds, rally,
human touch, parallel reviewers, agentic review, code review, tests, security, maintainability, specs, PR Sous Chef,
feedback loop, review pass, converge, Copilot coding agent, github/gh-aw, show evidence, illustrative

#### Captions

- Now review. That workflow opens a pull request. In the old rally a person hits it back every round. Who plays those rounds now?
- Agents do. Marking it ready for review flips the same pull request from draft to ready, and that flip starts the agent reviewers, five in this picture.
- Five reviews landing together. Who returns all those shots?
- PR Sous Chef. It asks Copilot to address the open reviews. In this picture, agents then recheck the fixes until the pull request converges.
- So a person touches it once, at the end?
- That is the goal: one look, then merge.

#### Steps

- On entry, before (illustrative): one pull request bounces like a rally ball over the net between its author and a human
  reviewer; Mona pops up at each human round (nits, tests?, re-review, merge) and the counter climbs to 4. First press,
  agents review first (illustrative): a second table appears with 5 agent reviewers on one side and PR Sous Chef on the
  other, a counter at 0 human touches, and the same pull request as a dashed grey Draft pill.
- Ready for review: the pill flips from dashed grey Draft to solid green Ready, and the flip starts the agent rally:
  the pull request bounces between a row of five purple reviewer dots and PR Sous Chef, which asks Copilot to
  address their reviews; in this picture that takes three review passes, until the last row ticks converged. The human counter stays 0.
- Clean PR: a green line carries the pull request to a single Mona, clean PR, review and merge; the counter turns to 1
  human touch against 4 above.

#### Reading

[{"type": "text", "text": "Two illustrative rallies, one above the other. Heading: Let agents play the review rounds. Aim for one human step. Before: the pull request bounces between its author and a human reviewer, 4 human review rounds (nits, tests?, re-review, merge). Agents review first: 5 agent reviewers and PR Sous Chef play the rounds, and there is 1 human touch."}, {"type": "table", "caption": "One pull request through ready for review (illustrative)", "columns": ["Stage", "Who", "What happens"], "rows": [["Draft pull request", "Agent", "The agent opens the pull request as a draft and is still working on it"], ["Ready for review", "Event", "The same pull request changes state from Draft to Ready; that event starts the reviewers"], ["Parallel reviewers", "Five agents", "Code, tests, security, maintainability and specs review at the same time"], ["PR Sous Chef", "Agent", "Asks Copilot to address the open reviews"], ["Feedback loop", "Agent reviewers", "In this picture, agents recheck the fixes, pass after pass, until the pull request converges"], ["Clean PR + evidence", "Human", "Reviews applied, tests pass, evidence linked; a person reviews and merges a clean pull request"]]}, {"type": "text", "text": "In gh-aw, reviewer workflows start on ready_for_review and the PR Sous Chef workflow (.github/workflows/pr-sous-chef.md) nudges the Copilot coding agent to address their reviews; the five reviewer lanes follow the talk's slide and the three review passes, the recheck loop and the single human touch are illustrative."}]

#### Visualization

slide-type: data
analytical-intent: comparison, flow
narrative-pattern: contrast, journey
techniques: custom:rally-strip, big-number
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight, direct-labels, evidence-drill
continuity: brings the Transform your process band to its worked example, the review process teams already run with agents woven in; contrasts a person pulled into every review round with agents playing the rounds and one human step as the goal; hands off to #feedback-loops, which lifts that loop out of review into a pattern for any process
