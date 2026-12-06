// dialogue.js — one job: every line anyone says, and the dialogue box that
// shows it. Lines change with what the player has already done: Bram and Pip
// both remember earlier deeds (see bramLine / pipLine).
const Dialogue = {
  // --- Bram: remembers talks, door, lamp, logbook, ending -----------------
  bramLine() {
    const s = GameState;
    s.bramTalks += 1;
    if (s.won) return "The ship is safe, Mira. Your grandmother would be proud of this light.";
    if (s.lampLit) return "Look at her burn! Forty years I kept that lamp — tonight it is yours, Mira.";
    if (s.doorUnlocked && s.logbookRead) return "You read the log, then. 'Keep the light.' Your grandmother wrote that the night she saved the Maribel.";
    if (s.doorUnlocked) return "Door's open, good. The lamp still needs oil — and oil is no good without a flame.";
    if (s.bramTalks === 1) return "The lamp's gone dark, Mira — the ships can't see us tonight.";
    return "Three things, child: the door, the oil, the flame. In that order, like your grandmother taught.";
  },
  // --- Pip the cat: remembers being fed -----------------------------------
  pipLine() {
    const s = GameState;
    if (s.catFed) return "Pip purrs, tail curled around your boot. She will follow you anywhere now.";
    return "Pip meows, thin and hungry. She has not eaten since the storm began.";
  },
  // --- examine lines for each hotspot --------------------------------------
  examine: {
    lamp() {
      if (GameState.lampLit) return "The brass lamp burns steady and gold. Its light reaches the far water now.";
      if (GameState.lampFilled) return "The lamp is full of oil. It only needs a flame — click it to light it.";
      return "The brass lamp is cold and empty. It needs oil before it can burn.";
    },
    drawer() {
      if (GameState.mirrorTaken) return "The drawer hangs open, empty now. Only dust and a bent nail remain.";
      return "Inside the drawer: a signal mirror, wrapped in cloth — and dried fish for Pip.";
    },
    door() {
      if (GameState.doorUnlocked) return "The lamp-room door stands open. Cold air and the smell of rain come down the stairs.";
      return "Locked. The lamp-room key should fit — if I still have it.";
    },
    window() {
      if (GameState.shipSignaled) return "Three flashes answer from the dark. The ship has seen us. She is turning home.";
      if (GameState.lampLit) return "The sea is black, but our beam cuts it now. Somewhere out there, a ship waits for our light.";
      return "The sea is black tonight. Somewhere out there, a ship waits for a light that is not burning.";
    },
    bookshelf() {
      GameState.logbookRead = true;
      if (GameState.lampLit) return "The keeper's log, open at tonight's page: 'Storm coming. Keep the light. — B.' You kept it.";
      return "The keeper's log, open at tonight's page: 'Storm coming. Keep the light. — B.'";
    },
    fireplace() {
      return "The fire is low but alive. It warms the room — and Bram's old bones.";
    },
  },
  // --- using an item on a target: the 8 scripted inventory combos ---------
  // key format "item:target". Every entry is a real, distinct response.
  combos: {
    'key:door':   { text: "The key turns with a rusty click. The lamp-room door swings open!", puzzle: 1 },
    'oil:lamp':   { text: "You pour the oil in, slow and steady. The lamp is full — now it needs a flame.", puzzle: 2 },
    'mirror:window': { text: "You catch the lamp's beam in the mirror and flash it seaward — once, twice, three times.", puzzle: 3 },
    'fish:cat':   { text: "Pip snatches the dried fish and eats it in three gulps. She will not forget this.", memory: 'catFed' },
    'key:drawer': { text: "The drawer isn't locked. It slides open on its own — no key needed." },
    'oil:fireplace': { text: "The fire is fine as it is. Save the oil — the lamp is thirstier than the hearth." },
    'mirror:bram': { text: "Bram squints at his own face in the mirror. 'Still handsome,' he lies, and winks." },
    'fish:bram':  { text: "'For me? No, child — give it to Pip. She is hungrier than I am, and she knows it.'", },
  },
  genericUse: "That doesn't work here. Try something the story would try.",
  genericTalk: "Nothing more to say right now.",

  // show a line in the dialogue box (speaker + full text)
  say(speaker, text) {
    GameState.dialogue = { speaker, text };
    GameState.dialogueShown = true;
    Dialogue.typewriter = 0;
  },
  // typewriter progress (chars shown); click completes instantly
  typewriter: 0,
  shownText() {
    const full = GameState.dialogue.text;
    const n = Math.min(Dialogue.typewriter, full.length);
    return full.slice(0, n);
  },
  // advance the typewriter; returns true when the line is complete
  tickTypewriter() {
    const full = GameState.dialogue.text;
    if (Dialogue.typewriter < full.length) { Dialogue.typewriter += 1; return false; }
    return true;
  },
  completeLine() { Dialogue.typewriter = GameState.dialogue.text.length; },
  lineComplete() { return Dialogue.typewriter >= GameState.dialogue.text.length; },
};

// drawDialogueBox — the bottom dialogue band (y 560..640 on a 1280x720 canvas)
function drawDialogueBox(ctx) {
  if (!GameState.dialogueShown) return;
  const d = GameState.dialogue;
  ctx.save();
  ctx.fillStyle = 'rgba(12, 10, 24, 0.88)';
  roundRect(ctx, 24, 556, 1232, 88, 12);
  ctx.fill();
  ctx.strokeStyle = '#d8a24a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(d.speaker + ':', 48, 584);
  ctx.fillStyle = '#f5ead2';
  ctx.font = '20px Georgia, serif';
  wrapText(ctx, Dialogue.shownText(), 48, 612, 1184, 26);
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lineHeight;
    } else line = test;
  }
  ctx.fillText(line, x, yy);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
