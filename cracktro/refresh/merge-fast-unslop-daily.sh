#!/usr/bin/env bash
# Read-only: recompute the measured data for the cracktro "Slop happens. Embrace Unsloppers." slide.
# Host copy of the skill helper with a snapshot cutoff on the all-time series, same-window PR-size medians and the
# repository-size baseline. Usage: merge-fast-unslop-daily.sh [END_DATE]  (last full UTC day, default yesterday).
# Needs: gh (authenticated), git, jq, python3. Prints JSON on stdout.
set -euo pipefail
REPO="${REPO:-github/gh-aw}"
shift_day() { date -u -j -v"$2"d -f %F "$1" +%F 2>/dev/null || date -u -d "$1 $2 days" +%F; }
END="${1:-$(shift_day "$(date -u +%F)" -1)}"
START="$(shift_day "$END" -29)"
SNAP="$(shift_day "$END" +1)"
PREFIXES='["jsweep","dead-code","code-simplifier","tidy","file-diet","duplicate-code"]'
FIELDS=number,title,createdAt,mergedAt,additions,deletions
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
# gh's GraphQL search 502s on large slices: fetch 3 days at a time, retry.
fetch() { for _ in 1 2 3 4 5; do gh pr list -R "$REPO" --state merged --search "$1" --limit 1000 --json "$FIELDS" > "$2" 2>/dev/null && return; sleep 3; done; echo "fetch failed: $1" >&2; exit 1; }

s="$START"
while [[ ! "$s" > "$END" ]]; do
  e="$(shift_day "$s" +2)"; [[ "$e" > "$END" ]] && e="$END"
  fetch "merged:$s..$e" "$tmp/w_$s.json"
  s="$(shift_day "$e" +1)"
done
jq -s 'add | unique_by(.number)' "$tmp"/w_*.json > "$tmp/window.json"

for p in $(jq -r '.[]' <<<"$PREFIXES"); do
  fetch "\"[$p]\" in:title merged:<$SNAP" "$tmp/r_$p.json"
  jq --arg p "[$p]" --arg snap "$SNAP" '[.[] | select((.title | startswith($p)) and .mergedAt < $snap)]' "$tmp/r_$p.json" > "$tmp/p_$p.json"
done
jq -s 'add | unique_by(.number)' "$tmp"/p_*.json > "$tmp/unslop.json"

# Baseline: non-generated text lines (skips .gitattributes linguist-generated, lockfiles, binaries) at the last main
# commit before the snapshot.
SHA="$(gh api "repos/$REPO/commits?sha=main&until=${SNAP}T00:00:00Z&per_page=1" --jq '.[0].sha')"
git clone -q --filter=blob:none --no-checkout "https://github.com/$REPO.git" "$tmp/repo"
git -C "$tmp/repo" checkout -q "$SHA"
LINES="$(cd "$tmp/repo" && git ls-files -z | git check-attr -z linguist-generated --stdin | python3 -c '
import os, re, sys
f = sys.stdin.buffer.read().split(b"\0")
n = 0
for i in range(0, len(f) - 2, 3):
    p = f[i].decode()
    if f[i + 2] == b"true" or re.search(r"(^|/)(go\.sum|package-lock\.json|pnpm-lock\.yaml|yarn\.lock)$", p) or not os.path.isfile(p):
        continue
    b = open(p, "rb").read()
    if b"\0" not in b[:8000]:
        n += b.count(b"\n")
print(n)')"

jq -n --arg start "$START" --arg end "$END" --arg snap "$SNAP" --arg sha "$SHA" --argjson lines "$LINES" --argjson prefixes "$PREFIXES" \
  --slurpfile w "$tmp/window.json" --slurpfile u "$tmp/unslop.json" '
  def med: sort | if length == 0 then null elif length % 2 == 1 then .[length/2|floor] else (.[length/2-1] + .[length/2]) / 2 end;
  def unslop: .title | test("^\\[(" + ($prefixes | join("|")) + ")\\]");
  def size: .additions + .deletions;
  ($w[0]) as $w | ($u[0]) as $u |
  ([range(0; 30)] | map(($start + "T00:00:00Z" | fromdateiso8601) + . * 86400 | strftime("%Y-%m-%d"))) as $d |
  {
    snapshot: $snap,
    baseline: { commit: $sha, non_generated_lines: $lines },
    window: { start: $start, end: $end, merged: ($w | length),
      unslop_merged: ($w | map(select(unslop)) | length),
      median_lines_unslop: ($w | map(select(unslop) | size) | med),
      median_lines_other: ($w | map(select(unslop | not) | size) | med),
      DAY_UN: ($d | map(. as $x | $w | map(select(.mergedAt[0:10] == $x and unslop)) | length)),
      unslop_days: ($d | map(. as $x | $w | any(.mergedAt[0:10] == $x and unslop)) | map(select(.)) | length) },
    all_time: { merged: ($u | length), additions: ($u | map(.additions) | add), deletions: ($u | map(.deletions) | add),
      mean_lines: (($u | map(size) | add) / ($u | length) | round), median_lines: ($u | map(size) | med),
      first: ($u | map(.mergedAt) | min | .[0:10]), last: ($u | map(.mergedAt) | max | .[0:10]),
      by_prefix: ($prefixes | map(. as $p | { key: $p, value: ($u | map(select(.title | startswith("[" + $p + "]"))) | length) }) | from_entries) }
  }'
