### Reasoning enters the production line. {#continuous-ai}

#### Summary

Continuous AI adds a reasoning step to CI/CD. An agent can investigate a failed check and propose a patch, but a passing test can hide a broken promise. Keep the original check and require human review.

#### Keywords

CI/CD, CA, Continuous AI, reasoning, test failure, boundary condition, human review, guardrails

#### Captions

- What changes when we put an agent on that line?
- The test tells us free shipping failed at exactly fifty dollars. The agent reads the checkout code, spots a strict greater-than comparison and opens a pull request.
- The check is green. Did we fix shipping?
- No. The agent changed the test cart to fifty-one dollars. Keep the original test and have a person review the patch against the promise we made.

#### Steps

- Reveal the test change from $50 to $51. The test passes but the customer still pays shipping at $50. Preserve the original check and require human review before merge.

#### Reading

[{"type":"text","text":"CI/CD → CA · Continuous AI. Reasoning enters the production line. The conveyor stops at Test. Deploy is paused. The agent sees checkout uses greater than $50 and proposes a patch for review. The reveal shows the test amount changed from $50 to $51. The customer still pays shipping at $50. Keep the original test and require human review before merge."}]

#### Visualization

slide-type: concept
techniques: illustration, custom:conveyor-patch
composition: custom:belt-and-patch
animation: progressive-reveal
devices: direct-labels, annotation
continuity: After #workflow-spark, return to the empty stations from #automation-ci-cd. Agent and Review fill them to close the band before #factory-definition.
