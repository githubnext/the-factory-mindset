# the-factory-mindset
A presentation about factories in software.

[Watch the presentation](https://gh.io/the-factory-mindset/).

## Presentation screenshots

<table>
  <tr>
    <td><img src="docs/screenshots/title.png" alt="The Factory Mindset presentation title"></td>
    <td><img src="docs/screenshots/phone-agent-session.png" alt="Phone-first agent session slide"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/factory-mindset.png" alt="The factory mindset slide"></td>
    <td><img src="docs/screenshots/evidence.png" alt="Evidence for the factory mindset slide"></td>
  </tr>
</table>

Each of the five activity bands opens with a poll and closes with a quality check. You can read the poll choices and reveal the quality-check answers without joining a room. Live voting and scoring require a room, where the A, B, and C labels use the same colors on the slides and on participants' phones.

## Host a live room

To let people join from their phones and follow the slides, run the Cracktro room server from the repository root. You'll need Node.js 24+ and the GitHub CLI.

```sh
gh skill install githubnext/cracktro skills/cracktro@v0.10.0 --agent universal --scope project --force </dev/null
```

Stage a local copy of the deck. Run the staging command again after editing the slides or questions:

```sh
node room/stage.mjs
node .agents/skills/cracktro/serve.mjs --dir .cracktro-work/room --serve .cracktro-work/room --port 0 --room
```

For a standalone preview, omit `--room`.

Open the printed **`presenter:`** URL on the presenting computer. Keep it private: it contains the presenter token. Click **0 joined** in the top-right corner to show the QR code and six-character join code.

Participants on the same network can scan the QR code or open the printed **`room:`** URL and enter the code. They can join with a GitHub username or use `mona` or `ducky` to join anonymously. The default LAN connection is unencrypted; for HTTPS or remote access, see the [Cracktro room guide](https://github.com/githubnext/cracktro/blob/v0.10.0/skills/cracktro/room.md).

Close the join dialog to present. On each poll or quiz, press **Right Arrow** to start accepting answers, again to reveal the results, and once more to move on. The timer locks answers automatically, but you control the reveal. People can change their poll vote until it locks. Quiz answers are final, and faster correct answers earn more points.
