### Every repo's factory differs. A person still merges. {#factory-of-factories}

#### Notes

illustrative

#### Summary

Building a factory is itself a prompt: "/agentic-workflows make me a factory for …" produces one repository's factory
(daily improvers and intent, a coding agent, a pull request, agent reviewers and a person who merges, with a fix loop).
That factory can be copied and adapted for every repository, so factories multiply and each one differs: more or fewer
reviewers and improvers, a triage agent, a fix loop, a different engine. What never mutates is the human merge. The
factories, mutations and counts are illustrative.

#### Keywords

factory of factories, /agentic-workflows, prompt, workflow generation, process factory, budding, small multiples,
mutation, no two alike, agent reviewers, daily improvers, triage agent, fix loop, engine, Copilot, Claude, person merges,
human in the loop, scale, 128 repositories, close-up, illustrative

#### Captions

- If a workflow can clean the factory, can a workflow build the next factory?
- Yes. You type one prompt: make me a factory for this repo. Out comes improvers, a coding agent, agent reviewers, and a person who merges.
- One factory is nice. What happens when every repository wants one?
- It buds. Each copy adapts to its repo: more reviewers, no improvers, a triage agent, a different engine. Sorted by gene, no two cells match.
- Pick any copy. What changed, and what didn't?
- Repo 105 added triage and a reviewer, and dropped the improvers and the fix loop. Light every merge dot: that's the design rule. Illustrative, not a fleet count.

#### Steps

- Illustrative. The speaker's prompt types itself across the slide: /agentic-workflows (green) make me a factory for …
- The prompt shrinks to a command bar ("… for this repo") and produces one factory: two daily improvers file intent as an
  issue, Copilot codes it, a pull request, two agent reviewers, a person merges (green ring), with a dashed fix loop back
  to Copilot.
- The factory folds into its cell of a 16×8 grid and buds, faster and faster, into 128 copies, one per combination of
  five genes, sorted so the grid reads by gene: columns are blocks of 1–4 reviewers with 0–3 improvers inside; rows are
  Copilot or Claude, with or without a triage agent and a fix loop. Every copy keeps a green merge dot. Below, a gene key:
  across, reviewers and improvers; down, engine, triage and fix loop.
- The grid dims and repo 105's factory is magnified: a triage agent and a third reviewer marked as added, Claude codes, and,
  faded in place, the daily improvers and fix loop it dropped; a person still merges.
- Everything in the grid fades except the 128 merge dots, which grow. Under the close-up: The merge never mutates.

#### Reading

[{"type":"text","text":"Illustrative diagram. Heading: Every repo's factory differs. A person still merges. First, a prompt types itself in large monospace: \"/agentic-workflows\" in green, then \"make me a factory for …\". The prompt shrinks to a command bar ending \"this repo\" and a factory assembles left to right: two daily improver agents above feed an intent issue; Copilot codes it into a pull request; two agent reviewers check it; a person, ringed in green, merges; a dashed fix loop runs from the reviewers back to Copilot. The factory folds into its cell of a 16 by 8 grid and buds into 128 tiny copies, one per combination of five genes, sorted so the grid reads by gene: columns are blocks of 1 to 4 reviewers, each with 0 to 3 improvers; rows are Copilot or Claude, with or without a triage agent and a fix loop. Every copy ends in a green merge dot. The grid is headed \"One factory per repo, 128 repos, no two alike\", with a gene key below: across, reviewers and improvers; down, engine, triage and fix loop. Next, the grid dims and repo 105's factory is magnified in a panel: a triage agent and a third reviewer marked as added, Claude codes, and the daily improvers and fix loop it dropped shown faded; a person still merges. Last, everything in the grid fades except the 128 merge dots, which grow, and a line under the close-up reads: The merge never mutates. Source line: Illustrative, not a fleet measurement, 128 gene mixes of one prompt's factory, after the gh-aw cracktro #workflows-process-factory."}]

#### Visualization

slide-type: diagram
techniques: small-multiples, flow-diagram
composition: sequential, nested
animation: progressive-reveal, morph, semantic-zoom, custom:budding
devices: highlight, direct-labels, annotation
continuity: opens the Scale the factory band after #eat-the-toil closes The Steady Factory, answering the question #scale-the-factory asks (what happens with hundreds of repositories?) with the speaker's prompt and its budding copies; hands off to #enterprise-campaigns, which coordinates work across many repositories' factories
