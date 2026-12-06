// inventory.js — one job: the inventory strip (bottom band) and the items in
// it. Items are drawn, not images: key, oil can, mirror, dried fish.
const ITEMS = {
  key:    { name: 'Brass Key',    hint: 'Opens the lamp-room door' },
  oil:    { name: 'Oil Can',      hint: 'Lamp oil, for the brass lamp' },
  mirror: { name: 'Signal Mirror', hint: 'Catch the beam, flash the ship' },
  fish:   { name: 'Dried Fish',   hint: 'Pip has not eaten since the storm' },
};

// strip geometry (shared with cursor hit-testing)
const STRIP = { x: 24, y: 652, slot: 76, gap: 10, slots: 6 };

function inventorySlots() {
  return GameState.inventory.map((id, i) => ({
    id,
    x: STRIP.x + i * (STRIP.slot + STRIP.gap),
    y: STRIP.y,
    w: STRIP.slot,
    h: 56,
  }));
}

function addItem(id) {
  if (!GameState.inventory.includes(id)) GameState.inventory.push(id);
}

function removeItem(id) {
  GameState.inventory = GameState.inventory.filter(i => i !== id);
  if (GameState.selectedItem === id) GameState.selectedItem = null;
}

function drawInventory(ctx, t) {
  ctx.save();
  // strip background
  ctx.fillStyle = 'rgba(12, 10, 24, 0.88)';
  roundRect(ctx, 12, 646, 1256, 68, 12);
  ctx.fill();
  ctx.strokeStyle = '#d8a24a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', 30, 664);
  // slots
  for (let i = 0; i < STRIP.slots; i++) {
    const x = STRIP.x + 150 + i * (STRIP.slot + STRIP.gap);
    const y = STRIP.y;
    const id = GameState.inventory[i];
    const selected = id && GameState.selectedItem === id;
    ctx.fillStyle = selected ? 'rgba(216, 162, 74, 0.35)' : 'rgba(255,255,255,0.06)';
    roundRect(ctx, x, y, STRIP.slot, 56, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd98a' : 'rgba(216,162,74,0.5)';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    if (id) drawItemIcon(ctx, id, x + STRIP.slot / 2, y + 22);
    if (id) {
      ctx.fillStyle = '#f5ead2';
      ctx.font = '11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(ITEMS[id].name, x + STRIP.slot / 2, y + 46);
    }
  }
  // selected-item hint on the right
  const sel = GameState.selectedItem;
  ctx.textAlign = 'right';
  ctx.fillStyle = sel ? '#ffd98a' : '#9a8a6a';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText(
    sel ? `Holding: ${ITEMS[sel].name} — click something to use it` : 'Click an item, then click where to use it',
    1252, 664
  );
  // progress: puzzles + combos found
  ctx.fillStyle = '#9a8a6a';
  ctx.font = '14px Georgia, serif';
  ctx.fillText(`Puzzles ${GameState.puzzlesSolved}/3   ·   Combos ${GameState.combosFound}/8`, 1252, 690);
  ctx.restore();
}

function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = 3;
  if (id === 'key') {
    ctx.strokeStyle = '#d8a24a';
    ctx.beginPath(); ctx.arc(-6, 0, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(14, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(10, 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(14, 6); ctx.stroke();
  } else if (id === 'oil') {
    ctx.fillStyle = '#8a8a9a';
    ctx.beginPath(); ctx.moveTo(-10, -8); ctx.lineTo(6, -8); ctx.lineTo(10, 8); ctx.lineTo(-10, 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5a5a6a';
    ctx.beginPath(); ctx.moveTo(6, -8); ctx.lineTo(14, -12); ctx.stroke();
    ctx.fillStyle = '#ffd76a';
    ctx.fillRect(-4, -12, 8, 4);
  } else if (id === 'mirror') {
    ctx.strokeStyle = '#d8a24a';
    ctx.beginPath(); ctx.arc(0, -2, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#bcd8e8';
    ctx.beginPath(); ctx.arc(0, -2, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffe98a';
    ctx.beginPath(); ctx.moveTo(-4, -6); ctx.lineTo(4, 2); ctx.stroke();
    ctx.strokeStyle = '#8a6a2a';
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, 16); ctx.stroke();
  } else if (id === 'fish') {
    ctx.fillStyle = '#c9a13a';
    ctx.beginPath(); ctx.ellipse(0, 0, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(20, -6); ctx.lineTo(20, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2a1c10';
    ctx.beginPath(); ctx.arc(-7, -1, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
