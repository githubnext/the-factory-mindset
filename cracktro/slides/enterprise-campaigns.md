### Write a campaign once. Every enrolled repo runs it. {#enterprise-campaigns}

#### Notes

illustrative

#### Summary

Scaling up to enterprise problems: one control repository (gh cao, Central Agentic Ops, a GitHub Next research
prototype whose interfaces may change) holds centralized campaigns for compliance, security and quality. A dispatcher
ranks the repositories and sends one worker per repository with a one-mission prompt; each enrolled repo factory runs the
campaign locally and keeps the result. A campaign is promoted from review to limited live to scheduled live, and a repo
that is not enrolled never connects. Centralized campaigns, many repositories, less maintenance toil. Simulated and
illustrative, not operational data.

#### Keywords

enterprise, centralized campaigns, gh cao, Central Agentic Ops, control repo, dispatcher, worker, one repo per worker,
one mission per prompt, repo factories, compliance, security, quality, staged rollout, review, limited live, scheduled
live, enrolled, not enrolled, hub and spoke, less maintenance toil, research prototype, illustrative

#### Captions

- Every repo now has its own factory. But who keeps compliance, security and quality consistent across a thousand of them?
- One control repo. It holds centralized campaigns: compliance, security, quality. Change a campaign there, not in every repo.
- How does a campaign reach the repos without one giant agent touching everything?
- A dispatcher ranks the repos and sends one worker per repo, one mission per prompt. Security goes to one repo for review first.
- And when review looks good?
- Promote it: four repos, then every enrolled repo on a schedule. The unenrolled one never connects. Illustrative, and gh cao is a research prototype.

#### Steps

- Illustrative. The control repo card (gh cao, research prototype) lists three centralized campaigns: Compliance,
  Security, Quality. A dashed worker prompt reads: one repo, one mission, "Audit this repo. File one issue." To the right,
  a grid of twelve repo factories, A to K enrolled and L dashed grey: not enrolled, never connects.
- The dispatcher appears between them and wires to every enrolled factory. Security enters review: one worker travels to
  repo factory A, whose Security slot turns green. Tally: 1 of 11 repos.
- Security is promoted to limited live: workers go to B, C and D, one each; their Security slots turn green. Tally: 4 of 11.
- Security is promoted to scheduled live: workers fan out to E through K and every enrolled Security slot turns green; L
  stays disconnected. Tally: 11 of 11.
- Peak: Compliance and Quality roll out the same way; every slot of every enrolled factory is green and all three
  campaigns read scheduled live. Below: Change a campaign once. 11 repo factories follow.

#### Reading

[{"type":"text","text":"Illustrative diagram. Eyebrow: Scaling up to enterprise problems. Heading: Write a campaign once. Every enrolled repo runs it. Lede: Centralized campaigns. Many repositories. Less maintenance toil. On the left, a control repo card labelled gh cao, research prototype, lists three centralized campaigns in purple: Compliance, Security and Quality, each with a stage pill and a tally of repos. Under it a dashed worker prompt reads: one repo, one mission, Audit this repo. File one issue. A purple dispatcher node that ranks repos connects the campaigns to a trunk feeding a grid of twelve repo factory cards, A to L, each with three slots for compliance, security and quality. Repo factory L is dashed grey: not enrolled, never connects. Step by step, Security moves from review to limited live to scheduled live: a single worker dot travels to repo factory A, then to B, C and D, then to E through K, and each Security slot turns green as its worker finishes; the tally climbs from 1 to 4 to 11 of 11 repos. At the peak, Compliance and Quality roll out the same way, every slot of the eleven enrolled factories turns green, all three pills read scheduled live, and a line reads: Change a campaign once. 11 repo factories follow. Source lines: Illustrative, simulated rollout, not operational data, campaigns and repos are invented; gh cao, Central Agentic Ops, is a GitHub Next research prototype whose interfaces may change; after the gh-aw cracktro centralized campaigns and dispatcher and worker slides."}]

#### Visualization

slide-type: diagram
techniques: flow-diagram, small-multiples, custom:hub-and-spoke
composition: sequential, juxtaposed
animation: progressive-reveal, staged-transition, custom:travelling-workers
devices: highlight, direct-labels, annotation
continuity: answers the question #factory-of-factories leaves open (every repo has its own factory; how do you keep enterprise concerns consistent across them?) with one control repo whose campaigns roll out to every enrolled factory; closes the Scale the factory band and hands off to #evidence, which asks whether gh-aw's own factory measurably ships
