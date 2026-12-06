// puzzles.js — one job: what happens when the player clicks a hotspot, an NPC,
// or uses an item on something. Three story puzzles, in story order:
//   1. key -> door   2. oil -> lamp, then light it   3. mirror -> window
// Plus the 8 scripted inventory combos (see Dialogue.combos) and the win.
const Puzzles = {
  // walk-to point for each target (where Mira stops before acting)
  walkTo: {
    window:    { x: 640, y: 470 },
    fireplace: { x: 300, y: 500 },
    lamp:      { x: 641, y: 520 },
    drawer:    { x: 828, y: 540 },
    bookshelf: { x: 1034, y: 540 },
    door:      { x: 1150, y: 540 },
    bram:      { x: 380, y: 500 },
    cat:       { x: 560, y: 540 },
  },

  // click a hotspot with nothing selected: examine it (or act, for the lamp)
  examine(id) {
    const s = GameState;
    if (id === 'drawer' && !s.mirrorTaken) {
      s.mirrorTaken = true;
      s.fishTaken = true;
      addItem('mirror');
      addItem('fish');
      Dialogue.say('Mira', Dialogue.examine.drawer());
      return;
    }
    if (id === 'lamp' && s.lampFilled && !s.lampLit) {
      s.lampLit = true;
      s.puzzlesSolved = Math.max(s.puzzlesSolved, 2);
      Dialogue.say('Mira', 'The wick catches! The lamp burns gold — its beam sweeps the black sea.');
      return;
    }
    const line = Dialogue.examine[id];
    if (line) Dialogue.say('Mira', line());
  },

  // click an NPC with nothing selected: talk (they remember)
  talk(id) {
    if (id === 'bram') Dialogue.say('Bram', Dialogue.bramLine());
    if (id === 'cat') Dialogue.say('Pip', Dialogue.pipLine());
  },

  // use the selected item on a target; returns true if a scripted combo fired
  useItem(itemId, targetId) {
    const s = GameState;
    if (!s.inventory.includes(itemId)) {
      Dialogue.say('Mira', "I don't have that any more.");
      s.selectedItem = null;
      return false;
    }
    const key = itemId + ':' + targetId;
    const combo = Dialogue.combos[key];
    if (!combo) {
      Dialogue.say('Mira', Dialogue.genericUse);
      s.selectedItem = null;
      return false;
    }
    if (!s.combosSeen[key]) {
      s.combosSeen[key] = true;
      s.combosFound += 1;
    }
    Dialogue.say('Mira', combo.text);
    if (combo.puzzle === 1) { s.doorUnlocked = true; s.puzzlesSolved = Math.max(s.puzzlesSolved, 1); }
    if (combo.puzzle === 2) { s.lampFilled = true; removeItem('oil'); }
    if (combo.puzzle === 3) {
      if (!s.lampLit) {
        Dialogue.say('Mira', 'The mirror catches nothing — the lamp is dark. Light it first, then flash the ship.');
        s.selectedItem = null;
        return false;
      }
      s.shipSignaled = true;
      s.puzzlesSolved = 3;
      setTimeout(() => Puzzles.win(), 900);
    }
    if (combo.memory === 'catFed') { s.catFed = true; removeItem('fish'); }
    s.selectedItem = null;
    return true;
  },

  // the ending overlay
  win() {
    GameState.won = true;
    Dialogue.say('Bram', 'The light is back, Mira. The ship turns home — Gull Rock is safe tonight.');
  },

  // route one click at scene coords to the right action
  clickAt(x, y) {
    const s = GameState;
    // dialogue box: click completes the typewriter line
    if (y >= 556 && y <= 644) { Dialogue.completeLine(); return; }
    // inventory slots: select / deselect an item
    if (y >= STRIP.y && y <= STRIP.y + 56 && x >= STRIP.x + 150) {
      const i = Math.floor((x - (STRIP.x + 150)) / (STRIP.slot + STRIP.gap));
      const id = s.inventory[i];
      if (id) { s.selectedItem = s.selectedItem === id ? null : id; }
      return;
    }
    // win overlay: Play again button
    if (s.won) {
      if (x >= 540 && x <= 740 && y >= 425 && y <= 475) { resetState(); applyDemo(); }
      return;
    }
    // NPCs first (they stand in front of the scene)
    const npc = Puzzles.npcAt(x, y);
    if (npc) {
      const dest = Puzzles.walkTo[npc];
      s.walkTarget = { x: dest.x, y: dest.y, then: () => {
        if (s.selectedItem) Puzzles.useItem(s.selectedItem, npc);
        else Puzzles.talk(npc);
      }};
      return;
    }
    // hotspots
    const hot = HOTSPOTS.find(h => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h);
    if (hot) {
      const dest = Puzzles.walkTo[hot.id];
      s.walkTarget = { x: dest.x, y: dest.y, then: () => {
        if (s.selectedItem) Puzzles.useItem(s.selectedItem, hot.id);
        else Puzzles.examine(hot.id);
      }};
      return;
    }
    // empty floor: just walk there
    if (y > 46 && y < 556) s.walkTarget = { x, y: Math.min(y, 540) };
  },

  npcAt(x, y) {
    const b = Characters.bram;
    if (Math.hypot(x - b.x, y - (b.y - 60)) < 75) return 'bram';
    const p = Characters.pip;
    if (Math.hypot(x - p.x, y - (p.y - 12)) < 55) return 'cat';
    return null;
  },
};

