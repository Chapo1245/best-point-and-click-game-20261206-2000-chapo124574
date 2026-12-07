// story.js — The Cartographer's Last Map: all story data.
// Hotspots, inventory items, NPC memory lines, puzzle script, combo lines.
// One job: WHAT the game says. The engine decides WHEN it says it.

// Inventory items the player can hold. icon: drawn by scene.drawItemIcon.
const ITEMS = {
  ink:    { name: 'Ink bottle',  blurb: 'Midnight-blue ink, still warm from the lamp.' },
  quill:  { name: 'Quill',       blurb: 'A goose quill, cut yesterday. It remembers every coast.' },
  compass:{ name: 'Brass compass', blurb: 'Its needle never lies, but it has never pointed at the sea.' },
  sextant:{ name: 'Sextant',     blurb: 'Brass and glass. It has measured a thousand horizons.' },
  key:    { name: 'Small key',   blurb: 'Warm from sleeping under the cat.' },
  chart:  { name: 'Star chart',  blurb: 'Ilya\'s chart of the winter stars, pricked with pin-holes.' },
};

// Hotspots: id, label, x, y, r (hit circle), kind ('look' | 'take' | 'talk' | 'use').
const HOTSPOTS = [
  { id: 'map',     label: 'Wall map',        x: 325, y: 255, r: 150, kind: 'use', labelDy: 361 },
  { id: 'window',  label: 'Round window',    x: 1050, y: 150, r: 95,  kind: 'use' },
  { id: 'desk',    label: 'Writing desk',    x: 760, y: 480, r: 95,  kind: 'use' },
  { id: 'shelf',   label: 'Instrument shelf',x: 1090, y: 360, r: 90,  kind: 'use' },
  { id: 'chest',   label: 'Old chest',       x: 1075, y: 565, r: 70,  kind: 'use' },
  { id: 'cat',     label: 'Miso the cat',    x: 885, y: 505, r: 55,  kind: 'talk' },
  { id: 'ilya',    label: 'Cartographer Ilya', x: 700, y: 430, r: 60, kind: 'talk', labelDy: -46 },
];

// Ilya remembers. One line per stage of the story; the stage only moves forward.
const ILYA_LINES = [
  'Nadia. You came. The island of Merrow is gone from my map — and from every sailor\'s memory but mine.',
  'Dip the quill, child. Ink first, then courage. A coast is only a rumour until you draw it.',
  'The island is drawn, but it floats nowhere. The stars must vouch for it — take the compass and the sextant.',
  'The stars have answered! Now the chest. Miso has slept on its key for eleven years. Ask her nicely.',
  'There it is — Merrow, back on the map, back in the world. You did what no fleet could do, Nadia.',
  'When the map is finished, the map-maker rests. Tonight, we drink tea and name the new coastline after you.',
];

// Miso the cat: short, smug, and always one step ahead.
const CAT_LINES = [
  'Mrrp. (Translation: the key is under my paw. It has always been under my paw.)',
  'Mrrp. (Translation: yes, you may have it. No, I will not move. Take it from around me.)',
  'Purrr. (Translation: the chest is open now. You are welcome. I accept tribute in naps.)',
];

// Look / examine lines for each hotspot (no item selected).
const LOOK_LINES = {
  map: 'Forty years of coastlines, and one blank patch of sea where Merrow used to be. The parchment there is still pale — it has never been drawn on.',
  window: 'Winter stars over the harbour. Ilya says the stars are the only witnesses that never forget an island.',
  desk: 'Charts, half-finished, curl at the edges. The inkwell is full; the quill waits like a held breath.',
  shelf: 'The brass compass and the sextant, polished every morning, used never. Instruments for a voyage nobody dares.',
  chest: 'Iron-bound, locked, older than the house. Ilya keeps its key a secret — or rather, Miso does.',
  cat: 'Miso, asleep on the charts, guarding something small and brass-shaped under one orange paw.',
  ilya: 'Ilya, seventy winters a cartographer, still stands straighter than his own shelves.',
};

// Inventory-combination responses. key: "item:target". target is a hotspot id or 'ilya'/'cat'.
// A combo marked puzzle advances the story; the rest are flavour with a memory.
const COMBOS = {
  'ink:quill':   { text: 'You dip the quill. It drinks the midnight ink and gleams. Now — draw the island.', puzzle: 'dip' },
  'quill:map':   { text: 'The quill moves on its own, almost. Coastline, harbour, three hills — Merrow rises out of the blank sea in ink.', puzzle: 'draw', needs: 'dip' },
  'compass:window': { text: 'The needle swings, settles, and points — not north. It points at one bright star, and the star seems to point back.', puzzle: 'point', needs: 'drawn' },
  'sextant:window': { text: 'You measure the star\'s height. The numbers match Ilya\'s chart exactly. The sky agrees: Merrow is real.', puzzle: 'align', needs: 'point' },
  'key:chest':   { text: 'The key turns like it has waited eleven years to turn. Inside: the compass rose, gold leaf and all, and a note — "For whoever finds Merrow again."', puzzle: 'open', needs: 'aligned' },
  'ink:map':     { text: 'Not yet. Ink without the quill would only stain forty years of work. Dip the quill first.' },
  'quill:desk':  { text: 'The quill belongs in your hand, not on the desk. It is already there.' },
  'compass:map': { text: 'The compass spins lazily over the parchment. It will only settle when it can see the stars.' },
  'sextant:map': { text: 'The sextant measures skies, not paper. Point it at the window instead.' },
  'ink:cat':     { text: 'Miso opens one eye. "Try it," the eye says, "and you will be drawing maps with one hand for a month."' },
  'quill:ilya':  { text: '"Steady hands, steady lines," Ilya says, without looking up. "The map can smell fear."' },
  'key:cat':     { text: 'Miso blinks slowly. "I kept it warm," she seems to say. "That is my whole job, and I do it well."' },
  'compass:ilya':{ text: '"Ah — the needle found its star?" Ilya smiles for the first time tonight. "Then we are nearly there."' },
  'sextant:ilya':{ text: '"Measure twice," Ilya says. "The sea forgives nothing, but the stars forgive almost everything."' },
  'chart:map':   { text: 'You hold the star chart against the wall map. The pin-holes line up with the new coastline like a key in a lock.' },
  'key:map':     { text: 'The map needs ink and starlight, not keys. The chest is where the key belongs.' },
};

// Taking things from the room (click a hotspot with empty hands where take makes sense).
const TAKE_LINES = {
  compass: 'You lift the brass compass from the shelf. It is warm, as if it has been waiting to be held.',
  sextant: 'You take the sextant down. Glass, brass, and a hundred measured horizons.',
  key: 'Miso yawns, stretches, and the small key slides free. She pretends not to notice. She notices everything.',
  chart: 'You unroll the star chart. Pin-holes mark every star that ever vouched for Merrow.',
};

// Wrong-order guards: using the right item at the wrong time still gets a story answer.
const ORDER_GUARDS = {
  'quill:map': 'The quill is dry. Dip it in the ink first — a dry quill only scratches the parchment.',
  'sextant:window': 'The sextant wobbles in your hand. First let the compass find its star, then measure it.',
  'key:chest': 'The chest is locked, but the key is not yours yet — and the stars have not spoken. Miso watches you, unimpressed.',
};

const INTRO_LINE = 'Nadia, apprentice cartographer: the island of Merrow has vanished from every map — except the one in Ilya\'s memory. Draw it back.';
const WIN_TITLE = 'MERROW, FOUND';
const WIN_LINE = 'The island rises in gold leaf on the wall map — and, somewhere beyond the harbour, a lighthouse that never existed begins to shine.';
