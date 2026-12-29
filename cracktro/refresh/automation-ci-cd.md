---
name: cracktro-refresh-automation-ci-cd
description: Story dossier for "CI/CD runs every script. Judgment work still rides on your back."; illustrative, no measured data to refresh.
---

# Refresh "CI/CD runs every script. Judgment work still rides on your back."

Illustrative concept slide. It shows no data values, so there is nothing to recompute. Recheck only that the judgment
jobs on the heap (triage, docs drift, flaky tests, review prep, cleanup) still match the work the band's later slides
automate, and that the empty stations still lead into `#agents-on-actions`.

## Story

```json story
{
  "id": "automation-ci-cd",
  "workflows": ["agentic-workflows"],
  "status": "illustrative",
  "intent": {
    "source": "prompt",
    "provenance": ["User request: fix story errors and keep the GitHub skin", "Rank review fix: a humming conveyor where judgment jobs pile up at the end of the belt with a person carrying them beside empty stations", "cracktro/slides/process.md (pin 1: Rails: the CI/CD you run)"],
    "problem": "Viewers think of their CI/CD as 'the automation' and do not see how much judgment work it leaves on people.",
    "outcome": "Viewers see that the rails they already run stop at scripts, and that the leftover judgment work is carried by hand.",
    "mechanism": "A push to main triggers the same scripted build, test and deploy steps on GitHub Actions; work that needs judgment has no script, so no station processes it.",
    "beneficiaries": "Developers and engineering leaders who run Actions daily.",
    "success": ["A viewer can sketch the belt shipping green parcels while a person hauls a pink heap", "A viewer names judgment work as what CI/CD leaves undone"],
    "questions": ["What does CI/CD already automate?", "What still lands on people, and could the same rails carry it?"],
    "evolution": [
      { "when": "2026-12-21", "change": "Dot pipeline with pink chips and a dashed rail remade as a line-art conveyor with a judgment heap and a person carrying it" }
    ]
  },
  "evidence": [
    { "id": "ev-ci", "level": "context", "claim": "GitHub Actions workflows can run when code is pushed to a repository, to build and test it, and can also deploy, package or release the project.", "source": "https://docs.github.com/en/actions/get-started/continuous-integration (About continuous integration using GitHub Actions)" },
    { "id": "ev-rails", "level": "mechanism", "claim": "Agentic workflows run on the same Actions triggers, runners and permissions and end in a pull request a person reviews.", "source": "cracktro/slides/agents-on-actions.md:1" }
  ],
  "narrative": {
    "patterns": ["struggle", "unfinished"],
    "thesis": "CI/CD already runs every scripted step on each push, but work that needs judgment passes its stations untouched and is still carried by people by hand.",
    "structure": "tension",
    "techniques": ["extended-metaphor", "foreshadowing"],
    "limits": ["Illustrative picture, not data: parcel counts, heap size and belt speed are drawing choices", "Pull requests from any future station still go to human review"],
    "beats": [
      { "assertion": "CI/CD runs every scripted step on each push, with nobody typing them.", "visual": "Parcels ride the belt under Build, Test and Deploy presses, turn green and drop into a Shipped bin.", "evidence": ["ev-ci"] },
      { "assertion": "Judgment work has no station and piles up for a person to carry.", "visual": "A towering labelled heap drops in beside the belt and a figure bent double carries more on their back; nothing pink rides the scripted belt.", "evidence": ["ev-ci"] },
      { "assertion": "The same rails have empty stations whose output would be a reviewed pull request.", "visual": "Two dashed stations turn blue and the Cleanup box slides from the heap into one of them, under 'Same triggers, runners, permissions. Nothing runs there yet.' The reviewed-PR output is in notes and reading.", "evidence": ["ev-rails"] }
    ]
  },
  "concepts": [
    {
      "stars": 5, "name": "Dot pipeline and chips", "metaphor": "none",
      "mechanics": "A build-test-deploy dot line, three pink chips of manual work and a dashed second rail",
      "scores": { "intent": 2, "mapping": 1, "evidence": 2, "surprise": 1, "comprehension": 3, "originality": 1, "feasibility": 3 },
      "visual": { "techniques": ["flow-diagram"], "composition": "superposed", "animation": "progressive-reveal",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 1, "accessibility": 3, "originality": 1, "performance": 3 } }
    },
    {
      "stars": 9, "selected": true, "name": "Conveyor and the heap on your back", "metaphor": "factory conveyor with stamping stations",
      "mechanics": "Presses stamp scripted parcels green into a Shipped bin; judgment boxes pile into a heap a person hauls by hand; one box slides into an empty station on the same belt",
      "rationale": "It turns the abstract limit of CI/CD into one sketchable contrast (tidy green bin versus a pink heap on someone's back) and continues the band opener's belt, so the empty stations hand off to the next slide; the dot pipeline was generic and the 11-star avalanche hid the empty stations.",
      "scores": { "intent": 3, "mapping": 3, "evidence": 2, "surprise": 2, "comprehension": 3, "originality": 3, "feasibility": 3 },
      "visual": { "techniques": ["illustration", "custom:conveyor-pile"], "composition": "custom:belt-and-heap", "animation": "progressive-reveal",
        "scores": { "perception": 3, "accuracy": 3, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 3 } }
    },
    {
      "stars": 11, "name": "Judgment avalanche", "metaphor": "parcel avalanche burying a workstation",
      "mechanics": "Judgment parcels keep falling until they bury the developer's desk beside a spotless humming line",
      "scores": { "intent": 2, "mapping": 2, "evidence": 2, "surprise": 3, "comprehension": 2, "originality": 3, "feasibility": 2 },
      "visual": { "techniques": ["illustration"], "composition": "superposed", "animation": "morph",
        "scores": { "perception": 2, "accuracy": 2, "memorability": 3, "accessibility": 2, "originality": 3, "performance": 2 } }
    }
  ],
  "metaphor": {
    "world": "factory conveyor with stamping stations",
    "mapping": [
      { "source": "conveyor belt fed by a hopper", "target": "GitHub Actions triggered by a push to main" },
      { "source": "stamping stations", "target": "scripted build, test and deploy jobs" },
      { "source": "Shipped bin", "target": "deployed changes" },
      { "source": "pink boxes heaped by hand", "target": "triage, docs drift, flaky tests, cleanup and review prep that need judgment" },
      { "source": "empty stations on the same belt", "target": "room on the same triggers, runners and permissions" }
    ],
    "mechanics": [
      "animation: presses dip on scripted parcels, which turn green and drop into the bin",
      "transition: judgment parcels drop into a heap and a person carrying them appears",
      "composition: empty stations sit on the same belt; one heap box slides into the last of them"
    ]
  },
  "layout": "Physical metaphor on canvas: contrast of a shipping belt and a judgment heap carried by hand",
  "interaction": "None beyond Next and Back, which drop the heap and move one box into an empty station.",
  "band": { "id": "process", "role": "first slide of the Agents are Power Tools band: grounds the opener's rails in the CI/CD viewers run and shows the gap agents fill" },
  "reconsider": ["Reopen if the band's next slide stops mounting an agent on Actions, or the judgment jobs named change."],
  "spatial": {
    "candidate": false,
    "reason": "The empty stations and the heap sit side by side on one belt. Seen from the side, all of them are visible at once; a camera move would only delay the comparison."
  },
  "visualization": {
    "engines": { "considered": ["flow"], "reason": "A flow layout needs counts for scripted and judgment work. None were measured, so ribbon widths would be made up. The belt and the growing heap show the direction of work without a number." },
    "takeaway": "CI/CD runs every script; judgment work still lands on people.",
    "audience": "Universe mainstage developers and leaders who know PRs and Actions but not gh-aw internals.",
    "data": "None: illustrative scene.",
    "intent": ["comparison"],
    "patterns": ["contrast"],
    "inventory": "Neighbours: #process is a drill station on a belt; #agents-on-actions is an engine-rack diagram. This is the only heap-versus-bin contrast in the band."
  },
  "review": {
    "stage": "plan",
    "reviewer": "self",
    "scores": { "intent": 3, "mechanism": 3, "grounding": 2, "significance": 3, "metaphor": 3, "delight": 2, "visual": 3, "originality": 3, "honesty": 3, "coherence": 3 },
    "tests": {
      "removal": "PASS: without the heap and the carrier the slide loses its contrast and reverts to a generic pipeline.",
      "substitution": "PASS: the named judgment jobs and the empty stations on the same rails are specific to this talk's argument.",
      "causality": "PASS: no causal or numeric claim; any future station's output still goes to review.",
      "diversity": "PASS: only heap-versus-bin contrast in the band.",
      "encoding": "PASS: no data encoded; green marks shipped, pink marks judgment work, blue marks the open stations, each with a label or glyph."
    }
  }
}
```
