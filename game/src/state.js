// state.js — one job: hold the whole game state (flags, inventory, NPC memory).
// Every other file reads or mutates this object, never its own copy.
const GameState = {
  // story flags, in the order the puzzles expect them
  doorUnlocked: false,
  lampFilled: false,
  lampLit: false,
  shipSignaled: false,
  won: false,
  // drawer loot
  mirrorTaken: false,
  fishTaken: false,
  // NPC memory
  catFed: false,
  bramTalks: 0,        // how many times the player talked to Bram
  logbookRead: false,  // Bram remembers whether the logbook was read
  // inventory: array of item ids, in strip order
  inventory: ['key', 'oil'],
  selectedItem: null,  // item id the player is holding to use, or null
  // player position + walk target (scene coords, canvas 1280x720)
  playerX: 500,
  playerY: 505,
  walkTarget: null,    // {x, y, then: function} or null
  facing: 1,           // 1 right, -1 left
  walking: false,
  // dialogue box
  dialogue: { speaker: 'Bram', text: "The lamp's gone dark, Mira — the ships can't see us tonight." },
  dialogueShown: true,
  // progress + stats
  puzzlesSolved: 0,   // 0..3
  combosFound: 0,      // distinct scripted item uses, out of 8
  combosSeen: {},      // "item:target" -> true
  startTime: 0,
  // demo staging (?demo=cover|puzzle|talk|end) for real-render screenshots
  demo: null,
};

function resetState() {
  GameState.doorUnlocked = false;
  GameState.lampFilled = false;
  GameState.lampLit = false;
  GameState.shipSignaled = false;
  GameState.won = false;
  GameState.mirrorTaken = false;
  GameState.fishTaken = false;
  GameState.catFed = false;
  GameState.bramTalks = 0;
  GameState.logbookRead = false;
  GameState.inventory = ['key', 'oil'];
  GameState.selectedItem = null;
  GameState.playerX = 500;
  GameState.playerY = 505;
  GameState.walkTarget = null;
  GameState.walking = false;
  GameState.dialogue = { speaker: 'Bram', text: "The lamp's gone dark, Mira — the ships can't see us tonight." };
  GameState.dialogueShown = true;
  GameState.puzzlesSolved = 0;
  GameState.combosFound = 0;
  GameState.combosSeen = {};
  GameState.startTime = performance.now();
  GameState.won = false;
}
