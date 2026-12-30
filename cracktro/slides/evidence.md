### Nearly two thirds of gh-aw’s Go lines are in test files. {#evidence}

#### Summary

gh-aw uses its own workflows to build gh-aw. In its repository, 892,052 of 1,384,116 tracked Go lines
are in files ending in `_test.go`. That’s 64.4% of lines, not a measure of test coverage or authorship.

#### Keywords

evidence, gh-aw, dogfooding, Go, test files, lines of code

#### Captions

- gh-aw uses its own workflows to build gh-aw. What does checking that work look like in the repository?
- Count every line in every tracked Go file. That gives us nearly 1.4 million lines.
- Nearly two thirds of those lines are in test files. That’s more than all the other Go files combined.
- The count includes blank lines, comments and generated code. It can’t tell us what the tests cover or who wrote them.

#### Reading

[{"type":"text","text":"Nearly two thirds of gh-aw’s Go lines are in test files. Counts include blank lines, comments and generated code. They tell us neither test coverage nor who wrote the code."},{"type":"table","caption":"github/gh-aw · 9e7e0d98769e · 29 Dec 2026","columns":["Go files","Files","Lines","Share of lines"],"rows":[["Test files","3,091","892,052","64.4%"],["Other Go files","2,552","492,064","35.6%"],["Total","5,643","1,384,116","100.0%"]]},{"type":"text","text":"At https://github.com/github/gh-aw/tree/9e7e0d98769ec10028527d10927fce764e72c37b, run git ls-files -z '*.go' | xargs -0 cat | wc -l in a clean checkout. Repeat with '*_test.go' for test files."}]

#### Visualization

slide-type: data
analytical-intent: part-to-whole, comparison
narrative-pattern: contrast
techniques: bar-chart, big-number
composition: single
animation: none
devices: highlight, direct-labels
continuity: opens the gh-aw builds gh-aw band with a standalone repository snapshot; the full deck continues with #week-of-daily-runs
