### Go Fan took 42 edits. Its next prompt has to win a test. {#workflows-evolve}

#### Summary

A workflow does not have to be right on day one. Measured on gh-aw (snapshot 2 Dec 2026): Go Fan, a weekday workflow
that reviews one Go dependency, changed through 42 commits between 29 Nov 2025 and 17 Nov 2026. Eight are named behaviour
changes (an editorial pick, listed in the notes); many others were fleet-wide changes. An A/B test added on 15 Oct 2026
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

- Eight of the 42 strips slide out of the sheet, turn purple and show their dates: "8 changed how it behaves" (an
  editorial pick). A second line says many others were fleet-wide changes.
- The sheet dims and the 15 Oct strip, where the A/B test was added, splits into two paths: A, the current prompt, loops
  through open-ended research; B, a leaner prompt, runs straight through a short, capped list. A tag says the paths are a
  sketch, not results.
- One closed gate drops in front of both paths: B wins only with 3+ fewer steps and guardrails held. Behind the gate, an
  empty dashed sheet holds a question mark and "No result yet".

#### Reading

[
  {"type": "text", "text": "Heading: Go Fan took 42 edits. Its next prompt has to win a test. Go Fan reviews one Go dependency every weekday. Measured on github/gh-aw (snapshot 2 Dec 2026): the git history of .github/workflows/go-fan.md holds 42 commits from 29 Nov 2025 to 17 Nov 2026. Each is drawn as a paper strip pasted on one prompt sheet, top to bottom by date; a strip's height on the sheet is its date, not the line it changed."},
  {"type": "text", "text": "Eight commits are named behaviour changes (editorial pick) and slide out in purple with their dates: 10 Dec, 19 Dec, 2 Apr, 1 May, 8 May, 27 Aug, 15 Oct and 3 Nov. Many others were fleet-wide changes. The 15 Oct strip added an A/B test and splits into two paths, a sketch of scope and not of results: A, the current prompt, loops through open-ended research; B, a leaner prompt, runs straight through a short, capped list. Both lead to one closed gate. B wins only with at least 3 fewer steps (95% confidence) while review completeness stays at or above 0.90 and tool failures at or below 5, after at least 20 runs each. Behind the gate is an empty sheet with a question mark: no result yet."}
]

#### Visualization

slide-type: data
analytical-intent: temporal, comparison
narrative-pattern: journey, transformation
techniques: illustration, custom:patched-prompt-sheet, big-number
composition: custom:sheet-forks-to-one-gate
animation: progressive-reveal, staged-transition
devices: highlight, direct-labels, evidence-drill
continuity: answers the question #week-of-daily-runs hands off (how do workflows get better?) with Go Fan's measured commit history; hands off to #delivered-is-not-adopted by asking whether anyone uses what the factory delivers

#### Rank

total: 65.2
scores: thesis 2, arc 3, focus 2, encoding 2, evidence 1, voice 2, memorability 1
fingerprint: 87b459e3e073
rubric: 3
ranked: 2026-12-21
why: Illustrative seed prompt and loop are unlabelled; heading conflates 42 commits with mutations.
fix: Lineage/phylogeny gene tree with 8 mutation nodes on 42 commit ticks, ILLUSTRATIVE tag on the seed. Title: 'Forty-two commits, eight mutations: Go Fan now grades its own next change.'

