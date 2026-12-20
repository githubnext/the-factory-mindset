### Agents review first. Humans meet a clean pull request. {#ready-for-review}

#### Notes

illustrative

#### Summary

Marking a pull request ready for review is a state change: the same pull request goes from draft to ready, and that
event starts agent reviewers in parallel (code, tests, security, maintainability, specs). PR Sous Chef takes their
reviews, applies them and sends the pull request back to the reviewers in a feedback loop until it converges, so a
person only meets a clean pull request with its evidence. On github/gh-aw, pull requests merged 15 Oct to 13 Nov 2026
went from ready for review to merged in a median 1.8 hours (snapshot 14 Nov 2026; one repository, not a controlled
comparison). The flow is illustrative; the number is measured.

#### Keywords

ready for review, pull request review, draft pull request, ready pull request, state change, parallel reviewers, agentic
review, code review, tests, security, maintainability, specs, PR Sous Chef, feedback loop, review pass, converge, Copilot
coding agent, evidence, time to merge, median, github/gh-aw, show evidence, measured, illustrative

#### Captions

- Now review. That workflow opens a draft pull request. Does a human still read every line of it, like before?
- Not anymore. We keep the same pull request and the same button, and weave agents in: Ready for review flips that same pull request from draft to ready, and the flip starts five agent reviewers at once.
- Five reviews landing at once. Who acts on all of them?
- PR Sous Chef. It eats the reviews, applies them and sends the pull request round again, so agents check the fixes, not you.
- So a person only shows up at the end, on a clean pull request?
- Right. On gh-aw, ready for review to merged took a median 1.8 hours. One repo, not a controlled test.

#### Steps

- The flip starts the reviewers: the Ready for review button is pressed and the same pull request card changes state,
  from a dashed grey Draft to a solid green Ready; that event fans out to five purple agent reviewers in parallel: code,
  tests, security, maintainability, specs. Each bar fills at its own pace and ticks when done.
- PR Sous Chef: the reviews flow into a purple PR Sous Chef node that applies them; a purple feedback loop runs from
  Sous Chef back to the reviewers, a dot rides it once per review pass, three pass marks light and the label turns to
  converged.
- Clean PR: a green clean pull request comes out with its evidence (reviews applied, tests pass, evidence linked). Only
  now does a person appear: Mona reviews and merges a clean pull request.
- Peak, measured: a blue bracket spans ready for review to merged, and the number reads 1.8 h, the median on github/gh-aw
  for pull requests merged 15 Oct to 13 Nov 2026 (snapshot 14 Nov 2026; one repository, not a controlled comparison).

#### Reading

[{"type": "text", "text": "Illustrative flow, left to right. Heading: Agents review first. Humans meet a clean pull request."}, {"type": "table", "caption": "One pull request through ready for review (illustrative)", "columns": ["Stage", "Who", "What happens"], "rows": [["Draft pull request", "Agent", "The agent opens the pull request as a draft and is still working on it"], ["Ready for review", "Event", "The same pull request changes state from Draft to Ready; that event starts the reviewers"], ["Parallel reviewers", "Five agents", "Code, tests, security, maintainability and specs review at the same time"], ["PR Sous Chef", "Agent", "Takes the reviews and applies them"], ["Feedback loop", "PR Sous Chef to reviewers", "Sends the pull request back for another review pass until it converges"], ["Clean PR + evidence", "Human", "Reviews applied, tests pass, evidence linked; a person reviews and merges a clean pull request"]]}, {"type": "text", "text": "Measured: median 1.8 hours from ready for review to merge on github/gh-aw, pull requests merged 15 Oct to 13 Nov 2026, snapshot 14 Nov 2026, n = 678 reviewed pull requests; one repository, not a controlled comparison. Also 938 of 1,263 merged pull requests checked by agents first, 1,337 reviews and 965 Copilot fix commits. In gh-aw, reviewer workflows start on ready_for_review and the PR Sous Chef workflow (.github/workflows/pr-sous-chef.md) nudges the Copilot coding agent to apply their reviews; the five reviewer lanes follow the talk's slide and the three review passes are illustrative."}]

#### Visualization

slide-type: data
analytical-intent: flow
narrative-pattern: journey, reveal
techniques: flow-diagram, big-number
composition: sequential
animation: progressive-reveal
devices: annotation, highlight, direct-labels, evidence-drill
continuity: brings the Transform your process band to its worked example, the review process teams already run with agents woven in; follows the pull request through the PR Sous Chef review loop to a person; hands off to #feedback-loops, which lifts that loop out of review into a pattern for any process
