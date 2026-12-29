### Of 5,250 delivered outputs, only 3 in 100 were adopted by a person. {#delivered-is-not-adopted}

#### Summary

Delivered is not adopted. Measured on gh-aw's own workflows (Metrics Collector lifecycle ledger, snapshot 7 Dec 2026):
5,250 safe outputs delivered between 17 Nov and 3 Dec 2026 flow to their adoption state. 3,825 (72.9%) were settled
with no person asked: 2,972 accepted at delivery, 842 bookkeeping, 11 bot merges or legacy records. 782 (14.9%) are pending or
have no evidence yet, and unknown is not zero; 479 (9.1%) are marked rejected, and this snapshot does not say whether a person or
automation did it. Only 164 (3.1%), about 3 in 100, were adopted by
a person, the only adoption that counts as value: 164 of the 1,425 outputs left after delivery-rule, bookkeeping, bot-merge and legacy records (11.5%). Pull requests
fared best: 103 of 142 merged by a person. Measure that ribbon with gh aw logs --adoption --json before claiming value.

#### Keywords

delivered, adopted, adoption, acceptance, explicit human adoption, safe outputs, lifecycle ledger, metrics collector,
sankey, unknown is not zero, rejected, pull requests merged, value attribution, gh aw logs --adoption, gh-aw, measured,
show evidence

#### Captions

- Over two weeks, gh-aw's own workflows delivered more than five thousand outputs. That's value, right?
- Delivered only means applied. Most were accepted by rule at delivery: comments, reviews, labels, or bookkeeping. No person was asked.
- And the hundreds with no answer yet, or the ones marked rejected? Did people turn those down?
- Unknown isn't zero, and rejected doesn't always mean a person said no. Only a person's yes counts: about three in a hundred. Pull requests fared best. Measure that ribbon before you claim value.

#### Steps

- First, a purple bar of 5,250 outputs delivered by gh-aw's own workflows over two weeks splits into four pale purple
  ribbons, each as wide at its end as at the bar, beside the question Where did they go?; the title's second line waits in
  grey. Delivered means applied; adopted means a person said yes. Then 3,825 (72.9%) turn grey, no person asked: 2,972
  accepted by rule at delivery, 842 not applicable, 11 bot merges or legacy records.
- 782 (14.9%) are hatched, no answer yet: 717 unknown and 65 pending; unknown is not zero. 479 (9.1%) are marked rejected; the snapshot does not
  separate people from automation. The grey
  ribbon keeps only its total.
- Peak: the other ribbons fade and lose their labels, the title's second line turns green and one thin green ribbon runs
  to a large green 164, 3.1%, adopted by a person. A single line notes the 5,086 others: no person's yes on record. The
  wider detail (164 of the 1,425 left after delivery-rule, bookkeeping, bot-merge and legacy records, 103 of 142 pull requests, the gh aw logs --adoption --json command)
  is in the notes and Show evidence.

#### Reading

[
  {"type": "text", "text": "Heading: Of 5,250 delivered outputs, only 3 in 100 were adopted by a person. Measured on github/gh-aw: the Metrics Collector lifecycle ledger (metrics/lifecycle.json), 5,250 retained deliveries from 17 Nov to 3 Dec 2026, snapshot 7 Dec 2026. Delivered means an agent's safe output was applied; adopted means a person said yes."},
  {"type": "table", "caption": "Where 5,250 delivered outputs ended up (the slide groups the middle rows: no person asked 3,825, no answer yet 782)", "columns": ["Adoption state", "Outputs", "Share of delivered", "What it means"], "rows": [["Adopted by a person", "164", "3.1%", "the only kind that counts as value"], ["Bot merge or legacy rule", "11", "0.2%", "3 bot merges, 8 legacy records"], ["Accepted at delivery", "2,972", "56.6%", "comments, reviews, labels: no person"], ["Not applicable", "842", "16.0%", "ledger, memory, coverage uploads"], ["Pending", "65", "1.2%", "still open, awaiting a decision"], ["Unknown", "717", "13.7%", "no evidence yet: not a zero"], ["Marked rejected", "479", "9.1%", "closed, unmerged or reversed; the snapshot does not say by whom"]]},
  {"type": "text", "text": "Peak: only 164 outputs (3.1%), about 3 in 100, were adopted by a person; the 5,086 others have no person's yes on record. In the notes and Show evidence: 164 is 11.5% of the 1,425 outputs left after delivery-rule, bookkeeping, bot-merge and legacy records. Pull requests fared best: 103 of 142 merged by a person. Coverage is partial: 841 workflow runs were unavailable, which counts runs, not outputs, and is not the 717 unknown outputs. Unknown is not zero. Measure your own fleet with gh aw logs --adoption --json before claiming value."}
]

#### Visualization

slide-type: data
analytical-intent: flow, part-to-whole
narrative-pattern: reveal, contrast
techniques: sankey, big-number
composition: single
animation: progressive-reveal, staged-transition
devices: highlight, direct-labels, annotation, evidence-drill
continuity: answers the question #workflows-evolve hands off (does anyone use what it delivers?) with gh-aw's measured adoption ledger; closes the evidence band and hands off to #factory-metaphor by naming the one number worth measuring

#### Rank

total: 92.4
scores: thesis 3, arc 3, focus 2, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: fcb958c62716
rubric: 3
ranked: 2026-12-21
why: Seven labelled states plus a side card compete with the thin green ribbon.
fix: Flow/sankey reveal: fade non-adopted states to one grey river. Title: 'Delivered is not adopted: a person said yes to 3 in 100.'

