### Forty-two mutations shaped Go Fan. Now its own runs grade the next one. {#workflows-evolve}

#### Summary

A factory improves itself. Measured on gh-aw (snapshot 2 Dec 2026): Go Fan, a daily workflow that reviews one Go
dependency, began as a prompt, became a small Markdown workflow on 29 Nov 2025, and changed through 42 commits by 17 Nov
2026. Eight of those commits are named mutations: selection, strict-mode immunity, a shared import, a cache repair, a
new output, a network fallback, an A/B experiment with graders and an eval, and economy model routing. Since October its
own runs grade prompt variants against each other. The generation 1 prompt and the run, audit, edit loop are an
illustrative simplification.

#### Keywords

workflows evolve, Go Fan, go-fan.md, mutation, selection, genome, git history, commits, A/B experiment, graders, evals,
fitness, continuous improvement, model routing, gh-aw, measured, show evidence

#### Captions

- So how do the workflows themselves get better? Take Go Fan: it reviews one Go dependency every weekday.
- It started as one prompt in November 2025. A year later its Markdown had changed forty-two times.
- Same file the whole time? What changed?
- Eight named mutations. Review recent dependencies first, run in strict mode, import shared tools, fix the cache, fall back when the network is blocked.
- And in October?
- An A/B experiment. Graders and an eval score every run, so its own runs grade the next mutation. Still evolving. But does anyone use what it delivers?

#### Steps

- Measured on gh-aw: 42 grey dots sweep onto a time axis from Nov 2025 to Dec 2026, one per commit to go-fan.md, stacked
  by week; generation 1 on 29 Nov 2025 with an illustrative prompt and run, audit, edit loop; a genome table lists eight
  genes at their first values.
- Dec 2025: mutations 1 and 2 turn purple on the axis; deps flips any → recent first (selection), strict flips false →
  true (immunity).
- Apr–May 2026: mutations 3 to 5; imports reporting → go-source-analysis (gene transfer), cache implicit → state.json
  (repair), output discussion → issue (mutation).
- Aug 2026: mutation 6; network required → fallback (adaptation).
- Peak: 15 Oct 2026, mutation 7 is ringed; experiment — → A/B + graders. Now its runs grade the next mutation: control vs
  candidate prompt, graders for steps and tool failures, an eval for review completeness, a call after 20 runs per variant.
- 3 Nov 2026: mutation 8; model default → router/economy (metabolism). 8 named of 42 commits. Still evolving.

#### Reading

[
  {"type": "text", "text": "Heading: Forty-two mutations shaped Go Fan. Now its own runs grade the next one. Measured on github/gh-aw (snapshot 2 Dec 2026): the git history of .github/workflows/go-fan.md holds 42 commits from 29 Nov 2025 to 17 Nov 2026. Go Fan reviews one Go dependency every weekday. Genes are abridged from the first and current go-fan.md; the generation 1 prompt and the run, audit, edit loop are illustrative."},
  {"type": "table", "caption": "Go Fan's eight named mutations", "columns": ["#", "Changed", "Mutation", "Gene", "First", "Now"], "rows": [["1", "10 Dec 2025", "Selection", "deps", "any", "recent first"], ["2", "19 Dec 2025", "Immunity", "strict", "false", "true"], ["3", "2 Apr 2026", "Gene transfer", "imports", "reporting", "go-source-analysis"], ["4", "1 May 2026", "Repair", "cache", "implicit", "state.json"], ["5", "8 May 2026", "Mutation", "output", "discussion", "issue"], ["6", "27 Aug 2026", "Adaptation", "network", "required", "fallback"], ["7", "15 Oct 2026", "Variants", "experiment", "none", "A/B + graders"], ["8", "3 Nov 2026", "Metabolism", "model", "default", "router/economy"]]},
  {"type": "text", "text": "Peak: since 15 Oct 2026 Go Fan's runs grade the next mutation. An A/B experiment splits runs between a control and a candidate prompt; graders count execution steps and tool failures, an eval checks the module review is complete, and the call waits for 20 runs per variant. 8 named of 42 commits; still evolving."}
]

#### Visualization

slide-type: data
analytical-intent: temporal, comparison
narrative-pattern: journey, transformation
techniques: timeline, dot-plot, table
composition: juxtaposed
animation: progressive-reveal
devices: highlight, annotation, direct-labels, evidence-drill
continuity: answers the question #week-of-daily-runs hands off (how do workflows get better?) with Go Fan's measured lineage; hands off to #delivered-is-not-adopted by asking whether anyone uses what the factory delivers
