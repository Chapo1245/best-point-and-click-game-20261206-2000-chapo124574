// state.js — shared game state, hotspot data, dialogue lines, combos.
// The Clockmaker's Missing Hour: a point-and-click game in a clock tower
// workshop. One scene, painted on canvas. No network, no external assets.

const W = 1280;
const H = 720;

// ---- mutable game state (single source of truth) ----
const S = {
  wound: false,      // clock wound with the key (puzzle 1)
  oiled: false,      // gears oiled (puzzle 2, only after winding)
  bellFixed: false,  // brass gear fitted to the bell (puzzle 3a)
  won: false,        // bell rung at midnight, dawn breaks (puzzle 3b)
  drawerOpen: false,
  hasKey: false,
  hasGear: false,
  combos: new Set(), // successful item-on-target uses, counted for the title
  anselmStage: 0,    // Master Anselm's memory stage, 0..4
  tickState: 0,      // 0 silent, 1 stirring, 2 singing
  selected: null,    // selected inventory item id, or null
  dialogue: null,    // { name, text, shown, done }
  startTime: Date.now(),
  gearAngle: 0,
  pendAngle: 0,
  minutePos: 58,     // minute hand: 58 minutes to midnight
  demo: null,
};

// ---- inventory items ----
const ITEMS = {
  oil:   { id: 'oil',   name: 'Oil Can',      desc: 'Brass oil can, half full.' },
  watch: { id: 'watch', name: 'Pocket Watch', desc: "Theo's pocket watch. Stopped at 11:58." },
  key:   { id: 'key',   name: 'Winding Key',  desc: 'A heavy brass winding key.' },
  gear:  { id: 'gear',  name: 'Brass Gear',   desc: 'A spare gear, still bright.' },
};

function inventoryItems() {
  const list = ['oil', 'watch'];
  if (S.hasKey) list.push('key');
  if (S.hasGear) list.push('gear');
  return list.map((id) => ITEMS[id]);
}

// ---- hotspots: 8, all labelled with pins on the scene ----
const HOTSPOTS = [
  { id: 'clock',  label: 'Tower Clock',   x: 495, y: 90,  w: 290, h: 300, kind: 'use'  },
  { id: 'gears',  label: 'Gears',         x: 405, y: 415, w: 200, h: 145, kind: 'use'  },
  { id: 'drawer', label: 'Drawer',        x: 85,  y: 485, w: 170, h: 95,  kind: 'use'  },
  { id: 'bell',   label: 'Bell Rope',     x: 905, y: 60,  w: 60,  h: 280, kind: 'use'  },
  { id: 'tick',   label: 'Tick',          x: 1055, y: 375, w: 75,  h: 60,  kind: 'talk' },
  { id: 'window', label: 'Window',        x: 995, y: 55,  w: 255, h: 315, kind: 'look' },
  { id: 'anselm', label: 'Master Anselm', x: 795, y: 395, w: 100, h: 225, kind: 'talk' },
  { id: 'theo',   label: 'Theo',          x: 240, y: 375, w: 90,  h: 105, kind: 'talk' },
];

// ---- dialogue: Master Anselm remembers, one stage per puzzle step ----
const ANSELM_LINES = [
  'Eleven fifty-eight. Two minutes to midnight, and the tower clock has not ticked in forty years.',
  'Ah — the winding key! Your grandfather forged it the winter the river froze solid.',
  'Listen... the pendulum remembers its swing. It sounds like my father\u2019s workshop.',
  'The gears turn like they did the night your mother was born — smooth as river stone.',
  'Midnight! The bell rings, the dawn comes, and the missing hour is found at last.',
];

const TICK_LINES = [
  'Tick sits still as a paperweight. His brass beak is shut tight.',
  'Tick-tock. Tick-tock. The little sparrow stirs as the clock wakes.',
  'Tick throws back his brass head and sings — a perfect middle C, right on the hour.',
];

const THEO_LINE =
  'I\u2019m Theo, Anselm\u2019s apprentice. Tonight I fix the tower clock — or this town stays stuck at 11:58 forever.';

const WINDOW_LINES = {
  night: 'Past the rooftops, the moon hangs over a sleeping town. Nothing moves. Nothing has moved for forty years.',
  dawn: 'Dawn pours over the rooftops in gold. Chimneys smoke, shutters open — the town is awake again.',
};

// ---- the 8 scripted inventory combos (all verified in playtest) ----
const COMBO_LINES = {
  'key:clock': 'The key bites. Theo winds — click, click, CLICK — and the great clock shudders awake.',
  'oil:gears': 'Oil sinks between the teeth. The gears sigh, loosen, and begin to turn.',
  'gear:bell': 'The spare gear slides home with a satisfying thunk. The bell wheel is whole again.',
  'key:anselm': 'Anselm turns the key over in his palm. "That key winds more than clocks, lad."',
  'oil:clock': 'Anselm shakes his head. "Oil the gears, not the face — the face is for telling time."',
  'watch:anselm': 'Anselm peers at the pocket watch. "My father\u2019s watch — it stopped at 11:58 too."',
  'watch:clock': 'Theo holds his watch to the tower clock. Both agree: two minutes to midnight.',
  'key:tick': 'Theo winds Tick with the key. The sparrow whirs awake and chirps a perfect middle C.',
};
