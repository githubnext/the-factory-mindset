# Cracktro slide list

Ordered slides of the factory mindset talk, linked by stable Id (`#<id>`), never by position. Format: one `###`
section `<Heading> {#<id>}` per slide, then `####` fields Notes (optional: `illustrative`), Summary, Keywords and
Captions. Update these sections together with `deck.js` (`scheme: "light"`, Universe skin). The runtime generates the
evidence band header from `BANDS`; it is listed here too. A docs build refreshes captions.js after changes to this list.

Deliberate deviation from the default deck: this is a focused remake of a mainstage talk, not a repository's default
deck. It has no product band, no workflow inventory and no animated flow explainer. The talk states one idea (the
factory mindset), tests it against gh-aw's own measured factory in a single evidence band, and closes. The title,
mindset interlude and finale are header-less solo slides. Evidence slides marked `illustrative` are placeholders until
their producers replace them with measured slides.

### The factory mindset. {#title}

#### Summary

The title: the factory mindset, told through GitHub Agentic Workflows, opens as pixel pieces assemble into one
composition.

#### Keywords

title, factory mindset, GitHub Agentic Workflows, gh-aw, GitHub Universe, opening

#### Captions

- Everyone here ships through pull requests and Actions. So what actually changes when agents join the line?
- We stop typing every change by hand and start building the process that turns intent into reviewed work.

### Stop manually translating intent into code. {#factory-mindset}

#### Notes

illustrative

#### Summary

Engineer processes that create trusted features: the same code tiles, placed one at a time by hand, snap into a
factory grid that takes intent in and ships pull requests through your review.

#### Keywords

factory mindset, intent, process, trusted features, reviewed pull requests, agentic workflows, thesis, mosaic

#### Captions

- Look at the bench: loose parts everywhere, and you place each one by hand. Every tile is a line of code someone typed. Is that really the job?
- It's how most of us still work: read the request, translate it, place one piece, then the next. Slow, and a bit crooked.
- So what changes when the same pieces become a process instead?
- Intent goes in at the top and the line rebuilds the code, row by row. You move to the gate at the end: most pull requests get your check, some go back. We design the line; it keeps shipping.

#### Steps

- "Engineer processes that create trusted features." The same tiles snap into an ordered factory grid. Intent goes in
  at the top and the scan rebuilds the code row by row; each change comes out as a pull request at your review gate,
  where most get a check and some are sent back.

#### Reading

[{"type":"text","text":"Illustrative. Two statements: \"Stop manually translating intent into code.\" and \"Engineer processes that create trusted features.\" Beside them, a pixel mosaic of coloured tiles, some holding code glyphs. First only the first statement shows; loose, faded tiles lie around the mosaic frame and a person places them into it by hand, one at a time and slightly crooked. On the next step the second statement appears and the same tiles snap into an ordered grid that works as a factory: an intent card drops in at the top, a scan line passes through the grid lighting each row it rebuilds, and each change comes out as a pull request at a \"you review\" gate, where most get a check and some are sent back, again and again."}]

#### Visualization

slide-type: concept
narrative-pattern: transformation
techniques: illustration, custom:pixel-mosaic
composition: juxtaposed
animation: morph, outcome-loop
devices: direct-labels
continuity: echoes the title slide's pixel pieces; hands off to the evidence band's reviewed pull requests

### gh-aw builds gh-aw {#evidence}

#### Summary

Band header (evidence): gh-aw builds itself with agentic workflows; does a factory of agentic workflows actually
ship, run and get adopted?

#### Keywords

evidence, gh-aw, measured, dogfooding, pull requests, workflow runs, adoption

#### Captions

- Big claims are easy. Does any team actually run its own project like a factory?
- The gh-aw team does: its own agentic workflows help build it. So let's check what that line ships, runs and keeps.

### How PRs land {#how-prs-land}

#### Notes

illustrative

#### Summary

Illustrative placeholder: how pull requests opened by gh-aw's agentic workflows are reviewed and merged.

#### Keywords

pull requests, merge, review, gh-aw, safe outputs, evidence, illustrative

#### Captions

- First test of any factory: does the work reach main, or pile up waiting for someone?
- Agent pull requests go through the same review as everyone's. Here we follow how they get there.

### A week of daily runs {#week-of-daily-runs}

#### Notes

illustrative

#### Summary

Illustrative placeholder: one week of gh-aw's scheduled agentic workflow runs, day by day.

#### Keywords

workflow runs, schedule, daily, GitHub Actions, gh-aw, evidence, illustrative

#### Captions

- A demo runs once. What does a normal week look like when nobody is watching?
- The line runs on a schedule, every day. We count the runs, including the quiet days.

### Workflows evolve. Runs select. {#workflows-evolve}

#### Notes

illustrative

#### Summary

Illustrative placeholder: gh-aw's workflows change over time, and their runs show which ones keep their place.

#### Keywords

workflow evolution, selection, iteration, workflow runs, gh-aw, evidence, illustrative

#### Captions

- Do teams write these workflows once and forget them?
- No. They get edited, replaced and retired. The runs decide which ones earn their keep.

### Delivered is not adopted {#delivered-is-not-adopted}

#### Notes

illustrative

#### Summary

Illustrative placeholder: the gap between what gh-aw's agents deliver and what maintainers keep, answering whether the
factory's work gets adopted.

#### Keywords

adoption, delivered, merged, kept, maintainers, gh-aw, evidence, illustrative

#### Captions

- So the agents open pull requests and run every day. Doesn't that settle it?
- Not quite. Delivering work isn't the same as people keeping it. Adoption is the number that counts.

### The factory mindset. Build human-agent processes that work for you. {#finale}

#### Summary

The close: the factory mindset means building human-agent processes that work for you; start with GitHub Agentic
Workflows.

#### Keywords

finale, factory mindset, human-agent processes, GitHub Agentic Workflows, gh-aw, docs, next step

#### Captions

- If people leave with one idea, what should they build next week?
- Not another script. A process where people set intent, agents do the work, and every change still earns review.
