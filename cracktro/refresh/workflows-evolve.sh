#!/usr/bin/env bash
# Read-only data pull for the cracktro #workflows-evolve slide (s-wfe Go Fan timeline), adapted from the cracktro skill's
# refresh/workflows-evolve-runs-select.sh. Uses the GitHub API through gh (public github/gh-aw, no checkout); prints one
# JSON object: every commit touching .github/workflows/go-fan.md up to the snapshot, oldest first, with UTC commit days.
# Usage: cracktro/refresh/workflows-evolve.sh [snapshot-date]   (default 2026-12-02; YYYY-MM-DD, inclusive, UTC)
set -euo pipefail
SNAP="${1:-2026-12-02}"
REPO=github/gh-aw
FILE=.github/workflows/go-fan.md

gh api --paginate "repos/$REPO/commits?path=$FILE&until=${SNAP}T23:59:59Z&per_page=100" \
  --jq '.[] | {sha: .sha[0:7], utc: .commit.committer.date, subject: (.commit.message | split("\n")[0])}' |
  jq -s --arg snap "$SNAP" --arg file "$FILE" '
    sort_by(.utc) as $c
    | {
      snapshot: $snap,
      file: $file,
      commits: ($c | length),
      first: $c[0].utc,
      last: $c[-1].utc,
      dates: ($c | map(.utc[0:10])),
      log: ($c | map({sha, day: .utc[0:10], subject}))
    }'
