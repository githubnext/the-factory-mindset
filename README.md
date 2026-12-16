# the-factory-mindset
A presentation about factories in software.

[Watch the presentation](https://gh.io/the-factory-mindset/).

## Host a live room

The published deck is static. To let people join from their phones and follow the slides, run the Cracktro room server from the repository root. You'll need Node.js 22+ and the GitHub CLI.

```sh
gh skill install githubnext/cracktro skills/cracktro@v0.5.6 --agent universal --scope project --force </dev/null
```

Stage a local copy with two 15-second questions per band. Each of the five bands opens with an **unscored room poll** about how teams work today and closes with a **scored quality check**. The published deck stays unchanged. Run these commands again after editing the slides or questions:

```sh
node room/stage.mjs
node .agents/skills/cracktro/serve.mjs --dir .cracktro-work/room --serve .cracktro-work/room --port 0 --room
```

Open the printed **`presenter:`** URL on the presenting computer. Keep it private: it contains the presenter token. Click **0 joined** in the top-right corner to show the QR code and six-character join code.

Participants on the same network can scan the QR code or open the printed **`room:`** URL and enter the code. They can join with a GitHub username or use `mona` or `ducky` to join anonymously. The default LAN connection is unencrypted; for HTTPS or remote access, see the [Cracktro room guide](https://github.com/githubnext/cracktro/blob/v0.5.6/skills/cracktro/room.md).

Close the join dialog to present. On each poll or quiz, press **Right Arrow** to start accepting answers, again to reveal the results, and once more to move on. The timer locks answers automatically, but you control the reveal. People can change their poll vote until it locks. Quiz answers are final, and faster correct answers earn more points.
