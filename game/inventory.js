// inventory.js — the inventory strip: item slots, icons, selection.

const STRIP_Y = 640;
const STRIP_H = 80;
const SLOT = 76;

function slotRect(i) {
  return { x: 30 + i * (SLOT + 12), y: STRIP_Y + 8, w: SLOT, h: 62 };
}

function drawInventory(ctx) {
  // strip bar
  ctx.save();
  ctx.fillStyle = '#141a33';
  ctx.fillRect(0, STRIP_Y, W, STRIP_H);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(0, STRIP_Y, W, 3);
  ctx.fillStyle = '#8d97c0';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY — click an item, then click where to use it', 460, STRIP_Y + 32);

  const items = inventoryItems();
  items.forEach((item, i) => {
    const r = slotRect(i);
    const selected = S.selected === item.id;
    ctx.fillStyle = selected ? '#3a2f10' : '#232c52';
    ctx.strokeStyle = selected ? '#f2c14e' : '#5a6494';
    ctx.lineWidth = selected ? 3 : 2;
    roundRect(ctx, r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.stroke();
    drawItemIcon(ctx, item.id, r.x + r.w / 2, r.y + 26);
    ctx.fillStyle = selected ? '#f2c14e' : '#d8dcef';
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, r.x + r.w / 2, r.y + 55);
  });
  ctx.restore();
}

// Small vector icons, drawn with canvas paths (no image files).
function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#e8c55a';
  ctx.fillStyle = '#e8c55a';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  if (id === 'oil') {
    // oil can: body + spout + handle
    ctx.beginPath();
    ctx.moveTo(-14, 10); ctx.lineTo(-14, -6); ctx.lineTo(8, -6); ctx.lineTo(8, 10);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(8, -2); ctx.lineTo(20, -12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-24, -4, -20, -12); ctx.stroke();
  } else if (id === 'watch') {
    // pocket watch: round face + crown + chain
    ctx.beginPath(); ctx.arc(0, 2, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#141a33';
    ctx.beginPath(); ctx.arc(0, 2, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#e8c55a';
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, -5); ctx.moveTo(0, 2); ctx.lineTo(6, 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-3, -11); ctx.lineTo(3, -11); ctx.stroke();
  } else if (id === 'key') {
    // winding key: bow + shaft + teeth
    ctx.beginPath(); ctx.arc(-10, 0, 8, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(18, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(12, 7); ctx.moveTo(18, 0); ctx.lineTo(18, 7); ctx.stroke();
  } else if (id === 'gear') {
    // brass gear: toothed wheel
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 10, Math.sin(a) * 10);
      ctx.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#141a33';
    ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// Returns the item id under (mx, my), or null.
function inventoryHit(mx, my) {
  const items = inventoryItems();
  for (let i = 0; i < items.length; i++) {
    const r = slotRect(i);
    if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) return items[i].id;
  }
  return null;
}
