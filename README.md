# Lentera Terakhir — Pasar Malam

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/queenxaz/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/queenxaz/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete original point-and-click adventure game, made for the [make.fun best point-and-click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

**TRADE, DON'T COMBINE:** every puzzle is solved by trading the right object with the right person, and every trader remembers your last deal. Rani must recover three lost festival items — the festival lantern, the dragon kite, the gamelan drum — before the night market closes, by trading (never combining) objects between the people of an Indonesian night market.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static server). Click to walk; click a person or a thing and Rani walks over, then it answers. Click an item in her bag, then click a person or the stage to offer it. `H` shows a hint, `M` mutes the sound, `1–7` picks a bag item, `Esc` closes dialogue.

- 3 scenes: market gate, food stalls & stage, kite-maker's corner
- 15 clickable hotspots, 4 traders who remember every deal, 7 carryable items
- 3 chained trade puzzles, 2 endings (festival saved / market closes)
- 90-step night: every walk-and-use costs a step

## Layout

- `game/index.html` — the page, `game/src/main.js` — loop & verbs, `game/src/state.js` — game state, `game/src/scenes.js` — scenes & hotspots, `game/src/paint.js` — all art drawn in code, `game/src/dialogue.js` — dialogue box & hints, `game/src/trading.js` — the trade rule & NPC memory, `game/src/input.js` — mouse & keyboard, `game/src/audio.js` — synthesized sounds, `game/src/shots.js` — staged screenshot states
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — 4 real renders of the game's own code

All art is drawn in code on canvas; there are no image or audio files. MIT licensed.
