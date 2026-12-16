export const questions = {
  title: {
    group: "intro",
    question: "Quick, before we open another tab: what are we building?",
    answers: [
      "A faster pair of typing hands",
      "A process that turns intent into reviewed work",
      "A dashboard for our dashboards",
    ],
    correct: 1,
  },
  "augmentation-automation-reconstruction": {
    group: "quote",
    question: "Same 12 queues, twice the speed. What would count as reconstruction?",
    answers: [
      "Let a bot move the ticket",
      "Upgrade to express queues",
      "Redesign the handoffs and checks",
    ],
    correct: 2,
  },
  "factory-mindset": {
    group: "thesis",
    question: "The factory took over tile placement. Where do we show up now?",
    answers: [
      "At the PR gate, ready to send work back",
      "Under the belt, nudging pixels",
      "At the exit, stamping yes on everything",
    ],
    correct: 0,
  },
  process: {
    group: "process",
    question: "We got a shiny new agent. What's the engineering part?",
    answers: [
      "Give it a team hoodie",
      "Define when it runs and what it can touch",
      "Invite it to every recurring meeting",
    ],
    correct: 1,
  },
  "automation-ci-cd": {
    group: "process",
    question: "Which job needs more judgment than our trusty Re-run button?",
    answers: [
      "Run the same test suite",
      "Figure out why it only fails on Tuesdays",
      "Print Tuesday's logs",
    ],
    correct: 1,
  },
  "agents-on-actions": {
    group: "process",
    question: "We swapped Copilot for Codex. Where does the workflow still run?",
    answers: [
      "On GitHub Actions",
      "On whoever's laptop is open",
      "In a brand-new CI platform, naturally",
    ],
    correct: 0,
  },
  "controlled-explosions": {
    group: "process",
    question: "In our engine analogy, what plays the part of the sensors?",
    answers: [
      "The sandbox walls",
      "That sound your laptop fan makes",
      "Reviews and checks",
    ],
    correct: 2,
  },
  "safety-and-control": {
    group: "process",
    question: "The agent says, 'I pinky promise.' Who actually opens the PR in this workflow?",
    answers: [
      "The agent, once it says please",
      "A separate job after checking the request",
      "The sandbox on its lunch break",
    ],
    correct: 1,
  },
  "starts-with-a-prompt": {
    group: "process",
    question: "That prompt worked! Before the chat joins our 83 lost tabs, what do we make?",
    answers: [
      "A reusable skill",
      "A screenshot called final2",
      "A bookmark in Other Bookmarks",
    ],
    correct: 0,
  },
  "factory-definition": {
    group: "definition",
    question: "What's on the parts list for a software factory?",
    answers: [
      "Humans in matching quarter-zips",
      "Agents in a very large group chat",
      "Processes where people and agents work together",
    ],
    correct: 2,
  },
  "review-the-process": {
    group: "review",
    question: "Our PR process works. How do we add agents without a six-month rewrite?",
    answers: [
      "Start a parallel universe for bot PRs",
      "Add agent checks to the review we already do",
      "Schedule a seven-month rewrite",
    ],
    correct: 1,
  },
  "ready-for-review": {
    group: "review",
    question: "Five reviewers left notes at once. Who cooks up the fixes in this example?",
    answers: [
      "PR Sous Chef",
      "The last person to type LGTM",
      "The first volunteer to unmute",
    ],
    correct: 0,
  },
  "feedback-loops": {
    group: "review",
    question: "The agent says 'fixed' and CI says 'nope.' What closes the loop?",
    answers: [
      "Ask again in all caps",
      "Wait for CI to reconsider",
      "Use the failure to guide a fix, then retest",
    ],
    correct: 2,
  },
  "trust-your-process": {
    group: "review",
    question: "The checks did the deep work. What's on the 30-second skim menu?",
    answers: [
      "Intent, summary, evidence",
      "Title, avatar, vibes",
      "Three increasingly fast scrolls",
    ],
    correct: 0,
  },
  "the-steady-factory": {
    group: "steady",
    question: "Which agent schedule would you trust with your first day back from vacation?",
    answers: [
      "Save every PR for my return",
      "Launch the whole fleet at standup",
      "Small batches at a predictable pace",
    ],
    correct: 2,
  },
  "steady-throughput": {
    group: "steady",
    question: "If PRs are cars, what should set the green light on our on-ramp?",
    answers: [
      "How fast agents can honk",
      "How much work reviewers can handle",
      "How close we are to demo time",
    ],
    correct: 1,
  },
  "tortoise-and-hare": {
    group: "steady",
    question: "Where did our speedy swarm lose the race?",
    answers: [
      "In a review pileup",
      "In a debate over where to put braces",
      "At the tortoise's book signing",
    ],
    correct: 0,
  },
  "freight-not-race-cars": {
    group: "steady",
    question: "The race car is on lap three. What's the train crew doing?",
    answers: [
      "Picking a faster train emoji",
      "Setting up workflows, checks and schedules",
      "Renaming the station to Platform Engineering",
    ],
    correct: 1,
  },
  "subscriptions-to-goodness": {
    group: "steady",
    question: "The README is out of date again. Which fix is a subscription?",
    answers: [
      "A daily drift check that proposes small PRs",
      "One heroic docs weekend",
      "A permanent 'coming soon' banner",
    ],
    correct: 0,
  },
  "eat-the-toil": {
    group: "steady",
    question: "Calendars closed, honest guesses: how much of the surveyed week went to coding?",
    answers: [
      "About 35%",
      "About 100% if meetings count as pair programming",
      "About 11%",
    ],
    correct: 2,
  },
  "scale-the-factory": {
    group: "scale",
    question: "Repo number 100 wants a factory. How do we spare our copy-paste fingers?",
    answers: [
      "Buy a keyboard with two V keys",
      "Reuse the factory design and share campaigns",
      "Declare 99 the official repo limit",
    ],
    correct: 1,
  },
  "factory-of-factories": {
    group: "scale",
    question: "Every repo likes things its own way. What stays the same in each factory?",
    answers: [
      "The number of reviewers",
      "The agent engine",
      "A person makes the merge call",
    ],
    correct: 2,
  },
  "enterprise-campaigns": {
    group: "scale",
    question: "The campaign goes live. What happens to the repo that never signed up?",
    answers: [
      "It sits this one out",
      "It gets a worker anyway",
      "It gets two workers for being late",
    ],
    correct: 0,
  },
  evidence: {
    group: "evidence",
    question: "Time for receipts. Where did the gh-aw team put its own workflows to work?",
    answers: [
      "A spreadsheet of projected wins",
      "The gh-aw repo itself",
      "A demo branch named please-work",
    ],
    correct: 1,
  },
  "how-prs-land": {
    group: "evidence",
    question: "We all say 'tiny PR.' How many lines changed in the median gh-aw workflow PR?",
    answers: [
      "120 lines",
      "Just one small lockfile, 8,000 lines",
      "34 lines",
    ],
    correct: 2,
  },
  "week-of-daily-runs": {
    group: "evidence",
    question: "How many of gh-aw's 144 daily workflows joined the midnight UTC cron party?",
    answers: [
      "None",
      "17",
      "All 144, plus a DJ",
    ],
    correct: 0,
  },
  "workflows-evolve": {
    group: "evidence",
    question: "Two Go Fan prompts walk into an A/B test. What helps pick the better one?",
    answers: [
      "Which one says 'please' more",
      "Scores from their actual runs",
      "A show of hands in this room",
    ],
    correct: 1,
  },
  "delivered-is-not-adopted": {
    group: "evidence",
    question: "Hold the victory tweet. Of 5,250 gh-aw deliveries, how many did a person adopt?",
    answers: [
      "164",
      "3,825",
      "5,250",
    ],
    correct: 0,
  },
  "factory-metaphor": {
    group: "metaphor",
    question: "We bought 100 power tools. What turns the garage into a factory?",
    answers: [
      "Tool number 101",
      "A sign that says 'Factory'",
      "Repeatable processes that put them to work",
    ],
    correct: 2,
  },
};
