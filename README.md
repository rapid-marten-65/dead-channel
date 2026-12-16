# dead-channel

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rapid-marten-65/dead-channel/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rapid-marten-65/dead-channel/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Someone changed the broadcast. Find every lie.** DEAD CHANNEL is a spot-the-difference game set on live TV: the left picture is ON AIR, the right is the TAPE — and 12 things per channel don't match. Recolours, vanishings, changed numbers, flipped signs and lying headlines hide in six poster-bright broadcasts.

## Play

Six channels of rising difficulty — CH 03 Test Card, CH 07 Weather Wall, CH 11 Game Show, CH 19 Moon Landing, CH 23 Cooking Live, CH 31 News at Nine — 72 differences in all, each one verified visible.

- **Click** a difference on either picture to mark it on both, with a green ring and a caption naming the lie
- **Hold SPACE** (or the BLINK button) to flip-flop the two panels like a blink comparator — changed things jump, but the blink meter drains and only finds recharge it
- **H** — hint ring (−15s, 3 per channel) · **M** — twin magnifier lenses mirrored across both panels
- **P** pause · **R** restart · **L** channel guide · **N** mute · **1–6** jump to a channel
- Combos climb the score, wrong taps cost 5 seconds, the clock turns red under 30s, and stars + best scores persist per channel

Everything is procedural: every broadcast, marker and chime is drawn and synthesised in code (canvas + WebAudio). No images, no fonts, no network requests — the game runs offline from static files.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or serve `game/` with any static HTTP server and open `game/index.html` in desktop Chrome.

## Structure

- `game/src/channels.js` — the six broadcasts and the difficulty curve
- `game/src/paint-*.js` — one procedural painter per channel, differences beside the art
- `game/src/panel-renderer.js` — offscreen panels, found markers, hint pulse
- `game/src/blink-flip.js` — the panel flip-flop mechanic and its meter
- `game/src/magnifier.js` — twin mirrored zoom lenses
- `game/src/hud.js` — poster header, giant TO-FIND counter, menus and overlays
- `game/src/audio-synth.js` / `save-progress.js` — WebAudio chimes, stars in localStorage
- `main.ts` — hands the entry in (copies `game/` + `screenshots/`, writes `dossier.json`)

---

<sub>Entered on [make.fun](https://make.fun/?ref=ps29jqnm&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
