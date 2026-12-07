// engine.js — The Cartographer's Last Map: state, input, puzzles, dialogue.
// One job: HOW the game plays. Story text lives in story.js; pixels in scene.js.

function freshState() {
  return {
    px: 300, targetX: 300, walking: false,
    inventory: ['ink', 'quill'],
    selected: null, caption: '',
    flags: { dip: false, drawn: false, point: false, aligned: false, open: false,
             compassTaken: false, sextantTaken: false, chartTaken: false, keyTaken: false },
    puzzlesDone: 0,
    combosUsed: new Set(),
    dialogue: null, // {speaker, text, shown, full}
    ilyaStage: 0, catStage: 0,
    hover: null, won: false, elapsed: 0, startedAt: Date.now(),
  };
}

const state = freshState();
let pendingAction = null; // runs when Nadia arrives at targetX

function say(speaker, text) {
  state.dialogue = { speaker, text, shown: '', full: text };
}

function typewriterStep() {
  const d = state.dialogue;
  if (!d || d.shown.length >= d.full.length) return;
  d.shown = d.full.slice(0, d.shown.length + 2);
}

function completeDialogue() {
  if (state.dialogue) state.dialogue.shown = state.dialogue.full;
}

function closeDialogue() { state.dialogue = null; }

function puzzleDone(key) {
  if (state.flags[key]) return;
  state.flags[key] = true;
  state.puzzlesDone++;
  // The win itself waits for the chest line to be read (see useCombo 'open').
}

function winGame() {
  state.won = true;
  state.elapsed = (Date.now() - state.startedAt) / 1000;
  say('The map', WIN_LINE);
}

