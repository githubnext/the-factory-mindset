---
name: cracktro-refresh-phone-agent-session
description: Story dossier for the "With a dead laptop, the agent wrote the code — and we still decided what shipped." anecdote slide; illustrative mock-up, no measured data to refresh.
---

# Refresh "With a dead laptop, the agent wrote the code — and we still decided what shipped."

First-person anecdote told with an illustrative phone and agent mock-up. It shows no data values, so there is nothing
to recompute. Recheck only that the story facts (summer 2025, traveling, laptop dead, task assigned to a cloud agent
from a phone, switched tasks, reviewed and commented on the pull request, decided what shipped) still match the
speaker's account in `cracktro/slides/phone-agent-session.md`, and that the on-stage "Illustrative mock-up" pill stays.

## Story

```json story
{
  "id": "phone-agent-session",
  "workflows": ["cloud-agent-session"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["cracktro/slides/phone-agent-session.md", ".cracktro-work/rank/remake-brief.md reviewer fix"],
    "problem": "Viewers assume agentic coding either needs a laptop at your side or hands the agent the final call.",
    "outcome": "Viewers remember one split image: the agent took the typing, the phone kept the ship decision.",
    "mechanism": "A task assigned from a phone runs in a cloud agent session that writes the code and opens a pull request; the person reviews and comments on that pull request and decides what ships.",
    "beneficiaries": "Developers and leads who want work to continue away from their desk without giving up review.",
    "success": ["A viewer can redraw dead laptop, agent writing code, thumb on Approve", "A viewer can say who decided what shipped"],
    "questions": ["What happened to the work when the laptop died?", "Who decided the change was done?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Remade from an anecdote heading with a three-beat strip into a before/after split whose ledger and stamp land the human ship decision on the phone" },
      { "when": "2026-12-29", "change": "Made the phone the hero: it grows on the last step while the agent panel shrinks and fades; who-did-what labels appear only when each event happens, and the pull request returns on an arrow" },
      { "when": "2026-12-29", "change": "Replaced the 'I decide what ships' stamp and the 'Decided what shipped' label with a thumb on Approve; one pull request card travels to the phone, is held there and leaves only after the press" },
      { "when": "2026-12-29", "change": "The last step shows the change being approved: the agent's two added lines move into the phone's empty box, the laptop and agent panel fade nearly out, and the phone and thumb fill the stage" }
    ]
  },
  "evidence": [
    { "id": "ev-anecdote", "level": "activity", "claim": "Speaker's account: traveling with a dead laptop, they assigned a coding task to a cloud agent from a phone, switched tasks, then reviewed and commented on the pull request.", "source": "cracktro/slides/phone-agent-session.md:5" },
    { "id": "ev-decision", "level": "mechanism", "claim": "The agent returns a pull request; the person reviews it and decides what ships.", "source": "cracktro/slides/phone-agent-session.md:6" }
  ],
  "narrative": {
    "patterns": ["transformation"],
    "thesis": "With the laptop dead, the agent wrote the code from a phone hand-off, and the person still reviewed the pull request and decided what shipped.",
    "structure": "reversal",
    "techniques": ["juxtaposition", "specificity"],
    "limits": ["One personal anecdote; the interface is an illustrative mock-up, not a product screen, and makes no completion-time claim."],
    "beats": [
      { "assertion": "The laptop is dead: the workday looks over.", "visual": "Blacked-out laptop with 0% battery beside a lit phone showing a new task; the laptop is labelled No dev machine.", "evidence": ["ev-anecdote"] },
      { "assertion": "From the phone, the task goes to a cloud agent that writes the code while I move on.", "visual": "Task arrow into the agent panel; code lines fill in; phone slides to another task; then Wrote the code appears under the panel.", "evidence": ["ev-anecdote"] },
      { "assertion": "The pull request comes back to the phone, and I decide what ships.", "visual": "Laptop and agent panel fade nearly out as the phone fills the stage; the agent's two added lines travel into the phone's empty box and are held; review comment, then a large thumb presses Approve (not Request changes) and a card leaves the phone as Shipped.", "evidence": ["ev-anecdote", "ev-decision"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Three-beat journey strip", "metaphor": "none",
      "mechanics": "Laptop, phone, agent and PR card in a row with a numbered beat strip underneath",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["flow-diagram"], "composition": "sequential", "animation": "progressive-reveal",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 2, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Split job, thumb on Approve", "metaphor": "one job split across two desks",
      "mechanics": "Before/after split: the dead laptop once held both halves; Next sends the typing to the agent panel, the second Next moves the agent's two added lines into the phone, holds them, and a thumb on Approve releases the change",
      "rationale": "Encodes the heading spatially (agent column = wrote the code, phone column = decided what shipped) and ends on one sketchable image, the thumb on Approve, rather than three equal cards.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 2, "feasibility": 3 },
      "visual": { "techniques": ["flow-diagram", "illustration", "custom:human-in-the-loop"], "composition": "juxtaposed", "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 2, "accessibility": 2, "originality": 2, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Blackout with one lit screen", "metaphor": "power cut",
      "mechanics": "The whole stage goes dark with the laptop; only the phone glows and a beam to the agent lights the code",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 1 },
      "visual": { "techniques": ["illustration"], "composition": "single", "animation": "staged-transition",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 1, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "one job split across two desks",
    "mapping": [
      { "source": "dead laptop", "target": "the machine that used to hold both writing and deciding" },
      { "source": "agent desk filling with code", "target": "cloud agent session writing the change" },
      { "source": "thumb on the phone's Approve button", "target": "the person keeping the ship decision" }
    ],
    "mechanics": [
      "composition: on the last step the phone grows into the hero while the laptop and the agent panel, labelled Wrote the code, shrink back and fade",
      "animation: the agent's two added lines are held on the phone, and a card marked Shipped leaves only after the thumb presses Approve"
    ]
  },
  "layout": "custom: before/after split with the phone as hero",
  "interaction": "None beyond Next and Back.",
  "band": { "id": "phone", "role": "opens the talk with a personal example of asynchronous agent work that keeps human review" },
  "reconsider": ["Reopen if the speaker's account changes or the story no longer ends with a human review of the pull request."],
  "spatial": {
    "candidate": false,
    "reason": "The phone and the agent's desk must be seen at once to show the split. Both carry text on screens, which must face the viewer to be read."
  },
  "visualization": {
    "engines": { "considered": ["flow"], "reason": "One anecdote with a handoff has no volume or repeated path, so a flow layout would turn a single story into apparent data. The split scene shows who did what." },
    "takeaway": "The agent wrote the code; the person still decided what shipped.",
    "audience": "Universe mainstage developers and leaders who know pull requests and Actions but not gh-aw internals.",
    "data": "None: illustrative mock-up of one anecdote.",
    "intent": ["flow"],
    "patterns": ["contrast", "journey"],
    "inventory": "Neighbour #augmentation-automation-reconstruction is a staged concept diagram; this split with a held and released change differs from it."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 2, "grounding": 2, "significance": 2, "metaphor": 2, "delight": 2, "visual": 2, "originality": 2, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the ledger and stamp the slide reverts to an anecdote with no point about who decides.",
      "substitution": "PASS: the phone, dead laptop and returned pull request are specific to this story.",
      "causality": "PASS: no causal or numeric claim; the mock-up is labelled illustrative.",
      "diversity": "PASS: the only phone-and-stamp split in the band.",
      "encoding": "PASS: position encodes who did what; no data is encoded."
    }
  }
}
```
