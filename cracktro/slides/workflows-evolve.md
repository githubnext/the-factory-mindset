### Go Fan wasn't finished on day one: 42 edits in its first year. {#workflows-evolve}

#### Summary

A workflow does not have to be right on day one. Measured on gh-aw (snapshot 2 Dec 2026): Go Fan, a weekday workflow
that reviews one Go dependency, changed through 42 commits between 29 Nov 2025 and 17 Nov 2026. Eight are named behaviour
changes (an editorial pick); many others were fleet-wide changes. An A/B test added on 15 Oct 2026
sets a leaner prompt against the current one. The leaner one wins only with at least 3 fewer steps while review
completeness stays at or above 0.90 and tool failures at or below 5, after at least 20 runs each. No result is shown.

#### Keywords

workflows evolve, Go Fan, go-fan.md, git history, commits, A/B experiment, control, candidate, graders, evals,
continuous improvement, gh-aw, measured, show evidence

#### Captions

- How do workflows get better after they ship? Take Go Fan, the one that reviews a Go dependency each weekday.
- Nobody wrote it right on day one. A year of edits followed, some to its own behaviour, many swept in with fleet-wide changes.
- So someone tweaks the prompt and hopes it helps?
- Partly. Since October a leaner prompt is set up to run beside the current one. It only wins if it takes fewer steps without hurting the review, and its own runs will decide.
- Better workflows, fine. But does anyone use what it delivers?

#### Steps

- Eight of the 42 slips turn purple and, one after another, each feeds a dated patch in one column, top to bottom by date,
  from "10 Dec, recent dependencies first" to "3 Nov, economy model routing" (an editorial pick). The line above the sheet
  reads: 8 changed how it behaves. Many others were fleet-wide changes.
- The sheet quiets except the 15 Oct patch near the bottom, the A/B test. Two equal lines leave it and end in open circles,
  "A: current prompt" and "B: leaner prompt", with "No result yet" below.

#### Reading

[
  {"type": "text", "text": "Heading: Go Fan wasn't finished on day one: 42 edits in its first year. Go Fan reviews one Go dependency every weekday. Measured on github/gh-aw (snapshot 2 Dec 2026): the git history of .github/workflows/go-fan.md holds 42 commits from 29 Nov 2025 to 17 Nov 2026. Each is drawn as a small paper slip on one large prompt sheet, top to bottom by date beside month labels; a slip's height on the sheet is its date, not the line it changed."},
  {"type": "text", "text": "Eight commits are named behaviour changes (editorial pick). Their slips turn purple and each feeds a patch in one evenly spaced column, in date order: 10 Dec, recent dependencies first; 19 Dec, strict mode; 2 Apr, shared Go analysis import; 1 May, explicit cache; 8 May, issue output; 27 Aug, network fallback; 15 Oct, A/B test; 3 Nov, economy model routing. Many others were fleet-wide changes. Last, the 15 Oct patch opens into two equal lines that end in open circles: A, the current prompt, and B, a leaner prompt. No result yet. The rule: B wins only with at least 3 fewer steps (95% confidence) while review completeness stays at or above 0.90 and tool failures at or below 5, after at least 20 runs each."}
]

#### Visualization

slide-type: data
analytical-intent: temporal
narrative-pattern: journey, transformation
techniques: timeline, unit-chart, illustration
composition: single
animation: progressive-reveal, staged-transition
devices: highlight, direct-labels, evidence-drill
continuity: answers the question #week-of-daily-runs hands off (how do workflows get better?) with Go Fan's measured commit history; ends on an open A/B fork and hands off to #delivered-is-not-adopted by asking whether anyone uses what the factory delivers

#### Rank

total: 65.2
scores: thesis 2, arc 3, focus 2, encoding 2, evidence 1, voice 2, memorability 1
fingerprint: 87b459e3e073
rubric: 3
ranked: 2026-12-21
why: Illustrative seed prompt and loop are unlabelled; heading conflates 42 commits with mutations.
fix: Lineage/phylogeny gene tree with 8 mutation nodes on 42 commit ticks, ILLUSTRATIVE tag on the seed. Title: 'Forty-two commits, eight mutations: Go Fan now grades its own next change.'

