---
name: cracktro-refresh-evidence
description: Recount the share of tracked Go lines in gh-aw test files.
---

# Refresh “Nearly two thirds of gh-aw’s Go lines are in test files.”

Use a clean, complete checkout of [github/gh-aw at 9e7e0d98769e](https://github.com/github/gh-aw/tree/9e7e0d98769ec10028527d10927fce764e72c37b)
(29 Dec 2026). At the repository root:

```sh
git rev-parse HEAD
git ls-files -z '*.go' | xargs -0 cat | wc -l
git ls-files -z '*_test.go' | xargs -0 cat | wc -l
git ls-files -z '*.go' | tr -cd '\000' | wc -c
git ls-files -z '*_test.go' | tr -cd '\000' | wc -c
```

| Tracked paths | Files | Lines | Share of lines |
|---|---:|---:|---:|
| `*.go` | 5,643 | 1,384,116 | 100% |
| `*_test.go` | 3,091 | 892,052 | 64.4% |
| Other `.go` (difference) | 2,552 | 492,064 | 35.6% |

`wc -l` counts newline characters, including blank lines, comments and generated code. Classify by filename alone.
For a new snapshot, update the commit, date and four counts in `cracktro/deck/evidence.js`, then sync
`cracktro/slides/evidence.md` and this dossier. Check that “nearly two thirds” still fits before keeping the headline.

## Story

```json story
{
  "id": "evidence",
  "workflows": ["agentic-workflows"],
  "status": "measured",
  "intent": {
    "source": "prompt",
    "provenance": ["https://github.com/github/gh-aw/tree/9e7e0d98769ec10028527d10927fce764e72c37b"],
    "problem": "How much of gh-aw’s Go code sits in test files?",
    "outcome": "Viewers distinguish the share of lines in test files from test coverage.",
    "mechanism": "Split tracked Go lines by the _test.go suffix.",
    "beneficiaries": "Developers evaluating how gh-aw builds itself.",
    "success": ["Viewers recall the nearly two-thirds share and its denominator."],
    "questions": ["What fraction of tracked Go lines are in test files?"]
  },
  "evidence": [
    { "id": "ev-tests", "level": "activity", "claim": "Nearly two thirds of gh-aw’s Go lines are in test files.", "value": "892,052 of 1,384,116 lines (64.4%)", "source": "github/gh-aw@9e7e0d98769ec10028527d10927fce764e72c37b, git ls-files and wc -l", "window": "one repository revision", "snapshot": "2026-12-29", "uncertainty": "Filename classification includes blanks, comments and generated code. It measures neither coverage nor authorship." }
  ],
  "narrative": {
    "patterns": ["contrast"],
    "thesis": "Nearly two thirds of gh-aw’s Go lines are in test files.",
    "structure": "comparison",
    "techniques": ["juxtaposition"],
    "limits": ["A line count is not test coverage or a measure of who wrote the code."],
    "beats": [
      { "assertion": "Test files contain more lines than all other Go files combined.", "visual": "One bar splits all tracked Go lines into two directly labelled segments.", "evidence": ["ev-tests"] }
    ]
  },
  "concepts": [
    { "stars": 9, "selected": true, "name": "One proportional bar", "metaphor": "none", "mechanics": "Set widths from unrounded line counts and print both counts and shares.", "rationale": "Both groups share a visible denominator." }
  ],
  "layout": "Single horizontal stacked bar",
  "interaction": "None; the entire comparison is visible on entry.",
  "band": { "id": "evidence", "role": "Opens gh-aw builds gh-aw; stands alone in the short deck." },
  "reconsider": ["Refresh when the pinned gh-aw revision changes."],
  "spatial": { "candidate": false, "reason": "A shared linear scale shows the split directly." },
  "visualization": {
    "engines": { "considered": ["plot"], "reason": "Two CSS grid tracks encode the exact ratio without axes." },
    "takeaway": "Nearly two thirds of gh-aw’s Go lines are in test files.",
    "audience": "Developers and engineering leaders",
    "data": "Tracked Go line and file counts at one revision.",
    "intent": ["part-to-whole", "comparison"],
    "patterns": ["contrast"],
    "inventory": "The full deck moves to daily schedules in #week-of-daily-runs."
  }
}
```
