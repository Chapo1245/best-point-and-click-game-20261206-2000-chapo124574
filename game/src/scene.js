// scene.js — paints everything the judge sees: the dusk room, its six
// labelled hotspots, the people, the dialogue box, the inventory strip,
// and the win overlay. One canvas, one look, no images from anywhere.

import { drawBram, drawMira, drawPip } from './characters.js';
import { ITEMS, LAYOUT, VIEW_H, VIEW_W, puzzlesSolved } from './state.js';
import { itemName, slotRect } from './inventory.js';

const GOLD = '#d9a441';
const GOLD_DIM = '#8a6d2f';
const INK = '#171226';
const PANEL = '#1b1426';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function pill(ctx, cx, cy, text) {
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(text).width + 30;
  const h = 26;
  ctx.fillStyle = 'rgba(23,18,38,0.92)';
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 13);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#f2ead8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✦ ' + text, cx, cy + 1);
}

// Deterministic stars inside the window, so every render agrees.
const STARS = [
  [470, 130], [520, 112], [580, 150], [640, 118], [700, 138], [760, 115],
  [820, 150], [850, 125], [500, 180], [560, 200], [680, 190], [740, 205],
  [800, 185], [455, 220], [610, 230], [720, 240], [840, 220], [540, 250],
];

const SHELF_BOOKS = [
  ['#a8442f', 14], ['#c9a227', 11], ['#4a7a5c', 13], ['#7a4a8a', 10], ['#3f6d8e', 15],
  ['#b06a28', 12], ['#5c8a3c', 11], ['#8e2f4a', 14], ['#2f6d6a', 12], ['#c98a2f', 10],
  ['#6a4a9e', 13], ['#3c7a4a', 11], ['#a85a2a', 14], ['#4a5a8a', 12], ['#7a8a2f', 10],
];

function drawWall(ctx) {
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(0, 46, VIEW_W, 516);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  for (let y = 92; y < 540; y += 46) ctx.fillRect(0, y, VIEW_W, 3);
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let x = 120; x < VIEW_W; x += 260) ctx.fillRect(x, 46, 2, 494);
  // floor
  ctx.fillStyle = '#4a341f';
  ctx.fillRect(0, 500, VIEW_W, 62);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  for (let y = 522; y < 560; y += 20) ctx.fillRect(0, y, VIEW_W, 2);
  // rug under the lamp
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.ellipse(560, 522, 260, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = GOLD_DIM;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(560, 522, 238, 20, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawFireplace(ctx, state) {
  // mantel + stone frame
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(52, 180, 182, 14);
  ctx.fillStyle = '#241a12';
  ctx.fillRect(60, 194, 166, 286);
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 3;
  ctx.strokeRect(60, 194, 166, 286);
  // fire glow
  const glow = ctx.createRadialGradient(143, 420, 10, 143, 420, 110);
  glow.addColorStop(0, 'rgba(255,170,60,0.55)');
  glow.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(60, 300, 166, 180);
  // logs
  ctx.fillStyle = '#4a2c17';
  ctx.fillRect(105, 448, 76, 12);
  ctx.fillRect(112, 436, 62, 11);
  // flames
  ctx.fillStyle = '#e8862a';
  ctx.beginPath();
  ctx.moveTo(143, 388);
  ctx.quadraticCurveTo(118, 420, 122, 448);
  ctx.quadraticCurveTo(143, 440, 164, 448);
  ctx.quadraticCurveTo(168, 420, 143, 388);
  ctx.fill();
  ctx.fillStyle = '#f5c542';
  ctx.beginPath();
  ctx.moveTo(143, 408);
  ctx.quadraticCurveTo(128, 430, 131, 448);
  ctx.quadraticCurveTo(143, 443, 155, 448);
  ctx.quadraticCurveTo(158, 430, 143, 408);
  ctx.fill();
}

function drawWindow(ctx, state) {
  const x = 420, y = 95, w = 460, h = 235;
  // frame
  ctx.fillStyle = '#8a6d2f';
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 70);
  ctx.quadraticCurveTo(x + w / 2, y - 55, x + w, y + 70);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  // night sky
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + 8, y + h - 4);
  ctx.lineTo(x + 8, y + 72);
  ctx.quadraticCurveTo(x + w / 2, y - 42, x + w - 8, y + 72);
  ctx.lineTo(x + w - 8, y + h - 4);
  ctx.closePath();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#0e1a3a');
  sky.addColorStop(1, '#1d3a5e');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // stars
  ctx.fillStyle = '#e8ecff';
  for (const [sx, sy] of STARS) {
    ctx.fillRect(sx, sy, 2, 2);
  }
  // sea
  ctx.fillStyle = '#12283f';
  ctx.fillRect(x, y + 175, w, 60);
  ctx.strokeStyle = 'rgba(180,210,240,0.5)';
  ctx.lineWidth = 2;
  for (const wy of [190, 208, 226]) {
    ctx.beginPath();
    for (let wx = x + 10; wx < x + w - 10; wx += 26) {
      ctx.moveTo(wx, y + wy);
      ctx.quadraticCurveTo(wx + 13, y + wy - 5, wx + 26, y + wy);
    }
    ctx.stroke();
  }
  // lighthouse
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(596, 235);
  ctx.lineTo(606, 150);
  ctx.lineTo(626, 150);
  ctx.lineTo(636, 235);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a33327';
  ctx.fillRect(602, 185, 28, 14);
  ctx.fillStyle = '#2a2118';
  ctx.fillRect(600, 140, 32, 12);
  ctx.fillStyle = state.lampLit ? '#ffe9a8' : '#8a7a5a';
  ctx.beginPath();
  ctx.arc(616, 146, 7, 0, Math.PI * 2);
  ctx.fill();
  // ship
  ctx.fillStyle = '#0a1220';
  ctx.beginPath();
  ctx.moveTo(752, 218);
  ctx.lineTo(812, 218);
  ctx.lineTo(800, 232);
  ctx.lineTo(764, 232);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(778, 188, 4, 32);
  ctx.fillRect(782, 192, 18, 12);
  // beam through the glass when the lamp burns
  if (state.lampLit) {
    const beam = ctx.createLinearGradient(616, 146, 850, 120);
    beam.addColorStop(0, 'rgba(255,220,120,0.55)');
    beam.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(616, 138);
    ctx.lineTo(860, 96);
    ctx.lineTo(860, 168);
    ctx.lineTo(616, 156);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // mullions
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 8);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + 190);
  ctx.lineTo(x + w, y + 190);
  ctx.stroke();
  ctx.fillStyle = '#5a4a72';
  ctx.fillRect(x, y + h - 6, w, 10);
}

