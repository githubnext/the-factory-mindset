import { copyFileSync, cpSync, readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { polls, questions } from "./questions.mjs";

const { values: { "staged-deck": stagedDeck } } = parseArgs({
  options: { "staged-deck": { type: "string" } },
});
const out = stagedDeck ?? ".cracktro-work/room";
if (stagedDeck === undefined) cpSync("cracktro", out, { recursive: true });
let html = readFileSync(`${out}/index.html`, "utf8");
const firstTopics = {
  process: "automation-ci-cd",
  review: "ready-for-review",
  steady: "steady-throughput",
  scale: "factory-of-factories",
  evidence: "week-of-daily-runs",
};
const identities = [
  { name: "A", color: "#79c0ff", shape: "circle" },
  { name: "B", color: "#d2a8ff", shape: "circle" },
  { name: "C", color: "#ffa657", shape: "circle" },
];

function insertBefore(file, tags) {
  const script = `<script type="module" src="./${file}"></script>`;
  if (!html.includes(script)) throw new Error(`Missing Cracktro script: ${file}`);
  if (!html.includes(tags)) html = html.replace(script, `${tags}\n    ${script}`);
}

for (const file of ["room.js", "quiz.js"]) {
  copyFileSync(`.agents/skills/cracktro/engine/${file}`, `${out}/${file}`);
}
copyFileSync("room/quiz.css", `${out}/quiz.css`);
insertBefore("deck/title.js", `<link rel="stylesheet" href="./quiz.css">
    <script type="module" src="./room.js"></script>
    <script type="module" src="./quiz.js"></script>`);

// Cracktro adds the band header before the first registration in each group.
const checks = Object.entries(firstTopics).map(([group, first], index) => {
  if (!polls[group] || !questions[group]) throw new Error(`Missing poll or quiz for ${group}`);
  const number = String(index + 1).padStart(2, "0");
  const shared = {
    group, identities,
    seconds: 15, slow: false, music: false,
  };
  const poll = { ...shared, ...polls[group], id: `room-poll-${group}`, kicker: `Room poll / ${number}` };
  writeFileSync(`${out}/${poll.id}.js`, `window.CracktroQuiz.vote(${JSON.stringify(poll)});\n`);
  insertBefore(`deck/${first}.js`, `<script type="module" src="./${poll.id}.js"></script>`);

  const quiz = { ...shared, ...questions[group], id: `quality-check-${group}`, kicker: `Quality check / ${number}` };
  return `window.CracktroQuiz.slide(${JSON.stringify(quiz)});`;
});
writeFileSync(`${out}/checks.js`, checks.join("\n") + "\n");
insertBefore("deck.js", '<script type="module" src="./checks.js"></script>');
writeFileSync(`${out}/index.html`, html);
