#!/usr/bin/env node
// Read-only refresh helper for the cracktro slide #how-prs-land (see how-prs-land.md).
// Pages every merged pull request of $SRC_REPO (default github/gh-aw) through the GraphQL API with `gh`, keeps
// those created in [FROM, TO] and merged by MERGED_BY (UTC dates, inclusive), classifies each by origin and prints
// histogram bins, per-origin medians and the overall p90 as JSON on stdout. Needs `gh auth status` OK; no secrets.
//   node cracktro/refresh/how-prs-land.mjs [FROM TO MERGED_BY] > "$TMPDIR/how-prs-land.json"
// Defaults reproduce the slide's window: 2025-08-12 2026-10-28 2026-11-13. CACHE=<file> reuses fetched rows.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const [FROM = "2025-08-12", TO = "2026-10-28", MERGED_BY = "2026-11-13"] = process.argv.slice(2);
const SRC = process.env.SRC_REPO || "github/gh-aw";
const [owner, name] = SRC.split("/");
const lo = Date.parse(`${FROM}T00:00:00Z`), hi = Date.parse(`${TO}T23:59:59Z`), mby = Date.parse(`${MERGED_BY}T23:59:59Z`);

const QUERY = `query($owner:String!,$name:String!,$after:String){repository(owner:$owner,name:$name){
  pullRequests(states:MERGED,first:50,after:$after,orderBy:{field:CREATED_AT,direction:ASC}){
    pageInfo{hasNextPage endCursor}
    nodes{number createdAt mergedAt additions deletions body author{__typename login}
      closingIssuesReferences(first:3){nodes{author{__typename login}}}}}}}`;

// origin rules (gh-aw history slide): workflow PRs carry a gh-aw safe-output marker in the body; Copilot coding
// agent PRs split by who wrote the linked issue (a bot account = workflow-written); everything else is other.
const ORIGINS = ["workflow", "copilot_aw_issue", "copilot_human_issue", "copilot_no_issue", "other"];
const origin = p => {
  if (/<!--\s*gh-aw-(workflow-id|tracker-id|expires)/.test(p.body || "")) return "workflow";
  if (p.author?.login === "copilot-swe-agent" || p.author?.login === "Copilot") {
    const issues = p.closingIssuesReferences?.nodes || [];
    if (!issues.length) return "copilot_no_issue";
    return issues.some(i => i.author?.__typename === "Bot") ? "copilot_aw_issue" : "copilot_human_issue";
  }
  return "other";
};

let rows;
if (process.env.CACHE && existsSync(process.env.CACHE)) rows = JSON.parse(readFileSync(process.env.CACHE, "utf8"));
else {
  rows = [];
  let after = null;
  for (let page = 1; ; page++) {
    const args = ["api", "graphql", "-f", `query=${QUERY}`, "-F", `owner=${owner}`, "-F", `name=${name}`];
    if (after) args.push("-F", `after=${after}`);
    let out;
    for (let attempt = 0; ; attempt++) {
      try { out = JSON.parse(execFileSync("gh", args, { maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] })); break; }
      catch (e) { if (attempt >= 4) throw e; execFileSync("sleep", [String(5 * (attempt + 1))]); }
    }
    const conn = out.data.repository.pullRequests;
    let past = false;
    for (const p of conn.nodes) {
      const c = Date.parse(p.createdAt);
      if (c > hi) { past = true; break; }
      if (c < lo || Date.parse(p.mergedAt) > mby) continue;
      rows.push({ n: p.number, c: p.createdAt, m: p.mergedAt, size: p.additions + p.deletions, o: origin(p) });
    }
    if (page % 20 === 0) process.stderr.write(`page ${page}: ${rows.length} PRs\n`);
    if (past || !conn.pageInfo.hasNextPage) break;
    after = conn.pageInfo.endCursor;
  }
  if (process.env.CACHE) writeFileSync(process.env.CACHE, JSON.stringify(rows));
}

const MIN = 6e4;
const TIME_EDGES = [10, 30, 60, 360, 1440, 10080]; // minutes: <10m, 10–30m, 30m–1h, 1–6h, 6–24h, 1–7d, >7d
const SIZE_EDGES = [10, 50, 200, 1000, 5000]; // lines: <10, 10–49, 50–199, 200–999, 1k–5k, 5k+
const bin = (v, edges) => { const i = edges.findIndex(e => v < e); return i < 0 ? edges.length : i; };
const quant = (xs, q) => { const s = [...xs].sort((a, b) => a - b); if (!s.length) return null; const i = (s.length - 1) * q, f = Math.floor(i); return s[f] + (s[Math.ceil(i)] - s[f]) * (i - f); };
const ttm = r => (Date.parse(r.m) - Date.parse(r.c)) / MIN;
const fmtMin = m => (m < 60 ? `${Math.round(m)}m` : `${(m / 60).toFixed(1)}h`);
const by = o => rows.filter(r => r.o === o);
const table = (f, edges) => ORIGINS.map(o => { const a = Array(edges.length + 1).fill(0); for (const r of by(o)) a[bin(f(r), edges)]++; return a; });

const result = {
  repo: SRC, window: { created_from: FROM, created_to: TO, merged_by: MERGED_BY }, snapshot: new Date().toISOString().slice(0, 10),
  merged: rows.length, origins: ORIGINS, counts: Object.fromEntries(ORIGINS.map(o => [o, by(o).length])),
  time: {
    bins: ["<10m", "10–30m", "30m–1h", "1–6h", "6–24h", "1–7d", ">7d"], data: table(ttm, TIME_EDGES),
    median: fmtMin(quant(rows.map(ttm), 0.5)), p90: fmtMin(quant(rows.map(ttm), 0.9)),
    medians: ORIGINS.map(o => fmtMin(quant(by(o).map(ttm), 0.5))),
  },
  size: {
    bins: ["<10", "10–49", "50–199", "200–999", "1k–5k", "5k+"], data: table(r => r.size, SIZE_EDGES),
    median: quant(rows.map(r => r.size), 0.5), p90: quant(rows.map(r => r.size), 0.9),
    medians: ORIGINS.map(o => quant(by(o).map(r => r.size), 0.5)),
  },
};
process.stdout.write(JSON.stringify(result, null, 2) + "\n");