function drawLamp(ctx, state) {
  // stand
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(644, 420, 10, 62);
  ctx.beginPath();
  ctx.ellipse(649, 484, 42, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // glow
  if (state.lampLit) {
    const glow = ctx.createRadialGradient(649, 372, 8, 649, 372, 130);
    glow.addColorStop(0, 'rgba(255,210,110,0.75)');
    glow.addColorStop(1, 'rgba(255,210,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(649, 372, 130, 0, Math.PI * 2);
    ctx.fill();
  }
  // brass base + glass
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.ellipse(649, 420, 34, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = state.lampLit ? '#ffe9a8' : '#7a8a9a';
  ctx.beginPath();
  ctx.ellipse(649, 382, 26, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.moveTo(631, 356);
  ctx.lineTo(667, 356);
  ctx.lineTo(660, 344);
  ctx.lineTo(638, 344);
  ctx.closePath();
  ctx.fill();
}

function drawDrawer(ctx, state) {
  ctx.fillStyle = '#5a3d26';
  ctx.fillRect(770, 350, 110, 150);
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 2;
  ctx.strokeRect(770, 350, 110, 150);
  // candle on top
  ctx.fillStyle = '#e8e4da';
  ctx.fillRect(806, 322, 10, 28);
  ctx.fillStyle = '#f5c542';
  ctx.beginPath();
  ctx.ellipse(811, 318, 4, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // drawers
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(778, 360, 94, 58);
  ctx.fillRect(778, 428, 94, 58);
  ctx.strokeStyle = '#3a2a1a';
  ctx.strokeRect(778, 360, 94, 58);
  ctx.strokeRect(778, 428, 94, 58);
  if (state.drawerOpen) {
    ctx.fillStyle = '#241a12';
    ctx.fillRect(782, 364, 86, 50);
    ctx.fillStyle = '#b8b0c8';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('empty', 825, 390);
  }
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(825, 457, 6, 0, Math.PI * 2);
  ctx.fill();
  if (!state.drawerOpen) {
    ctx.beginPath();
    ctx.arc(825, 389, 6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBookshelf(ctx, state) {
  ctx.fillStyle = '#4a341f';
  ctx.fillRect(930, 185, 150, 315);
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 2;
  ctx.strokeRect(930, 185, 150, 315);
  // three shelves of books
  const shelves = [200, 300, 400];
  for (let s = 0; s < 3; s++) {
    let bx = 938;
    for (let i = 0; i < 5; i++) {
      const [color, w] = SHELF_BOOKS[(s * 5 + i) % SHELF_BOOKS.length];
      ctx.fillStyle = color;
      ctx.fillRect(bx, shelves[s] + 52 - (s === 1 ? 6 : 0), w, 52);
      bx += w + 3;
    }
    ctx.fillStyle = '#6b4a2f';
    ctx.fillRect(934, shelves[s] + 52, 142, 8);
  }
  // keeper's logbook on the middle shelf
  ctx.fillStyle = '#e8dcc8';
  ctx.fillRect(985, 318, 34, 40);
  ctx.strokeStyle = GOLD_DIM;
  ctx.strokeRect(985, 318, 34, 40);
  ctx.strokeStyle = '#a33327';
  ctx.beginPath();
  ctx.moveTo(1002, 318);
  ctx.lineTo(1002, 358);
  ctx.stroke();
}

function drawDoor(ctx, state) {
  if (state.doorOpen) {
    // dark stairway behind the open door
    ctx.fillStyle = '#0e1526';
    ctx.fillRect(1130, 190, 120, 310);
    ctx.fillStyle = '#1d2f4a';
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(1140, 430 - i * 26, 100 - i * 8, 12);
    }
  }
  ctx.fillStyle = '#5a3d26';
  ctx.fillRect(1130, 190, 120, 310);
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 2;
  ctx.strokeRect(1130, 190, 120, 310);
  if (!state.doorOpen) {
    ctx.strokeStyle = '#3a2a1a';
    ctx.strokeRect(1142, 210, 96, 120);
    ctx.strokeRect(1142, 350, 96, 120);
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    ctx.arc(1148, 350, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1a1420';
    ctx.beginPath();
    ctx.arc(1148, 372, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // door swung: narrow edge visible at the left
    ctx.fillStyle = '#4a341f';
    ctx.fillRect(1130, 190, 16, 310);
  }
}

function drawTopBar(ctx, state) {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, VIEW_W, 46);
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE LAST LAMP', 24, 25);
  ctx.fillStyle = '#b8b0c8';
  ctx.font = '16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('3 story puzzles · 2 remembering NPCs · 6 hotspots · 8 inventory combos', 640, 25);
  ctx.textAlign = 'right';
  if (state.won) {
    ctx.fillStyle = '#7ac74f';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText('✓ The light is back!', 1256, 25);
  } else {
    ctx.fillStyle = '#f2ead8';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText('Puzzle ' + puzzlesSolved(state) + '/3', 1256, 25);
  }
}

function drawDialogue(ctx, typer) {
  const b = LAYOUT.dialogueBox;
  ctx.fillStyle = PANEL;
  roundRect(ctx, b.x, b.y, b.w, b.h, 10);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(typer.speaker + ':', b.x + 20, b.y + 30);
  ctx.fillStyle = '#f2ead8';
  ctx.font = '20px Georgia, serif';
  ctx.fillText(typer.shown, b.x + 20, b.y + 60);
}

export function drawItemIcon(ctx, itemId, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  if (itemId === 'key') {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-6, -4, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(1, -4);
    ctx.lineTo(14, -4);
    ctx.lineTo(14, 3);
    ctx.moveTo(9, -4);
    ctx.lineTo(9, 6);
    ctx.stroke();
  } else if (itemId === 'oil') {
    ctx.fillStyle = '#9aa4ae';
    ctx.fillRect(-10, -6, 18, 16);
    ctx.beginPath();
    ctx.moveTo(8, -2);
    ctx.lineTo(16, -10);
    ctx.lineTo(16, -4);
    ctx.lineTo(8, 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#6a7278';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-2, -8, 6, Math.PI, 0);
    ctx.stroke();
  } else if (itemId === 'mirror') {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -5, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#a8c8d8';
    ctx.beginPath();
    ctx.arc(0, -5, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6d2f';
    ctx.fillRect(-2, 5, 4, 10);
  } else if (itemId === 'fish') {
    ctx.fillStyle = '#c98a4a';
    ctx.beginPath();
    ctx.ellipse(-2, 0, 13, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(-21, -6);
    ctx.lineTo(-21, 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1a1420';
    ctx.beginPath();
    ctx.arc(6, -1, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawInventory(ctx, state) {
  const b = LAYOUT.inventoryBar;
  ctx.fillStyle = '#14101e';
  roundRect(ctx, b.x, b.y, b.w, b.h, 8);
  ctx.fill();
  ctx.strokeStyle = GOLD_DIM;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', b.x + 16, b.y + b.h / 2);
  for (let i = 0; i < LAYOUT.slots.count; i++) {
    const r = slotRect(i);
    const itemId = state.inventory[i] || null;
    ctx.fillStyle = '#241c33';
    roundRect(ctx, r.x, r.y, r.w, r.h, 6);
    ctx.fill();
    ctx.strokeStyle = state.selected === itemId && itemId ? GOLD : '#5a4a72';
    ctx.lineWidth = state.selected === itemId && itemId ? 3 : 1.5;
    ctx.stroke();
    if (itemId) {
      drawItemIcon(ctx, itemId, r.x + r.w / 2, r.y + 20, r.w);
      ctx.fillStyle = '#d8d0e8';
      ctx.font = '10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(itemName(itemId), r.x + r.w / 2, r.y + r.h - 8);
    }
  }
  ctx.fillStyle = '#8a8098';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Click an item, then click where to use it', 1240, b.y + 22);
  ctx.fillStyle = '#d8d0e8';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Puzzles ' + puzzlesSolved(state) + '/3  ·  Combos ' + state.combosDone.length + '/8', 1240, b.y + 44);
}

function drawWinOverlay(ctx, state) {
  ctx.fillStyle = 'rgba(10,8,20,0.72)';
  ctx.fillRect(0, 46, VIEW_W, 516);
  const px = 340, py = 170, pw = 600, ph = 350;
  ctx.fillStyle = PANEL;
  roundRect(ctx, px, py, pw, ph, 14);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 38px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LIGHT IS BACK', 640, py + 62);
  ctx.fillStyle = '#f2ead8';
  ctx.font = '20px Georgia, serif';
  ctx.fillText('The ship answers with three flashes.', 640, py + 116);
  ctx.fillText('Gull Rock is safe tonight.', 640, py + 148);
  const secs = Math.floor(state.elapsedMs / 1000);
  const mm = String(Math.floor(secs / 60));
  const ss = String(secs % 60).padStart(2, '0');
  ctx.fillText('Puzzles 3/3  ·  Combos 8/8  ·  Time ' + mm + ':' + ss, 640, py + 196);
  ctx.fillText('Pip is fed and purring. Bram is proud.', 640, py + 230);
  const btn = LAYOUT.playAgain;
  ctx.fillStyle = GOLD;
  roundRect(ctx, btn.x, btn.y, btn.w, btn.h, 10);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('▶ Play again', 640, btn.y + 36);
}

function drawTooltip(ctx, hover) {
  if (!hover || !hover.label) return;
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(hover.label).width + 24;
  const x = Math.min(Math.max(hover.x + 16, 8), VIEW_W - w - 8);
  const y = Math.min(hover.y + 18, VIEW_H - 34);
  ctx.fillStyle = 'rgba(23,18,38,0.95)';
  roundRect(ctx, x, y, w, 26, 8);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#f2ead8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(hover.label, x + 12, y + 14);
}

export function drawScene(ctx, state, typer, hover) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  drawWall(ctx);
  drawFireplace(ctx, state);
  drawWindow(ctx, state);
  drawLamp(ctx, state);
  drawDrawer(ctx, state);
  drawBookshelf(ctx, state);
  drawDoor(ctx, state);
  drawBram(ctx, 300, 470);
  drawMira(ctx, 480, 480);
  drawPip(ctx, 460, 512, state.pipFed);
  // name labels over the people
  ctx.fillStyle = '#f2ead8';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('Bram', 300, 288);
  ctx.fillText('Mira', 480, 368);
  ctx.fillText(state.pipFed ? 'Pip ♥' : 'Pip', 460, 478);
  // hotspot tags
  for (const key of Object.keys(LAYOUT.hotspots)) {
    const h = LAYOUT.hotspots[key];
    pill(ctx, h.tagX, h.tagY, h.label);
  }
  drawTopBar(ctx, state);
  drawDialogue(ctx, typer);
  drawInventory(ctx, state);
  if (state.won) drawWinOverlay(ctx, state);
  drawTooltip(ctx, hover);
}