function takeItem(id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

function useCombo(itemId, targetId) {
  const key = `${itemId}:${targetId}`;
  const combo = COMBOS[key];
  if (combo && combo.needs && !state.flags[combo.needs]) {
    say('Nadia', ORDER_GUARDS[key] || 'Not yet — something must happen first.');
    return;
  }
  if (combo) {
    state.combosUsed.add(key);
    if (combo.puzzle) {
      if (combo.puzzle === 'dip') state.flags.dip = true;
      if (combo.puzzle === 'draw') puzzleDone('drawn');
      if (combo.puzzle === 'point') state.flags.point = true;
      if (combo.puzzle === 'align') puzzleDone('aligned');
      if (combo.puzzle === 'open') { puzzleDone('open'); }
    }
    say('Nadia', combo.text);
    if (combo.puzzle === 'open') setTimeout(() => { if (!state.won) winGame(); }, 900);
    return;
  }
  say('Nadia', `The ${ITEMS[itemId].name.toLowerCase()} does not belong there.`);
  state.selected = null;
}

function lookAt(hs) {
  say(hs.id === 'ilya' ? 'Ilya' : hs.id === 'cat' ? 'Miso' : 'Nadia', LOOK_LINES[hs.id]);
}

function talkTo(hs) {
  if (hs.id === 'ilya') {
    const stage = Math.min(state.ilyaStage, ILYA_LINES.length - 1);
    say('Ilya', ILYA_LINES[stage]);
    state.ilyaStage = Math.min(state.ilyaStage + 1, ILYA_LINES.length - 1);
    // Ilya's memory tracks the story: his stage follows the puzzles.
    if (state.flags.drawn) state.ilyaStage = Math.max(state.ilyaStage, 2);
    if (state.flags.aligned) state.ilyaStage = Math.max(state.ilyaStage, 3);
    if (state.flags.open) state.ilyaStage = Math.max(state.ilyaStage, 4);
  } else if (hs.id === 'cat') {
    const stage = Math.min(state.catStage, CAT_LINES.length - 1);
    say('Miso', CAT_LINES[stage]);
    state.catStage = Math.min(state.catStage + 1, CAT_LINES.length - 1);
    if (!state.flags.keyTaken) {
      takeItem('key'); state.flags.keyTaken = true;
      state.combosUsed.add('cat:key');
      setTimeout(() => say('Nadia', TAKE_LINES.key), 600);
    }
  }
}

function actOn(hs) {
  // Item selected: try to use it here.
  if (state.selected) { const it = state.selected; state.selected = null; state.caption = ''; useCombo(it, hs.id); return; }
  switch (hs.id) {
    case 'ilya': case 'cat': talkTo(hs); break;
    case 'shelf':
      if (!state.flags.compassTaken) { takeItem('compass'); state.flags.compassTaken = true; say('Nadia', TAKE_LINES.compass); }
      else if (!state.flags.sextantTaken) { takeItem('sextant'); state.flags.sextantTaken = true; say('Nadia', TAKE_LINES.sextant); }
      else if (!state.flags.chartTaken) { takeItem('chart'); state.flags.chartTaken = true; say('Nadia', TAKE_LINES.chart); }
      else lookAt(hs);
      break;
    case 'desk':
      if (!state.flags.chartTaken) { takeItem('chart'); state.flags.chartTaken = true; say('Nadia', TAKE_LINES.chart); }
      else lookAt(hs);
      break;
    default: lookAt(hs);
  }
}

function walkTo(x, then) {
  state.targetX = Math.max(60, Math.min(1220, x));
  state.walking = true;
  pendingAction = then;
}

function stepWalk(dt) {
  if (!state.walking) return;
  const speed = 300 * (dt / 1000);
  const dx = state.targetX - state.px;
  if (Math.abs(dx) <= speed) {
    state.px = state.targetX; state.walking = false;
    if (pendingAction) { const fn = pendingAction; pendingAction = null; fn(); }
  } else state.px += Math.sign(dx) * speed;
}

function hotspotAt(x, y) {
  for (const hs of HOTSPOTS) {
    const dx = x - hs.x, dy = y - hs.y;
    if (dx * dx + dy * dy <= hs.r * hs.r) return hs;
  }
  return null;
}

function inventorySlotAt(x, y) {
  if (y < STRIP_Y + 14 || y > STRIP_Y + 102) return null;
  for (let i = 0; i < state.inventory.length; i++) {
    const cx = 700 + i * 96;
    if (x >= cx - 44 && x <= cx + 44) return state.inventory[i];
  }
  return null;
}

function onClick(x, y) {
  if (state.won) { Object.assign(state, freshState()); say('Nadia', INTRO_LINE); return; }
  if (state.dialogue) {
    if (state.dialogue.shown.length < state.dialogue.full.length) { completeDialogue(); return; }
    closeDialogue();
    // Fall through: the same click also acts on the room.
  }
  const slot = inventorySlotAt(x, y);
  if (slot) {
    // Item onto item: an inventory combination (ink onto quill, and friends).
    if (state.selected && slot !== state.selected) {
      const it = state.selected; state.selected = null; state.caption = ''; useCombo(it, slot); return;
    }
    state.selected = state.selected === slot ? null : slot;
    // Selecting never opens a dialogue: the blurb is a caption in the strip,
    // so the very next click still reaches its hotspot (one click walks + acts).
    state.caption = state.selected ? ITEMS[slot].blurb : '';
    return;
  }
  const hs = hotspotAt(x, y);
  if (hs) { walkTo(hs.x + (hs.x > state.px ? -40 : 40), () => actOn(hs)); return; }
  walkTo(x, null); // empty floor: just walk there.
}

function onMove(x, y) {
  const hs = hotspotAt(x, y);
  state.hover = hs ? hs.id : (inventorySlotAt(x, y) ? 'inv:' + inventorySlotAt(x, y) : null);
  const canvas = document.getElementById('game');
  canvas.style.cursor = hs || inventorySlotAt(x, y) ? 'pointer' : 'default';
}

// Demo states for screenshots: the game's own code stages each shot.
function applyDemo(name) {
  if (name === 'cover') { say('Nadia', INTRO_LINE); return; }
  if (name === 'charted') {
    state.flags.dip = true; state.flags.drawn = true; state.puzzlesDone = 1;
    takeItem('compass'); state.flags.compassTaken = true;
    state.combosUsed.add('ink:quill'); state.combosUsed.add('quill:map');
    state.px = 420;
    say('Nadia', 'Merrow, drawn in ink — coastline, harbour, three hills. It looks back at me like it was always there.');
    return;
  }
  if (name === 'aligned') {
    state.flags.dip = true; state.flags.drawn = true; state.flags.point = true; state.flags.aligned = true;
    state.puzzlesDone = 2;
    takeItem('compass'); state.flags.compassTaken = true;
    takeItem('sextant'); state.flags.sextantTaken = true;
    state.combosUsed.add('ink:quill'); state.combosUsed.add('quill:map');
    state.combosUsed.add('compass:window'); state.combosUsed.add('sextant:window');
    state.px = 980;
    say('Ilya', 'The stars have answered, child. One beam, one island, one last locked chest.');
    return;
  }
  if (name === 'win') {
    state.flags.dip = true; state.flags.drawn = true; state.flags.point = true;
    state.flags.aligned = true; state.flags.open = true; state.puzzlesDone = 3;
    takeItem('compass'); state.flags.compassTaken = true;
    takeItem('sextant'); state.flags.sextantTaken = true;
    takeItem('key'); state.flags.keyTaken = true;
    takeItem('chart'); state.flags.chartTaken = true;
    ['ink:quill', 'quill:map', 'compass:window', 'sextant:window', 'key:chest', 'cat:key'].forEach((k) => state.combosUsed.add(k));
    state.won = true; state.elapsed = 214;
    state.dialogue = null;
  }
}

// Exposed for the headless play-test: real clicks through the same handlers.
window.__game = { state, onClick, onMove, applyDemo, freshState,
  status: () => ({ won: state.won, puzzles: state.puzzlesDone, inv: [...state.inventory], combos: state.combosUsed.size }) };
