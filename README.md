# The Last Lamp — 3 story puzzles, 2 remembering NPCs, 6 hotspots, 8 inventory combos

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Chapo1245/best-point-and-click-game-20261206-2000-chapo124574/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Chapo1245/best-point-and-click-game-20261206-2000-chapo124574/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete, original point-and-click game for the [make.fun bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000). It runs offline in a desktop browser from its own files — no network, no build step.

## The story

Night falls on Gull Rock. The lighthouse lamp has gone dark, and a ship waits in the black sea for a light that is not burning. You are **Mira**, the young keeper. Old **Bram** and **Pip** the cat remember everything you do.

## What is in the game

- **3 story puzzles, in story order** — unlock the lamp-room door with the brass key, fill the lamp with oil and light it, then flash the signal mirror at the ship. Each step only makes sense because of the one before.
- **2 remembering NPCs** — Bram's lines change after every deed (door, lamp, logbook, fish, light), and Pip stays fed once you feed him.
- **6 hotspots** — Fireplace, Window, Brass Lamp, Drawer, Bookshelf, Lamp-room Door, each labelled and clickable.
- **8 inventory combos** — every item has more than one honest use, from feeding the cat to warming the oil by the fire.

## How to play

Open `game/index.html` in a desktop browser, or serve the `game/` folder with any static server. Click a hotspot to look closer, click a person to talk, click an inventory item and then click where to use it. Press Escape to put an item away, or keys 1–6 to pick one up. There is no waiting and no loading: one click walks and acts at once.

## Files

- `game/index.html` — the page; `game/src/` — one file per job (state, dialogue, inventory, puzzles, characters, scene, cursor, main).
- `main.ts` — the hand-in program: it copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier`.
- `screenshots/` — four real renders of the game's own code: the cover, the lamp lit, Bram remembering, and the light back.

<sub>Entered on [make.fun](https://make.fun/?ref=wtacm6ft&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
