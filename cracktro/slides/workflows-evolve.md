### Go Fan was edited 42 times; its own runs will now pick the next prompt. {#workflows-evolve}

#### Summary

A workflow does not have to be right on day one. Measured on gh-aw (snapshot 2 Dec 2026): Go Fan, a weekday workflow
that reviews one Go dependency, changed through 42 commits between 29 Nov 2025 and 17 Nov 2026; eight of them are named
behaviour changes (an editorial pick, listed in the notes). Since 15 Oct 2026 an experiment is set up to run a leaner candidate
prompt against the current one; it wins only if its step count falls while review completeness and tool failures stay within
their guardrails, after at least 20 runs per variant. No experiment result is shown.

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

- Eight of the 42 commits light up as purple dots on the trunk (close pairs rise on a stem), behaviour changes picked
  editorially; three get short direct labels below the trunk: strict mode, cache fix, network fallback (the rest are in
  the notes and Show evidence); the 15 Oct dot is tagged "15 Oct · A/B test added".
- The 15 Oct 2026 dot, where the A/B test was added, is ringed; a dotted line drops into a wide panel headed "Research
  scope (sketch) · A vs B"; a dashed pill in the gate reads "? awaiting ≥20 runs each". The trunk dims
  to context. Row A, the current prompt, sprawls through open-ended research (an uncountable cloud of paths that fades
  out, ending "… no cap"). Row B, a leaner prompt, has a bounded set on a dashed rail: README and 3 releases as solid
  blocks, up to 5 searches as dashed outlines (a cap, not a count).
- A two-post gate titled "B wins only in all 3 zones" drops in front of B's arrowhead; inside, three scales shade
  their pass zones: steps saved ≥3 at 95% confidence, review complete ≥0.90, tool failures ≤5. No marker sits on any
  scale: there is no result in the data.

#### Reading

[
  {"type": "text", "text": "Heading: Go Fan was edited 42 times; its own runs will now pick the next prompt. Measured on github/gh-aw (snapshot 2 Dec 2026): the git history of .github/workflows/go-fan.md holds 42 commits from 29 Nov 2025 to 17 Nov 2026, drawn as ticks on a trunk at their true days. Go Fan reviews one Go dependency every weekday."},
  {"type": "text", "text": "Eight commits are named behaviour changes (editorial pick), drawn as purple dots; three are labelled: strict mode, cache fix, network fallback. The one on 15 Oct 2026 added an A/B test, opened below: row A, the current prompt, sprawls through open-ended research (drawn as an uncountable, fading cloud: scope, not a count) ; row B, a leaner prompt, has a bounded set: README and 3 releases as solid blocks, up to 5 searches as dashed outlines. Each needs at least 20 runs; the result is not in the data. A gate then drops in front of B with three scales whose pass zones are shaded: B wins only if it takes at least 3 fewer steps (95% confidence), review completeness stays at or above 0.90 and tool failures at or below 5; no result marker is drawn."}
]

#### Visualization

slide-type: data
analytical-intent: temporal, comparison
narrative-pattern: journey, transformation
techniques: timeline, custom:research-sprawl-vs-blocks
composition: custom:ab-gate-gauges
animation: progressive-reveal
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

