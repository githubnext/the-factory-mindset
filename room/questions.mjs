export const questions = {
  process: {
    question: "We got a shiny new agent. What's the engineering part?",
    answers: [
      "Give it a team hoodie",
      "Define when it runs and what it can touch",
      "Invite it to every recurring meeting",
    ],
    correct: 1,
  },
  review: {
    question: "The checks did the deep work. What's on the 30-second skim menu?",
    answers: [
      "Intent, summary, evidence",
      "Title, avatar, vibes",
      "Three increasingly fast scrolls",
    ],
    correct: 0,
  },
  steady: {
    question: "Which agent schedule would you trust with your first day back from vacation?",
    answers: [
      "Save every PR for my return",
      "Launch the whole fleet at standup",
      "Small batches at a predictable pace",
    ],
    correct: 2,
  },
  scale: {
    question: "Repo number 100 wants a factory. How do we spare our copy-paste fingers?",
    answers: [
      "Buy a keyboard with two V keys",
      "Reuse the factory design and share campaigns",
      "Declare 99 the official repo limit",
    ],
    correct: 1,
  },
  evidence: {
    question: "How many of gh-aw's 144 daily workflows joined the midnight UTC cron party?",
    answers: [
      "None",
      "17",
      "All 144, plus a DJ",
    ],
    correct: 0,
  },
};

export const polls = {
  process: {
    question: "Where does your team usually run coding agents?",
    answers: [
      "We don't use them yet",
      "In our editors or terminals",
      "In the cloud or CI",
    ],
  },
  review: {
    question: "What do agents do in your team's PR reviews today?",
    answers: [
      "No agent review yet",
      "They leave comments only",
      "They also make fixes",
    ],
  },
  steady: {
    question: "How does your team pace agent work today?",
    answers: [
      "No agent runs yet",
      "We start jobs as they come in",
      "We set a schedule or limit how many run",
    ],
  },
  scale: {
    question: "How many of your team's repos use agent workflows today?",
    answers: [
      "None yet",
      "One",
      "Two or more",
    ],
  },
  evidence: {
    question: "What's your team's main signal that agents are helping?",
    answers: [
      "We're not measuring yet",
      "What teammates tell us",
      "Metrics like time saved or PRs merged",
    ],
  },
};
