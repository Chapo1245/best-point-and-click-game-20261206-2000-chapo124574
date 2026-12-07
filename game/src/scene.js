// scene.js — The Cartographer's Last Map: everything the eye sees.
// One job: paint the room, the people, the inventory strip and the dialogue.
// All art is drawn with canvas paths at run time; no image files, no network.

const W = 1280, H = 720, FLOOR_Y = 600, STRIP_Y = 600;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawStars(ctx, cx, cy, r, n, seed) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r;
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.9;
    const tw = 0.5 + 0.5 * Math.sin(Date.now() / 700 + i * 1.7);
    ctx.fillStyle = `rgba(255,244,200,${0.35 + 0.55 * tw})`;
    ctx.beginPath(); ctx.arc(x, y, 1 + rnd() * 1.6, 0, 7); ctx.fill();
  }
}

// The wall map. flags.drawn: island charted in ink. flags.open: gold compass rose set.
function drawWallMap(ctx, flags, hover) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#e8d5a8'; rr(ctx, 90, 90, 470, 330, 6); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#8a6d3b'; ctx.lineWidth = 3; rr(ctx, 90, 90, 470, 330, 6); ctx.stroke();
  ctx.strokeStyle = '#b59a5e'; ctx.lineWidth = 1;
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(90 + i * 94, 90); ctx.lineTo(90 + i * 94, 420); ctx.stroke(); }
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(90, 90 + i * 82); ctx.lineTo(560, 90 + i * 82); ctx.stroke(); }
  // Known coastline (top-left landmass) in ink.
  ctx.strokeStyle = '#3d3126'; ctx.lineWidth = 2.5; ctx.fillStyle = '#c9b183';
  ctx.beginPath(); ctx.moveTo(110, 130); ctx.quadraticCurveTo(200, 100, 260, 150);
  ctx.quadraticCurveTo(300, 200, 240, 230); ctx.quadraticCurveTo(160, 240, 110, 200);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3d3126'; ctx.font = 'italic 15px Georgia'; ctx.fillText('THE KNOWN COAST', 130, 175);
  // The blank patch — or the island, once drawn.
  if (flags.drawn) {
    ctx.fillStyle = '#7a9a5a';
    ctx.beginPath(); ctx.moveTo(400, 300); ctx.quadraticCurveTo(450, 270, 500, 300);
    ctx.quadraticCurveTo(520, 330, 480, 355); ctx.quadraticCurveTo(430, 360, 400, 335);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2c4630'; ctx.font = 'bold 17px Georgia'; ctx.fillText('MERROW', 425, 325);
    ctx.beginPath(); ctx.arc(452, 305, 3, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(470, 340, 3, 0, 7); ctx.fill();
  } else {
    ctx.save();
    const pulse = 0.5 + 0.3 * Math.sin(Date.now() / 500);
    ctx.strokeStyle = `rgba(120,90,40,${pulse})`; ctx.setLineDash([8, 6]); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(455, 315, 52, 0, 7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#6d5836'; ctx.font = 'italic 15px Georgia';
    ctx.fillText('here the sea forgets', 385, 385);
    ctx.restore();
  }
  if (flags.open) {
    // Gold compass rose set into the map's corner.
    ctx.save(); ctx.translate(510, 130);
    ctx.strokeStyle = '#c9a227'; ctx.fillStyle = '#c9a227'; ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(5, 0); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#8a6d1f'; ctx.font = 'bold 13px Georgia'; ctx.fillText('N', 503, 96);
  }
  if (hover) { ctx.strokeStyle = 'rgba(255,220,120,0.9)'; ctx.lineWidth = 3; rr(ctx, 90, 90, 470, 330, 6); ctx.stroke(); }
}

function drawWindow(ctx, flags, hover) {
  ctx.save();
  ctx.beginPath(); ctx.arc(1050, 150, 95, 0, 7); ctx.clip();
  const g = ctx.createLinearGradient(1050, 55, 1050, 245);
  g.addColorStop(0, '#0a2036'); g.addColorStop(1, '#274b63');
  ctx.fillStyle = g; ctx.fillRect(955, 55, 190, 190);
  drawStars(ctx, 1050, 150, 90, 26, 12345);
  // Moon.
  ctx.fillStyle = '#f4ead0'; ctx.beginPath(); ctx.arc(1010, 105, 22, 0, 7); ctx.fill();
  ctx.fillStyle = '#d9cba6'; ctx.beginPath(); ctx.arc(1003, 100, 5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(1016, 112, 4, 0, 7); ctx.fill();
  if (flags.aligned) {
    // The one bright star the compass found, with a beam down to the map.
    const bx = 1095, by = 90;
    ctx.fillStyle = '#fff6c8';
    ctx.beginPath(); ctx.arc(bx, by, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,180,0.85)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(560, 300); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,240,180,0.25)'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(560, 300); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#5a3d1e'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(1050, 150, 95, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(955, 150); ctx.lineTo(1145, 150); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1050, 55); ctx.lineTo(1050, 245); ctx.stroke();
  if (hover) { ctx.strokeStyle = 'rgba(255,220,120,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(1050, 150, 101, 0, 7); ctx.stroke(); }
}

function drawDesk(ctx, flags, hover) {
  ctx.fillStyle = '#6b4423'; rr(ctx, 620, 520, 300, 40, 6); ctx.fill();
  ctx.fillStyle = '#54371c'; ctx.fillRect(640, 560, 14, 40); ctx.fillRect(886, 560, 14, 40);
  // Scattered charts.
  ctx.fillStyle = '#e8d5a8'; ctx.save(); ctx.translate(700, 505); ctx.rotate(-0.06); ctx.fillRect(0, 0, 120, 34); ctx.restore();
  ctx.fillStyle = '#dfc793'; ctx.save(); ctx.translate(760, 512); ctx.rotate(0.08); ctx.fillRect(0, 0, 110, 30); ctx.restore();
  ctx.strokeStyle = '#8a6d3b'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(710, 515); ctx.quadraticCurveTo(750, 505, 800, 520); ctx.stroke();
  // Inkwell + quill.
  ctx.fillStyle = '#1c2733'; ctx.beginPath(); ctx.arc(845, 508, 12, 0, 7); ctx.fill();
  ctx.fillStyle = '#2c4a6b'; ctx.beginPath(); ctx.arc(845, 504, 8, 0, 7); ctx.fill();
  ctx.strokeStyle = '#f4ead0'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(845, 500); ctx.quadraticCurveTo(875, 470, 905, 462); ctx.stroke();
  ctx.fillStyle = '#f4ead0'; ctx.beginPath(); ctx.moveTo(905, 462); ctx.lineTo(898, 452); ctx.lineTo(912, 456); ctx.closePath(); ctx.fill();
  // Star chart roll (appears once taken? no — the chart is on the desk until taken).
  if (!flags.chartTaken) {
    ctx.fillStyle = '#d9c48f'; ctx.save(); ctx.translate(660, 500); ctx.rotate(0.12); rr(ctx, 0, 0, 46, 14, 7); ctx.fill(); ctx.restore();
  }
  if (hover) { ctx.strokeStyle = 'rgba(255,220,120,0.9)'; ctx.lineWidth = 3; rr(ctx, 615, 460, 310, 105, 8); ctx.stroke(); }
}

function drawShelf(ctx, flags, hover) {
  ctx.fillStyle = '#5a3d1e'; ctx.fillRect(975, 330, 230, 12);
  ctx.fillStyle = '#54371c'; ctx.fillRect(985, 342, 10, 60); ctx.fillRect(1185, 342, 10, 60);
  // Books.
  const cols = ['#7a3b2e', '#2e5a4a', '#3d4a7a', '#8a6d1f', '#5a2e5a'];
  cols.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(985 + i * 16, 292 + (i % 2) * 6, 13, 40 - (i % 2) * 6); });
  // Brass compass (until taken) and sextant (until taken).
  if (!flags.compassTaken) {
    ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.arc(1115, 308, 16, 0, 7); ctx.fill();
    ctx.fillStyle = '#f4ead0'; ctx.beginPath(); ctx.arc(1115, 308, 11, 0, 7); ctx.fill();
    ctx.strokeStyle = '#8a2f23'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(1115, 308); ctx.lineTo(1122, 298); ctx.stroke();
  }
  if (!flags.sextantTaken) {
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(1175, 310, 18, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1175, 310); ctx.lineTo(1188, 296); ctx.stroke();
    ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.arc(1175, 310, 3, 0, 7); ctx.fill();
  }
  if (hover) { ctx.strokeStyle = 'rgba(255,220,120,0.9)'; ctx.lineWidth = 3; rr(ctx, 970, 270, 240, 135, 8); ctx.stroke(); }
}

function drawChest(ctx, flags, hover) {
  ctx.fillStyle = '#4a2f16'; rr(ctx, 1000, 540, 150, 60, 8); ctx.fill();
  ctx.fillStyle = '#5a3d1e'; rr(ctx, 1000, 540, 150, 26, 8); ctx.fill();
  ctx.strokeStyle = '#2c1a0a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1000, 566); ctx.lineTo(1150, 566); ctx.stroke();
  ctx.fillStyle = flags.open ? '#c9a227' : '#8a8a8a';
  ctx.beginPath(); ctx.arc(1075, 566, 9, 0, 7); ctx.fill();
  ctx.fillStyle = '#2c1a0a'; ctx.beginPath(); ctx.arc(1075, 566, 3.5, 0, 7); ctx.fill();
  if (flags.open) {
    ctx.fillStyle = 'rgba(255,220,120,0.35)';
    ctx.beginPath(); ctx.moveTo(1010, 540); ctx.lineTo(1140, 540); ctx.lineTo(1110, 470); ctx.lineTo(1040, 470); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9a227'; ctx.font = 'bold 14px Georgia'; ctx.fillText('✦ the compass rose ✦', 1012, 500);
  }
  if (hover) { ctx.strokeStyle = 'rgba(255,220,120,0.9)'; ctx.lineWidth = 3; rr(ctx, 995, 535, 160, 70, 8); ctx.stroke(); }
}

function drawCat(ctx, flags, hover) {
  ctx.save(); ctx.translate(885, 520);
  ctx.fillStyle = '#d97b2e';
  ctx.beginPath(); ctx.ellipse(0, 0, 42, 20, 0, 0, 7); ctx.fill(); // curled body
  ctx.beginPath(); ctx.arc(34, -12, 15, 0, 7); ctx.fill(); // head
  ctx.beginPath(); ctx.moveTo(24, -24); ctx.lineTo(28, -34); ctx.lineTo(33, -23); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(38, -25); ctx.lineTo(43, -34); ctx.lineTo(46, -23); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#a85a1a'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(-38, 6); ctx.quadraticCurveTo(-58, -6, -46, -20); ctx.stroke(); // tail
  ctx.strokeStyle = '#5a2e10'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(30, -12, 4, 0.2, Math.PI - 0.2); ctx.stroke(); // closed eye
  ctx.fillStyle = '#5a2e10'; ctx.font = 'italic 13px Georgia'; ctx.fillText('z z', 44, -26);
  ctx.restore();
  if (hover) { ctx.strokeStyle = 'rgba(255,220,120,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(885, 515, 52, 0, 7); ctx.stroke(); }
}

// Ilya, the cartographer: blue coat, white beard, tall hat of a map-maker.
function drawIlya(ctx, x, y, bob) {
  ctx.save(); ctx.translate(x, y + bob);
  ctx.fillStyle = '#2e4a7a'; // coat
  ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-18, -72); ctx.lineTo(18, -72); ctx.lineTo(26, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f4ead0'; ctx.fillRect(-18, -72, 36, 10); // collar
  ctx.fillStyle = '#e8c88a'; ctx.beginPath(); ctx.arc(0, -88, 17, 0, 7); ctx.fill(); // face
  ctx.fillStyle = '#f4f4f4'; // beard
  ctx.beginPath(); ctx.moveTo(-13, -82); ctx.quadraticCurveTo(0, -58, 13, -82); ctx.quadraticCurveTo(8, -70, 0, -70); ctx.quadraticCurveTo(-8, -70, -13, -82); ctx.fill();
  ctx.fillStyle = '#2e4a7a'; ctx.fillRect(-19, -108, 38, 8); // hat brim
  ctx.fillRect(-13, -128, 26, 22); // hat
  ctx.fillStyle = '#c9a227'; ctx.fillRect(-13, -110, 26, 4);
  ctx.fillStyle = '#1c2733'; ctx.beginPath(); ctx.arc(-6, -88, 2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(6, -88, 2, 0, 7); ctx.fill();
  ctx.strokeStyle = '#2e4a7a'; ctx.lineWidth = 5; // arm pointing at the map
  ctx.beginPath(); ctx.moveTo(-16, -60); ctx.lineTo(-40, -78); ctx.stroke();
  ctx.restore();
}

// Nadia, the player: green scarf, brown hair, walks with a small bob.
function drawNadia(ctx, x, y, walking, t) {
  const bob = walking ? Math.sin(t / 90) * 3 : Math.sin(t / 900) * 1.2;
  ctx.save(); ctx.translate(x, y + bob);
  ctx.fillStyle = '#7a3b2e'; // dress
  ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-13, -58); ctx.lineTo(13, -58); ctx.lineTo(20, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2e5a4a'; // scarf
  ctx.fillRect(-16, -60, 32, 9);
  ctx.beginPath(); ctx.moveTo(8, -52); ctx.lineTo(22, -30); ctx.lineTo(14, -28); ctx.lineTo(4, -52); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c88a'; ctx.beginPath(); ctx.arc(0, -72, 14, 0, 7); ctx.fill(); // face
  ctx.fillStyle = '#4a2f16'; // hair
  ctx.beginPath(); ctx.arc(0, -76, 15, Math.PI, 0); ctx.fill();
  ctx.fillRect(-15, -76, 6, 18); ctx.fillRect(9, -76, 6, 18);
  ctx.fillStyle = '#1c2733'; ctx.beginPath(); ctx.arc(-5, -72, 1.8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(5, -72, 1.8, 0, 7); ctx.fill();
  ctx.strokeStyle = '#7a3b2e'; ctx.lineWidth = 4;
  const swing = walking ? Math.sin(t / 90) * 8 : 0;
  ctx.beginPath(); ctx.moveTo(-11, -48); ctx.lineTo(-16, -28 + swing); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(11, -48); ctx.lineTo(16, -28 - swing); ctx.stroke();
  ctx.restore();
}

function drawItemIcon(ctx, id, x, y, s) {
  ctx.save(); ctx.translate(x, y);
  if (id === 'ink') {
    ctx.fillStyle = '#1c2733'; rr(ctx, -s * 0.32, -s * 0.3, s * 0.64, s * 0.6, 4); ctx.fill();
    ctx.fillStyle = '#2c4a6b'; ctx.beginPath(); ctx.arc(0, -s * 0.05, s * 0.2, 0, 7); ctx.fill();
    ctx.fillStyle = '#c9a227'; ctx.fillRect(-s * 0.2, -s * 0.42, s * 0.4, s * 0.14);
  } else if (id === 'quill') {
    ctx.strokeStyle = '#f4ead0'; ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.moveTo(-s * 0.3, s * 0.3); ctx.quadraticCurveTo(0, -s * 0.2, s * 0.32, -s * 0.32); ctx.stroke();
    ctx.fillStyle = '#f4ead0'; ctx.beginPath(); ctx.moveTo(s * 0.32, -s * 0.32); ctx.lineTo(s * 0.18, -s * 0.3); ctx.lineTo(s * 0.3, -s * 0.16); ctx.closePath(); ctx.fill();
  } else if (id === 'compass') {
    ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.arc(0, 0, s * 0.36, 0, 7); ctx.fill();
    ctx.fillStyle = '#f4ead0'; ctx.beginPath(); ctx.arc(0, 0, s * 0.27, 0, 7); ctx.fill();
    ctx.strokeStyle = '#8a2f23'; ctx.lineWidth = s * 0.06;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 0.16, -s * 0.18); ctx.stroke();
  } else if (id === 'sextant') {
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.arc(0, s * 0.1, s * 0.3, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, s * 0.1); ctx.lineTo(s * 0.22, -s * 0.12); ctx.stroke();
  } else if (id === 'key') {
    ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.arc(-s * 0.14, 0, s * 0.16, 0, 7); ctx.fill();
    ctx.fillRect(s * 0.02, -s * 0.05, s * 0.42, s * 0.1);
    ctx.fillRect(s * 0.3, s * 0.05, s * 0.07, s * 0.14); ctx.fillRect(s * 0.4, s * 0.05, s * 0.07, s * 0.14);
  } else if (id === 'chart') {
    ctx.fillStyle = '#d9c48f'; rr(ctx, -s * 0.36, -s * 0.22, s * 0.72, s * 0.44, 5); ctx.fill();
    ctx.fillStyle = '#3d3126';
    ctx.beginPath(); ctx.arc(-s * 0.12, -s * 0.04, s * 0.04, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(s * 0.12, s * 0.06, s * 0.04, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(s * 0.02, -s * 0.12, s * 0.04, 0, 7); ctx.fill();
  }
  ctx.restore();
}

function drawHotspotLabel(ctx, hs, hover) {
  const pad = 8, fs = 15;
  ctx.font = `bold ${fs}px Georgia`;
  const w = ctx.measureText(hs.label).width + pad * 2;
  const x = hs.x - w / 2, y = hs.y - hs.r - 34 + (hs.labelDy || 0);
  ctx.fillStyle = hover ? 'rgba(255,220,120,0.95)' : 'rgba(10,30,38,0.82)';
  rr(ctx, x, y, w, 26, 13); ctx.fill();
  ctx.strokeStyle = hover ? '#8a6d1f' : 'rgba(255,220,120,0.55)';
  ctx.lineWidth = 1.5; rr(ctx, x, y, w, 26, 13); ctx.stroke();
  ctx.fillStyle = hover ? '#3d2f10' : '#f4ead0';
  ctx.fillText(hs.label, x + pad, y + 18);
  // Pulsing dot at the hotspot.
  const p = 0.55 + 0.35 * Math.sin(Date.now() / 450);
  ctx.fillStyle = hover ? '#ffe066' : `rgba(255,224,102,${p})`;
  ctx.beginPath(); ctx.arc(hs.x, hs.y, hover ? 7 : 5, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,224,102,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(hs.x, hs.y, 12 + 4 * Math.sin(Date.now() / 450), 0, 7); ctx.stroke();
}

// Full frame. state comes from the engine; flags is state.flags.
function drawScene(ctx, state, t) {
  const flags = state.flags;
  // Room.
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  g.addColorStop(0, '#0e2a33'); g.addColorStop(0.7, '#14384a'); g.addColorStop(1, '#1d4a5c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, FLOOR_Y);
  // Warm lamp glow (top-left).
  const glow = ctx.createRadialGradient(180, 60, 10, 180, 60, 420);
  glow.addColorStop(0, 'rgba(255,205,110,0.30)'); glow.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, FLOOR_Y);
  // Hanging lamp.
  ctx.strokeStyle = '#3d2f10'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(180, 0); ctx.lineTo(180, 46); ctx.stroke();
  ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.moveTo(150, 46); ctx.lineTo(210, 46); ctx.lineTo(196, 78); ctx.lineTo(164, 78); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(180, 62, 9, 0, 7); ctx.fill();
  // Floor + rug.
  ctx.fillStyle = '#5a3d1e'; ctx.fillRect(0, FLOOR_Y, W, H - STRIP_Y);
  ctx.fillStyle = '#7a3b2e'; rr(ctx, 380, 612, 520, 66, 10); ctx.fill();
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; rr(ctx, 396, 620, 488, 50, 8); ctx.stroke();
  // Room dressing.
  drawWallMap(ctx, flags, state.hover === 'map');
  drawWindow(ctx, flags, state.hover === 'window');
  drawDesk(ctx, flags, state.hover === 'desk');
  drawShelf(ctx, flags, state.hover === 'shelf');
  drawChest(ctx, flags, state.hover === 'chest');
  drawCat(ctx, flags, state.hover === 'cat');
  drawIlya(ctx, 700, 560, Math.sin(t / 900) * 1.2);
  drawNadia(ctx, state.px, 592, state.walking, t);
  // Hotspot labels (only the ones that still matter; chest/cat stay).
  for (const hs of HOTSPOTS) {
    if (hs.id === 'shelf' && flags.compassTaken && flags.sextantTaken) continue;
    drawHotspotLabel(ctx, hs, state.hover === hs.id);
  }
  // Inventory strip.
  ctx.fillStyle = '#0a1e26'; ctx.fillRect(0, STRIP_Y, W, H - STRIP_Y);
  ctx.fillStyle = '#c9a227'; ctx.fillRect(0, STRIP_Y, W, 3);
  ctx.fillStyle = '#f4ead0'; ctx.font = 'bold 17px Georgia';
  ctx.fillText('Satchel — click an item, then click where it belongs', 24, STRIP_Y + 34);
  ctx.fillStyle = '#9fb8c4'; ctx.font = '15px Georgia';
  ctx.fillText(`${state.puzzlesDone}/3 puzzles  ·  ${state.combosUsed.size} discoveries`, 24, STRIP_Y + 62);
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'italic 15px Georgia';
  ctx.fillText(state.caption || 'Nadia the apprentice  ·  Ilya remembers everything', 24, STRIP_Y + 88);
  state.inventory.forEach((id, i) => {
    const x = 700 + i * 96, y = STRIP_Y + 58;
    const sel = state.selected === id;
    ctx.fillStyle = sel ? 'rgba(255,220,120,0.25)' : 'rgba(255,255,255,0.07)';
    rr(ctx, x - 44, y - 44, 88, 88, 10); ctx.fill();
    ctx.strokeStyle = sel ? '#ffe066' : 'rgba(255,255,255,0.25)';
    ctx.lineWidth = sel ? 3 : 1.5; rr(ctx, x - 44, y - 44, 88, 88, 10); ctx.stroke();
    drawItemIcon(ctx, id, x, y - 8, 52);
    ctx.fillStyle = sel ? '#ffe066' : '#f4ead0'; ctx.font = '13px Georgia';
    ctx.textAlign = 'center'; ctx.fillText(ITEMS[id].name, x, y + 36); ctx.textAlign = 'left';
  });
  // Dialogue bar — top panel, clear of the characters, cat, chest and desk,
  // so the whole room stays visible while a line is on screen.
  if (state.dialogue) {
    const d = state.dialogue;
    ctx.fillStyle = 'rgba(10,24,32,0.92)'; rr(ctx, 60, 8, 880, 96, 12); ctx.fill();
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; rr(ctx, 60, 8, 880, 96, 12); ctx.stroke();
    ctx.fillStyle = '#ffe066'; ctx.font = 'bold 16px Georgia';
    ctx.fillText(d.speaker, 84, 32);
    ctx.fillStyle = '#9fb8c4'; ctx.font = 'italic 13px Georgia';
    ctx.textAlign = 'right'; ctx.fillText('click to continue', 916, 32); ctx.textAlign = 'left';
    ctx.fillStyle = '#f4ead0'; ctx.font = '17px Georgia';
    wrapText(ctx, d.shown, 84, 58, 832, 24);
  }
  // Win overlay.
  if (state.won) {
    ctx.fillStyle = 'rgba(6,18,24,0.82)'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#e8d5a8'; rr(ctx, 290, 170, 700, 330, 14); ctx.fill();
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3; rr(ctx, 290, 170, 700, 330, 14); ctx.stroke();
    ctx.fillStyle = '#8a2f23'; ctx.font = 'bold 40px Georgia'; ctx.textAlign = 'center';
    ctx.fillText(WIN_TITLE, 640, 240);
    ctx.fillStyle = '#3d3126'; ctx.font = '20px Georgia'; ctx.textAlign = 'left';
    wrapText(ctx, WIN_LINE, 640, 290, 620, 30, true);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#3d3126'; ctx.font = 'bold 19px Georgia';
    const mins = Math.floor(state.elapsed / 60), secs = Math.floor(state.elapsed % 60);
    ctx.fillText(`Puzzles 3/3  ·  Discoveries ${state.combosUsed.size}  ·  ${mins}:${String(secs).padStart(2, '0')}`, 640, 420);
    ctx.fillStyle = '#2e5a4a'; ctx.font = 'italic 18px Georgia';
    ctx.fillText('The map is finished. The island is home. — click to play again', 640, 462);
    ctx.textAlign = 'left';
  }
}

function wrapText(ctx, text, x, y, maxW, lh, center) {
  const words = text.split(' ');
  let line = '', yy = y;
  const draw = (s) => { if (center) { const w = ctx.measureText(s).width; ctx.fillText(s, x - w / 2, yy); } else ctx.fillText(s, x, yy); };
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { draw(line); line = w; yy += lh; }
    else line = test;
  }
  draw(line);
}
