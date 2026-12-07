// main.js — boot, game loop, mouse input, cursor + tooltip, demo states,
// win overlay, and the playtest debug handle.

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const tooltip = document.getElementById('tooltip');
let hover = null;
let mouseX = 0, mouseY = 0;

function draw(now) {
  drawRoom(ctx, now);
  drawClock(ctx, now);
  drawGears(ctx, now);
  drawTheo(ctx, now);
  drawAnselm(ctx, now);
  drawTick(ctx, now);
  drawPins(ctx);
  drawDialogue(ctx);
  drawInventory(ctx);
  if (S.won) drawWin(ctx);
}

function drawWin(ctx) {
  const x = 390, y = 190, w = 500, h = 260;
  ctx.save();
  ctx.fillStyle = 'rgba(12, 16, 38, 0.95)';
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 4;
  roundRect(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f2c14e';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MIDNIGHT!', 640, y + 62);
  ctx.fillStyle = '#f4ead2';
  ctx.font = '20px Georgia, serif';
  ctx.fillText('The bell rings. Dawn breaks.', 640, y + 100);
  ctx.fillText('The missing hour is found at last.', 640, y + 128);
  ctx.font = '18px Georgia, serif';
  const secs = Math.round((Date.now() - S.startTime) / 1000);
  ctx.fillText('Puzzles 3/3  ·  Combos ' + S.combos.size + '/8  ·  ' + secs + 's', 640, y + 168);
  ctx.fillStyle = '#f2c14e';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('▶  Play again', 640, y + 216);
  ctx.restore();
}

function winButtonHit(mx, my) {
  return S.won && mx >= 540 && mx <= 740 && my >= 380 && my <= 420;
}

function resetGame() {
  S.wound = false; S.oiled = false; S.bellFixed = false; S.won = false;
  S.drawerOpen = false; S.hasKey = false; S.hasGear = false;
  S.combos = new Set(); S.anselmStage = 0; S.tickState = 0;
  S.selected = null; S.dialogue = null; S.startTime = Date.now();
  S.gearAngle = 0; S.minutePos = 58;
}

function loop(now) {
  dialogueTick();
  draw(now);
  requestAnimationFrame(loop);
}

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPos(e);
  mouseX = p.x; mouseY = p.y;
  hover = hotspotAt(p.x, p.y);
  if (winButtonHit(p.x, p.y)) {
    canvas.style.cursor = 'pointer';
    tooltip.textContent = 'Play again';
  } else if (hover) {
    canvas.style.cursor = S.selected ? 'crosshair' : 'pointer';
    tooltip.textContent = hoverVerb(hover);
  } else if (inventoryHit(p.x, p.y)) {
    canvas.style.cursor = 'pointer';
    tooltip.textContent = 'Pick up';
  } else {
    canvas.style.cursor = 'default';
    tooltip.textContent = '';
  }
  if (tooltip.textContent) {
    tooltip.style.display = 'block';
    tooltip.style.left = (e.clientX + 14) + 'px';
    tooltip.style.top = (e.clientY + 10) + 'px';
  } else {
    tooltip.style.display = 'none';
  }
});

canvas.addEventListener('click', (e) => {
  const p = canvasPos(e);
  if (S.won && winButtonHit(p.x, p.y)) return resetGame();
  if (dialogueClick()) return;
  const item = inventoryHit(p.x, p.y);
  if (item) {
    S.selected = S.selected === item ? null : item;
    return;
  }
  const h = hotspotAt(p.x, p.y);
  if (h) {
    if (S.selected) return useOn(S.selected, h.id);
    return clickHotspot(h.id);
  }
  S.selected = null;
});

// --- demo states for screenshots (staged through the game's own state) ---
function applyDemo(name) {
  S.demo = name;
  if (name === 'cover') {
    sayFull('Master Anselm', ANSELM_LINES[0]);
  } else if (name === 'puzzle') {
    S.wound = true; S.oiled = true; S.hasKey = true; S.hasGear = true;
    S.drawerOpen = true; S.tickState = 1; S.anselmStage = 3;
    sayFull('Master Anselm', ANSELM_LINES[3]);
  } else if (name === 'talk') {
    S.wound = true; S.hasKey = true; S.hasGear = true;
    S.drawerOpen = true; S.tickState = 1; S.anselmStage = 2;
    sayFull('Master Anselm', ANSELM_LINES[2]);
  } else if (name === 'end') {
    S.wound = true; S.oiled = true; S.bellFixed = true; S.won = true;
    S.hasKey = true; S.hasGear = true; S.drawerOpen = true;
    S.tickState = 2; S.anselmStage = 4;
    S.combos = new Set(['key:clock', 'oil:gears', 'gear:bell', 'key:anselm',
      'oil:clock', 'watch:anselm', 'watch:clock', 'key:tick']);
  }
}

// --- boot ---
(function boot() {
  const params = new URLSearchParams(location.search);
  const demo = params.get('demo');
  if (demo) applyDemo(demo);
  // debug handle for the headless playtest (state assertions only)
  window.__clockmaker = {
    state: S,
    puzzlesSolved,
    inventoryItems,
    hotspots: HOTSPOTS,
  };
  requestAnimationFrame(loop);
})();