// demo staging: deterministic states for real-render screenshots (?demo=...)
function applyDemo() {
  const demo = GameState.demo;
  if (!demo) return;
  if (demo === 'cover') {
    // fresh start: intro line showing, Mira mid-room, both starter items
    GameState.playerX = 500; GameState.playerY = 505;
    Dialogue.say('Bram', "The lamp's gone dark, Mira — the ships can't see us tonight.");
    Dialogue.completeLine();
  } else if (demo === 'puzzle') {
    GameState.doorUnlocked = true;
    GameState.lampFilled = true;
    GameState.lampLit = true;
    GameState.puzzlesSolved = 2;
    GameState.mirrorTaken = true; GameState.fishTaken = true;
    GameState.inventory = ['key', 'mirror', 'fish'];
    GameState.playerX = 560; GameState.playerY = 520;
    Dialogue.say('Mira', 'The wick catches! The lamp burns gold — its beam sweeps the black sea.');
    Dialogue.completeLine();
  } else if (demo === 'talk') {
    GameState.doorUnlocked = true;
    GameState.lampFilled = true;
    GameState.lampLit = true;
    GameState.puzzlesSolved = 2;
    GameState.logbookRead = true;
    GameState.bramTalks = 2;
    GameState.catFed = true;
    GameState.mirrorTaken = true; GameState.fishTaken = true;
    GameState.inventory = ['key', 'mirror'];
    GameState.playerX = 380; GameState.playerY = 500;
    Dialogue.say('Bram', "You read the log, then. 'Keep the light.' Your grandmother wrote that the night she saved the Maribel.");
    Dialogue.completeLine();
  } else if (demo === 'end') {
    GameState.doorUnlocked = true;
    GameState.lampFilled = true;
    GameState.lampLit = true;
    GameState.shipSignaled = true;
    GameState.puzzlesSolved = 3;
    GameState.combosFound = 8;
    GameState.catFed = true;
    GameState.mirrorTaken = true; GameState.fishTaken = true;
    GameState.inventory = ['key', 'mirror'];
    GameState.won = true;
    GameState.playerX = 640; GameState.playerY = 470;
    Dialogue.say('Bram', 'The light is back, Mira. The ship turns home — Gull Rock is safe tonight.');
    Dialogue.completeLine();
  }
}
