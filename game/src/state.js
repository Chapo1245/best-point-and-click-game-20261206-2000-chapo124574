// state.js — the game's single source of truth: layout, items, and state.
// Every other module reads from here; nothing here draws or handles input.

export const VIEW_W = 1280;
export const VIEW_H = 720;

// Layout of the single painted scene (all coordinates in canvas pixels).
export const LAYOUT = {
  topBar: { x: 0, y: 0, w: 1280, h: 46 },
  dialogueBox: { x: 24, y: 562, w: 1232, h: 78 },
  inventoryBar: { x: 24, y: 648, w: 1232, h: 64 },
  slots: { x0: 150, y: 654, size: 52, gap: 10, count: 6 },
  hotspots: {
    fireplace: { x: 60, y: 190, w: 165, h: 290, label: 'Fireplace', tagX: 142, tagY: 168 },
    window: { x: 420, y: 95, w: 460, h: 235, label: 'Window — the sea', tagX: 650, tagY: 76 },
    lamp: { x: 585, y: 340, w: 130, h: 150, label: 'Brass Lamp', tagX: 650, tagY: 322 },
    drawer: { x: 770, y: 350, w: 110, h: 150, label: 'Drawer', tagX: 825, tagY: 330 },
    bookshelf: { x: 930, y: 185, w: 150, h: 315, label: 'Bookshelf', tagX: 1005, tagY: 166 },
    door: { x: 1130, y: 190, w: 120, h: 310, label: 'Lamp-room Door', tagX: 1190, tagY: 186 },
  },
  people: {
    bram: { x: 268, y: 292, w: 72, h: 178, label: 'Bram' },
    mira: { x: 448, y: 372, w: 72, h: 112, label: 'Mira' },
    pip: { x: 412, y: 482, w: 112, h: 42, label: 'Pip' },
  },
  playAgain: { x: 520, y: 428, w: 240, h: 56 },
};

// Items the player can carry. Icons are drawn by scene.js; names show in the strip.
export const ITEMS = {
  key: { name: 'Brass Key', blurb: 'Heavy, warm from the fire. It fits the lamp-room door.' },
  oil: { name: 'Oil Can', blurb: 'Lamp oil, half full. Enough for one long night.' },
  mirror: { name: 'Signal Mirror', blurb: 'Polished bright. It can throw the lamp’s light to the sea.' },
  fish: { name: 'Dried Fish', blurb: 'Wrapped in cloth. Pip’s favourite, and Bram’s too.' },
};

// The eight scripted inventory combinations. Each fires once; a repeat only
// repeats its line and never counts twice.
export const COMBOS = [
  { id: 'key:door', item: 'key', target: 'door', puzzle: 'door' },
  { id: 'oil:lamp', item: 'oil', target: 'lamp', puzzle: 'lamp' },
  { id: 'mirror:window', item: 'mirror', target: 'window', puzzle: 'signal' },
  { id: 'fish:cat', item: 'fish', target: 'pip', puzzle: null },
  { id: 'fish:bram', item: 'fish', target: 'bram', puzzle: null },
  { id: 'key:drawer', item: 'key', target: 'drawer', puzzle: null },
  { id: 'oil:fireplace', item: 'oil', target: 'fireplace', puzzle: null },
  { id: 'mirror:bram', item: 'mirror', target: 'bram', puzzle: null },
];

export function createInitialState() {
  return {
    puzzles: { door: false, lamp: false, signal: false },
    lampOiled: false,
    lampLit: false,
    doorOpen: false,
    drawerOpen: false,
    mirrorFound: false,
    fishTaken: false,
    pipFed: false,
    bramStage: 0,
    inventory: ['key', 'oil'],
    selected: null,
    combosDone: [],
    dialogue: { speaker: 'Bram', text: '' },
    won: false,
    startedAt: Date.now(),
    elapsedMs: 0,
    typing: false,
  };
}

// Demo states stage the game through its own code path so screenshots are
// real renders of the game. ?demo=cover | puzzle | talk | end
export function applyDemo(state, name) {
  if (name === 'puzzle') {
    state.lampOiled = true;
    state.lampLit = true;
    state.puzzles.lamp = true;
    state.doorOpen = true;
    state.puzzles.door = true;
    state.drawerOpen = true;
    state.fishTaken = true;
    state.mirrorFound = true;
    state.inventory = ['key', 'mirror', 'fish'];
    state.dialogue = { speaker: 'Mira', text: 'The wick catches! The lamp burns gold — its beam sweeps the black sea.' };
  } else if (name === 'talk') {
    applyDemo(state, 'puzzle');
    state.pipFed = true;
    state.bramStage = 3;
    state.inventory = ['key', 'mirror'];
    state.dialogue = { speaker: 'Bram', text: 'You read the log, then. ‘Keep the light.’ Your grandmother wrote that the night she saved the Maribel.' };
  } else if (name === 'end') {
    applyDemo(state, 'talk');
    state.puzzles.signal = true;
    state.combosDone = COMBOS.map((c) => c.id);
    state.won = true;
    state.bramStage = 5;
    state.elapsedMs = 4000;
    state.dialogue = { speaker: 'Bram', text: 'The light is back, Mira. The ship turns home — Gull Rock is safe tonight.' };
  } else {
    state.dialogue = { speaker: 'Bram', text: 'The lamp’s gone dark, Mira — the ships can’t see us tonight.' };
  }
  return state;
}

export function puzzlesSolved(state) {
  return (state.puzzles.door ? 1 : 0) + (state.puzzles.lamp ? 1 : 0) + (state.puzzles.signal ? 1 : 0);
}

export function hasWon(state) {
  return state.puzzles.door && state.puzzles.lamp && state.puzzles.signal;
}
