// puzzles.js — what happens when Mira uses something on something.
// Three story puzzles in order (key to door, oil to lamp, mirror to window)
// plus five smaller scripted moments. Nothing combines at random: every
// combination the game accepts is one the story put there.

import { COMBO_LINES, GENERIC_LINES, MIRA_LINES, bramLine, bramStageFor } from './dialogue.js';
import { addItem, comboDone, findCombo, hasItem, markCombo } from './inventory.js';
import { hasWon } from './state.js';

function say(state, speaker, text) {
  state.dialogue = { speaker, text };
  state.typing = true;
}

function refreshBram(state) {
  state.bramStage = bramStageFor(state);
}

// Use the selected inventory item on a hotspot or a person.
export function tryUse(state, itemId, targetId) {
  const combo = findCombo(itemId, targetId);
  if (!combo) {
    say(state, 'Mira', GENERIC_LINES.wrongItem);
    return { used: false, line: GENERIC_LINES.wrongItem };
  }
  if (comboDone(state, combo.id)) {
    say(state, 'Mira', GENERIC_LINES.alreadyDone);
    return { used: false, line: GENERIC_LINES.alreadyDone };
  }
  markCombo(state, combo.id);
  const spoken = COMBO_LINES[combo.id];
  if (combo.puzzle === 'door') {
    state.doorOpen = true;
    state.puzzles.door = true;
  } else if (combo.puzzle === 'lamp') {
    state.lampOiled = true;
  } else if (combo.puzzle === 'signal') {
    state.puzzles.signal = true;
  } else if (combo.id === 'fish:cat') {
    state.pipFed = true;
  }
  refreshBram(state);
  if (hasWon(state)) {
    state.won = true;
    state.elapsedMs = Date.now() - state.startedAt;
  }
  say(state, spoken.speaker, spoken.text);
  return { used: true, combo: combo.id, line: spoken.text };
}

// Click a hotspot with empty hands: look, open, or light.
export function lookAt(state, targetId) {
  if (targetId === 'drawer') {
    if (!state.drawerOpen) {
      state.drawerOpen = true;
      if (!state.fishTaken) {
        state.fishTaken = true;
        addItem(state, 'fish');
        say(state, 'Mira', MIRA_LINES.drawerFish);
        return { action: 'open-drawer' };
      }
    }
    say(state, 'Mira', MIRA_LINES.drawerEmpty);
    return { action: 'drawer-empty' };
  }
  if (targetId === 'bookshelf') {
    if (!state.mirrorFound) {
      state.mirrorFound = true;
      addItem(state, 'mirror');
      refreshBram(state);
      say(state, 'Mira', MIRA_LINES.shelfMirror);
      return { action: 'find-mirror' };
    }
    say(state, 'Mira', MIRA_LINES.shelfAgain);
    return { action: 'shelf-again' };
  }
  if (targetId === 'lamp') {
    if (state.lampLit) {
      say(state, 'Mira', MIRA_LINES.lampLit);
      return { action: 'lamp-lit' };
    }
    if (state.lampOiled) {
      state.lampLit = true;
      state.puzzles.lamp = true;
      refreshBram(state);
      if (hasWon(state)) {
        state.won = true;
        state.elapsedMs = Date.now() - state.startedAt;
      }
      say(state, 'Mira', MIRA_LINES.lampLit);
      return { action: 'light-lamp' };
    }
    say(state, 'Mira', MIRA_LINES.lampDry);
    return { action: 'lamp-dry' };
  }
  if (targetId === 'door') {
    if (state.doorOpen) {
      say(state, 'Mira', MIRA_LINES.doorOpen);
      return { action: 'door-open' };
    }
    say(state, 'Mira', MIRA_LINES.doorLocked);
    return { action: 'door-locked' };
  }
  if (targetId === 'window') {
    say(state, 'Mira', state.lampLit ? MIRA_LINES.windowLit : MIRA_LINES.windowDark);
    return { action: 'look-window' };
  }
  if (targetId === 'fireplace') {
    say(state, 'Mira', MIRA_LINES.fireplace);
    return { action: 'look-fire' };
  }
  return { action: 'none' };
}

// Click a person: talk, or hear what Mira thinks of herself.
export function talkTo(state, personId) {
  if (personId === 'bram') {
    refreshBram(state);
    const line = bramLine(state);
    say(state, 'Bram', line);
    return { action: 'talk-bram', line };
  }
  if (personId === 'pip') {
    say(state, 'Mira', state.pipFed ? MIRA_LINES.pipFed : MIRA_LINES.pipHungry);
    return { action: 'talk-pip' };
  }
  if (personId === 'mira') {
    say(state, 'Mira', MIRA_LINES.self);
    return { action: 'talk-mira' };
  }
  return { action: 'none' };
}

export function resetGame(state) {
  const fresh = {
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
    dialogue: { speaker: 'Bram', text: 'The lamp’s gone dark, Mira — the ships can’t see us tonight.' },
    won: false,
    startedAt: Date.now(),
    elapsedMs: 0,
    typing: true,
  };
  Object.assign(state, fresh);
  state.typing = true;
}
