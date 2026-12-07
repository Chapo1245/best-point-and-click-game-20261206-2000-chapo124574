// puzzles.js — click routing, the three story puzzles, the guards,
// the 8 inventory combos, and the win.

function addCombo(id) {
  if (!S.combos.has(id)) S.combos.add(id);
}

function puzzlesSolved() {
  return (S.wound ? 1 : 0) + (S.oiled ? 1 : 0) + (S.won ? 1 : 0);
}

function advanceAnselm() {
  if (S.won) S.anselmStage = 4;
  else if (S.oiled) S.anselmStage = 3;
  else if (S.wound) S.anselmStage = 2;
  else if (S.hasKey) S.anselmStage = 1;
  else S.anselmStage = 0;
}

// --- puzzle transitions ---
function windClock() {
  S.wound = true;
  S.tickState = 1;
  advanceAnselm();
  say('Theo', COMBO_LINES['key:clock']);
}

function oilGears() {
  S.oiled = true;
  advanceAnselm();
  say('Theo', COMBO_LINES['oil:gears']);
}

function fixBell() {
  S.bellFixed = true;
  say('Theo', COMBO_LINES['gear:bell']);
}

function ringBell() {
  S.won = true;
  S.tickState = 2;
  advanceAnselm();
  say('Master Anselm', ANSELM_LINES[4]);
}

function openDrawer() {
  S.drawerOpen = true;
  S.hasKey = true;
  S.hasGear = true;
  advanceAnselm();
  say('Theo', 'The drawer sticks — then gives. Inside: a heavy winding key and a spare brass gear.');
}

// --- item-on-target use (the 8 counted combos + flavour refusals) ---
function useOn(itemId, targetId) {
  const key = itemId + ':' + targetId;
  S.selected = null;
  if (COMBO_LINES[key]) {
    if (key === 'oil:gears' && !S.wound) {
      // the extra logic rule: oil only works after winding
      say('Theo', 'The gears are seized solid — winding first, or the oil just sits on frozen teeth.');
      return;
    }
    addCombo(key);
    if (key === 'key:clock') return windClock();
    if (key === 'oil:gears') return oilGears();
    if (key === 'gear:bell') return fixBell();
    return say('Theo', COMBO_LINES[key]);
  }
  // flavour refusals, not counted
  const flavour = {
    'oil:anselm': 'Anselm ducks. "Careful — that oil is for the gears, not my beard!"',
    'gear:clock': 'The clock needs winding first, not spare parts.',
    'gear:gears': 'The gears already have each other. They need oil, not company.',
    'oil:tick': 'Tick hops aside. Oil is not birdseed.',
    'watch:tick': 'Tick eyes the pocket watch, unimpressed. His own ticking is better.',
    'watch:gears': 'The gears do not care what time it is. They care about moving.',
    'watch:bell': 'The bell will ring when the clock says so — not when the watch does.',
    'key:gears': 'The gears have no keyhole. They have teeth.',
    'key:bell': 'The bell rope is not wound with a key. It is pulled.',
    'oil:bell': 'Oil on the bell would only make it quiet. The town needs it loud.',
    'gear:window': 'A gear does not fix a window. Dawn does.',
    'key:drawer': 'The drawer is not locked — just stuck. Pull it.',
    'oil:drawer': 'Oil on the drawer helps nothing. Pull it.',
    'gear:drawer': 'The drawer needs a pull, not a gear.',
    'watch:drawer': 'The watch says 11:58. The drawer says nothing.',
    'key:window': 'The window opens to the sky, not to a key.',
    'oil:window': 'The window is glass and night. Oil will only smear it.',
    'watch:window': 'Past the glass, the moon. Past the moon, midnight. Two minutes.',
  };
  say('Theo', flavour[key] || 'That does not fit here.');
}

// --- plain clicks (no item selected) ---
function clickHotspot(id) {
  if (id === 'drawer') {
    if (!S.drawerOpen) return openDrawer();
    return say('Theo', S.hasKey ? 'The drawer is empty now — key and gear both in hand.' : 'The drawer is empty.');
  }
  if (id === 'clock') {
    if (S.won) return say('Theo', 'Twelve o\u2019clock, and striking. The clock is alive again.');
    if (!S.wound) return say('Theo', 'The great clock stands at 11:58, stopped cold. It needs winding — and the key is somewhere in this room.');
    if (!S.oiled) return say('Theo', 'The clock ticks, but the gears grind. They need oil.');
    return say('Theo', 'The clock runs true. Now the bell — the town is waiting for midnight.');
  }
  if (id === 'gears') {
    if (S.oiled) return say('Theo', 'The gears turn, brass on brass, smooth as river stone.');
    return say('Theo', 'The gears are seized with forty years of dust. Winding first — then oil.');
  }
  if (id === 'bell') {
    if (S.won) return say('Master Anselm', 'Listen to it ring! Forty years of silence, ended.');
    if (!S.bellFixed) return say('Theo', 'The rope is slack — the bell wheel is missing a gear.');
    if (!S.oiled) return say('Theo', 'The bell is whole, but the clock still drags. Oil the gears first.');
    return ringBell();
  }
  if (id === 'window') {
    return say('Theo', S.won ? WINDOW_LINES.dawn : WINDOW_LINES.night);
  }
  if (id === 'anselm') {
    advanceAnselm();
    return say('Master Anselm', ANSELM_LINES[S.anselmStage]);
  }
  if (id === 'tick') {
    if (S.tickState === 2) return say('Tick', TICK_LINES[2]);
    if (S.tickState === 1) return say('Tick', TICK_LINES[1]);
    return say('Tick', TICK_LINES[0]);
  }
  if (id === 'theo') {
    return say('Theo', THEO_LINE);
  }
}

// --- hover helpers ---
function hotspotAt(mx, my) {
  for (const h of HOTSPOTS) {
    if (mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h) return h;
  }
  return null;
}

function hoverVerb(h) {
  if (!h) return '';
  if (S.selected) return 'Use ' + ITEMS[S.selected].name + ' on ' + h.label;
  if (h.kind === 'talk') return 'Talk to ' + h.label;
  if (h.kind === 'look') return 'Look at ' + h.label;
  return h.label;
}
