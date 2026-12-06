# The Last Lamp — 3 story puzzles, 2 remembering NPCs, 6 hotspots, 8 inventory combos

[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Chapo1245/best-point-and-click-game-20261206-2000-chapo124574/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rate](https://make.fun/badge/best-point-and-click-game-20261206-2000/Chapo1245/best-point-and-click-game-20261206-2000-chapo124574/rate.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Valid](https://make.fun/badge/best-point-and-click-game-20261206-2000/Chapo1245/best-point-and-click-game-20261206-2000-chapo124574/valid.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete, original point-and-click game for the [make.fun bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000). It runs offline in a desktop browser from its own files — no network, no build step.

## The story

Night falls on Gull Rock. The lighthouse lamp has gone dark, and a ship waits
in the black sea for a light that is not burning. You are **Mira**, the young
keeper. Old **Bram** and **Pip** the cat remember everything you do.

## What is in the game

- **3 story puzzles, in story order** — unlock the lamp-room door with the
  brass key, fill the lamp with oil and light it, then flash the signal
  mirror at the ship. Each step only makes sense because of the one before.
- **2 remembering NPCs** — Bram's lines change after every deed (door, lamp,
  logbook, ending); Pip goes from hungry to purring once fed, and stays fed.
- **6 visible hotspots** — Window, Fireplace, Brass Lamp, Drawer, Bookshelf,
  Lamp-room Door — each with a glowing ring and a label chip.
- **8 inventory combos** — key→door, oil→lamp, mirror→window, fish→cat,
  key→drawer, oil→fireplace, mirror→Bram, fish→Bram, each with its own line.
- A painted scene (canvas only, no image files): dusk sea, sweeping lighthouse
  beam, fireplace, bookshelf with the keeper's log.
- Walk-and-use in one click, a cursor that says what answers back
  (hand / talk / use star), typewriter dialogue you can click to finish,
  and a win screen with your time and combos found.

## Play it

Serve `game/` with any static server and open `index.html`:

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080
```

## Files

| File | Job |
|---|---|
| `game/index.html` | Page shell, loads the scripts in order |
| `game/src/state.js` | The whole game state (flags, inventory, NPC memory) |
| `game/src/scene.js` | Paints the cottage scene + hotspot definitions |
| `game/src/characters.js` | Mira, Bram, Pip — drawing + walk animation |
| `game/src/dialogue.js` | Every line + the dialogue box |
| `game/src/inventory.js` | Inventory strip + item icons |
| `game/src/puzzles.js` | Hotspot actions, item uses, the 3 puzzles, the win |
| `game/src/cursor.js` | Hover cursor + tooltips |
| `game/src/main.js` | Boot, game loop, input, title bar, win overlay |
| `main.ts` | Hands the game in: copies `game/` + `screenshots/` to `/output` and writes `dossier.json` |
| `vendor/makefun-game.ts` | The kit's dossier builder, unchanged |

## License

MIT — see `LICENSE`.
