// dialogue.js — every spoken line in the game, and the typewriter that
// reveals them. Bram's lines change as the player acts: he remembers.

export const BRAM_LINES = [
  'The lamp’s gone dark, Mira — the ships can’t see us tonight.',
  'Pip hasn’t eaten since the lamp went out. You have a kind heart, Mira.',
  'Your grandmother fed this same cat, you know. Pip remembers her.',
  'You read the log, then. ‘Keep the light.’ Your grandmother wrote that the night she saved the Maribel.',
  'The lamp-room at last. Your grandmother climbed those stairs every night.',
  'The light is back, Mira. The ship turns home — Gull Rock is safe tonight.',
];

export const MIRA_LINES = {
  intro: 'The lamp-room door is locked, the lamp is dry, and a ship waits out there.',
  lampDry: 'The lamp is dry as bone. It needs oil before it will burn.',
  lampLit: 'The wick catches! The lamp burns gold — its beam sweeps the black sea.',
  doorLocked: 'Locked. The brass key should open it.',
  doorOpen: 'The door swings open. Cold air, and stairs climbing into the dark.',
  drawerFish: 'Inside the drawer: a dried fish, wrapped in cloth. Pip would love this.',
  drawerEmpty: 'The drawer is empty now. Just dust and one bent nail.',
  shelfMirror: 'Behind the logbook: a signal mirror, polished bright.',
  shelfAgain: 'The logbook stays open where you left it. ‘Keep the light.’',
  windowDark: 'The sea is black tonight. Somewhere out there, a ship waits for our light.',
  windowLit: 'There she is — the Maribel, holding off the rocks, waiting for the signal.',
  fireplace: 'The fire pops and sighs. It has kept this room warm for fifty years.',
  pipHungry: 'Pip purrs, hopeful. That fish won’t last long.',
  pipFed: 'Pip is fed and purring. Bram is proud.',
  self: 'Me? I’m Mira, keeper of Gull Rock light. Tonight, the light is mine to save.',
};

export const COMBO_LINES = {
  'fish:cat': { speaker: 'Mira', text: 'Here, Pip. Eat up — you’ve earned it, little keeper.' },
  'fish:bram': { speaker: 'Bram', text: 'Ah, dried fish. Your grandmother always saved the best piece for Pip.' },
  'key:drawer': { speaker: 'Mira', text: 'The drawer never needed a key. It was never locked — only stuck.' },
  'oil:fireplace': { speaker: 'Mira', text: 'I warm the oil by the fire first. Cold oil burns slow and smoky.' },
  'mirror:bram': { speaker: 'Bram', text: 'That mirror flashed the Maribel home once before — in your grandmother’s hands.' },
  'key:door': { speaker: 'Mira', text: 'The key turns. The lamp-room door swings open.' },
  'oil:lamp': { speaker: 'Mira', text: 'Oil glugs into the lamp. Full to the brim, ready to burn.' },
  'mirror:window': { speaker: 'Mira', text: 'I catch the beam in the mirror and flash it at the ship. Three flashes — we are here!' },
};

export const GENERIC_LINES = {
  wrongItem: 'That doesn’t work here. Some things only fit where the story puts them.',
  alreadyDone: 'That’s done already. The story has moved on from it.',
};

// Bram's current memory stage: the highest milestone the player has reached.
export function bramStageFor(state) {
  if (state.won) return 5;
  if (state.doorOpen) return 4;
  if (state.mirrorFound) return 3;
  if (state.combosDone.includes('fish:bram')) return 2;
  if (state.pipFed) return 1;
  return 0;
}

export function bramLine(state) {
  return BRAM_LINES[bramStageFor(state)];
}

// A tiny typewriter: text reveals a few characters per frame, and a click
// finishes it at once. The dialogue box never waits on anything else.
export function createTyper() {
  return { full: '', shown: '', speaker: '', active: false };
}

export function startTyping(typer, speaker, text) {
  typer.speaker = speaker;
  typer.full = text;
  typer.shown = '';
  typer.active = true;
}

export function advanceTyper(typer) {
  if (!typer.active) return;
  if (typer.full.length === 0) {
    typer.active = false;
    return;
  }
  if (typer.shown.length < typer.full.length) {
    typer.shown = typer.full.slice(0, typer.shown.length + 2);
    if (typer.shown.length >= typer.full.length) {
      typer.shown = typer.full;
      typer.active = false;
    }
  }
}

export function finishTyping(typer) {
  if (!typer.active) return false;
  typer.shown = typer.full;
  typer.active = false;
  return true;
}
