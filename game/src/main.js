// main.js — boots the game: canvas, loop, mouse and keyboard, demo states,
// and the test hook the play-test reads (window.__game).

import { applyDemo, createInitialState } from './state.js';
import { BRAM_LINES, advanceTyper, createTyper, finishTyping, startTyping } from './dialogue.js';
import { lookAt, resetGame, talkTo, tryUse } from './puzzles.js';
import { selectItem } from './inventory.js';
import { cursorFor, hitTest } from './cursor.js';
import { drawScene } from './scene.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = createInitialState();
const typer = createTyper();
let hover = { x: 0, y: 0, label: '' };
let lastDialogue = '';

const params = new URLSearchParams(window.location.search);
const demo = params.get('demo');
if (demo) {
  applyDemo(state, demo);
} else {
  // The opening line: Bram sets the scene before the player does anything.
  state.dialogue = { speaker: 'Bram', text: BRAM_LINES[0] };
}
startTyping(typer, state.dialogue.speaker, state.dialogue.text);
lastDialogue = state.dialogue.text;

function toCanvas(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
  };
}

function syncDialogue() {
  if (state.dialogue.text !== lastDialogue) {
    startTyping(typer, state.dialogue.speaker, state.dialogue.text);
    lastDialogue = state.dialogue.text;
    state.typing = true;
  }
}

canvas.addEventListener('mousemove', (event) => {
  const p = toCanvas(event);
  const hit = hitTest(state, p.x, p.y);
  hover = { x: p.x, y: p.y, label: hit.label };
  canvas.style.cursor = cursorFor(hit);
});

canvas.addEventListener('click', (event) => {
  const p = toCanvas(event);
  // A click while text is still typing only finishes the line.
  if (typer.active) {
    finishTyping(typer);
    state.typing = false;
    return;
  }
  const hit = hitTest(state, p.x, p.y);
  if (hit.kind === 'play-again' && state.won) {
    resetGame(state);
    return;
  }
  if (hit.kind === 'slot') {
    selectItem(state, hit.item);
    return;
  }
  if (hit.kind === 'hotspot') {
    if (state.selected) {
      const itemId = state.selected;
      state.selected = null;
      tryUse(state, itemId, hit.id);
    } else {
      lookAt(state, hit.id);
    }
    return;
  }
  if (hit.kind === 'person') {
    if (state.selected) {
      const itemId = state.selected;
      state.selected = null;
      tryUse(state, itemId, hit.id);
    } else {
      talkTo(state, hit.id);
    }
    return;
  }
  state.selected = null;
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') state.selected = null;
  const n = parseInt(event.key, 10);
  if (n >= 1 && n <= state.inventory.length) {
    selectItem(state, state.inventory[n - 1]);
  }
});

function frame() {
  syncDialogue();
  advanceTyper(typer);
  if (!typer.active) state.typing = false;
  drawScene(ctx, state, typer, hover);
  requestAnimationFrame(frame);
}

// Test hook: the headless play-test reads and drives the game through this.
window.__game = {
  state,
  puzzlesSolved() {
    return (state.puzzles.door ? 1 : 0) + (state.puzzles.lamp ? 1 : 0) + (state.puzzles.signal ? 1 : 0);
  },
  snapshot() {
    return {
      won: state.won,
      puzzles: { ...state.puzzles },
      lampOiled: state.lampOiled,
      lampLit: state.lampLit,
      doorOpen: state.doorOpen,
      drawerOpen: state.drawerOpen,
      mirrorFound: state.mirrorFound,
      fishTaken: state.fishTaken,
      pipFed: state.pipFed,
      bramStage: state.bramStage,
      inventory: [...state.inventory],
      combosDone: [...state.combosDone],
      dialogue: { ...state.dialogue },
    };
  },
  typing() {
    return typer.active;
  },
  shownText() {
    return typer.shown;
  },
};

requestAnimationFrame(frame);
