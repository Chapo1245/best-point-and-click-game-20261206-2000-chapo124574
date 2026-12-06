// scene.js — one job: paint the cottage scene (walls, window, sea, lighthouse
// beam, fireplace, furniture) and name the six visible hotspots. Everything is
// drawn with canvas gradients and shapes — no image files, no network.
const HOTSPOTS = [
  { id: 'window',    label: 'Window — the sea',  x: 430, y: 92,  w: 420, h: 238 },
  { id: 'fireplace', label: 'Fireplace',         x: 66,  y: 196, w: 186, h: 284 },
  { id: 'lamp',      label: 'Brass Lamp',       x: 566, y: 372, w: 150, h: 96 },
  { id: 'drawer',    label: 'Drawer',            x: 758, y: 372, w: 140, h: 148 },
  { id: 'bookshelf', label: 'Bookshelf',         x: 946, y: 186, w: 176, h: 334 },
  { id: 'door',      label: 'Lamp-room Door',   x: 1148, y: 206, w: 108, h: 314 },
];

// seeded pseudo-random so the painted grain is identical on every load
function seededRand(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function drawScene(ctx, t) {
  drawWalls(ctx);
  drawWindow(ctx, t);
  drawFireplace(ctx, t);
  drawRug(ctx);
  drawTableAndLamp(ctx, t);
  drawDresser(ctx);
  drawBookshelf(ctx);
  drawDoor(ctx);
  drawHotspotChips(ctx, t);
}

function drawWalls(ctx) {
  // warm wooden wall, dusk-lit
  const g = ctx.createLinearGradient(0, 46, 0, 560);
  g.addColorStop(0, '#4a3220');
  g.addColorStop(0.55, '#5d4128');
  g.addColorStop(1, '#3c2a18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 46, 1280, 514);
  // plank lines
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 110; y < 560; y += 64) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  // wooden floor
  const fg = ctx.createLinearGradient(0, 470, 0, 560);
  fg.addColorStop(0, '#6b4a2c');
  fg.addColorStop(1, '#4a3018');
  ctx.fillStyle = fg;
  ctx.fillRect(0, 470, 1280, 90);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  for (let x = 40; x < 1280; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x - 24, 560); ctx.stroke();
  }
  // painted grain speckle (deterministic)
  const rnd = seededRand(20261207);
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  for (let i = 0; i < 260; i++) ctx.fillRect(rnd() * 1280, 46 + rnd() * 514, 3, 2);
}

function drawWindow(ctx, t) {
  const lit = GameState.lampLit;
  // arched window frame
  ctx.save();
  ctx.fillStyle = '#2a1c10';
  ctx.beginPath();
  ctx.moveTo(430, 330); ctx.lineTo(430, 170);
  ctx.quadraticCurveTo(640, 60, 850, 170);
  ctx.lineTo(850, 330); ctx.closePath(); ctx.fill();
  // sea + sky inside the arch
  ctx.beginPath();
  ctx.moveTo(444, 326); ctx.lineTo(444, 172);
  ctx.quadraticCurveTo(640, 78, 836, 172);
  ctx.lineTo(836, 326); ctx.closePath();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, 80, 0, 330);
  sky.addColorStop(0, lit ? '#2c3a5e' : '#141a30');
  sky.addColorStop(0.6, lit ? '#3d4a6e' : '#1d2440');
  sky.addColorStop(1, '#0d1526');
  ctx.fillStyle = sky;
  ctx.fillRect(430, 70, 420, 260);
  // stars
  const rnd = seededRand(77);
  ctx.fillStyle = 'rgba(255,255,220,0.85)';
  for (let i = 0; i < 26; i++) ctx.fillRect(444 + rnd() * 390, 90 + rnd() * 110, 2, 2);
  // moon
  ctx.fillStyle = '#f2ead0';
  ctx.beginPath(); ctx.arc(790, 120, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(242,234,208,0.25)';
  ctx.beginPath(); ctx.arc(790, 120, 30, 0, Math.PI * 2); ctx.fill();
  // sea
  const sea = ctx.createLinearGradient(0, 220, 0, 330);
  sea.addColorStop(0, lit ? '#1d3a55' : '#0e1c30');
  sea.addColorStop(1, '#081222');
  ctx.fillStyle = sea;
  ctx.fillRect(430, 220, 420, 110);
  ctx.strokeStyle = 'rgba(180,210,240,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const y = 238 + i * 22;
    ctx.beginPath();
    for (let x = 444; x <= 836; x += 14) {
      const yy = y + Math.sin(x / 46 + t / 900 + i * 2) * 3;
      x === 444 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // lighthouse on the rocks + sweeping beam
  ctx.fillStyle = '#0a0f1e';
  ctx.beginPath(); ctx.moveTo(520, 330); ctx.lineTo(560, 250); ctx.lineTo(600, 330); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8ddc0';
  ctx.fillRect(556, 196, 12, 56);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(556, 212, 12, 10);
  ctx.fillStyle = '#e8ddc0';
  ctx.beginPath(); ctx.arc(562, 192, 8, 0, Math.PI * 2); ctx.fill();
  const beamAngle = -0.5 + Math.sin(t / 2600) * 0.55; // slow sweep
  const beamAlpha = lit ? 0.5 : 0.16;
  ctx.save();
  ctx.translate(562, 192);
  ctx.rotate(beamAngle);
  const beam = ctx.createLinearGradient(0, 0, 300, 0);
  beam.addColorStop(0, `rgba(255, 230, 150, ${beamAlpha})`);
  beam.addColorStop(1, 'rgba(255, 230, 150, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(300, -42); ctx.lineTo(300, 42); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
  ctx.restore();
  // ship silhouette (answers when signaled)
  ctx.fillStyle = '#05080f';
  ctx.beginPath();
  ctx.moveTo(700, 300); ctx.lineTo(770, 300); ctx.lineTo(760, 318); ctx.lineTo(712, 318); ctx.closePath(); ctx.fill();
  ctx.fillRect(728, 272, 5, 30);
  if (GameState.shipSignaled) {
    // three answering flashes from the ship
    ctx.fillStyle = '#ffe98a';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(716 + i * 18, 262, 4, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
  // window crossbars + sill
  ctx.strokeStyle = '#2a1c10';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(640, 78); ctx.lineTo(640, 330); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(430, 210); ctx.lineTo(850, 210); ctx.stroke();
  ctx.fillStyle = '#3a2812';
  ctx.fillRect(414, 326, 452, 16);
}

function drawFireplace(ctx, t) {
  ctx.fillStyle = '#5a5148';
  ctx.fillRect(66, 196, 186, 284);
  ctx.fillStyle = '#3d3630';
  ctx.fillRect(82, 212, 154, 252);
  // fire glow
  const flick = 0.55 + Math.sin(t / 130) * 0.12 + Math.sin(t / 47) * 0.08;
  const glow = ctx.createRadialGradient(159, 400, 8, 159, 400, 120);
  glow.addColorStop(0, `rgba(255, 150, 40, ${0.5 * flick})`);
  glow.addColorStop(1, 'rgba(255, 150, 40, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(40, 280, 240, 200);
  // logs + flames
  ctx.fillStyle = '#4a2c12';
  ctx.fillRect(120, 430, 80, 14);
  ctx.fillRect(128, 416, 64, 12);
  ctx.fillStyle = `rgba(255, ${140 + Math.floor(40 * flick)}, 30, 0.95)`;
  ctx.beginPath();
  ctx.moveTo(130, 420);
  ctx.quadraticCurveTo(150, 380 - flick * 22, 159, 396);
  ctx.quadraticCurveTo(168, 372 - flick * 26, 188, 420);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.moveTo(142, 420);
  ctx.quadraticCurveTo(152, 396 - flick * 14, 159, 406);
  ctx.quadraticCurveTo(166, 392 - flick * 16, 176, 420);
  ctx.closePath(); ctx.fill();
  // mantel + kettle
  ctx.fillStyle = '#2a1c10';
  ctx.fillRect(58, 186, 202, 14);
  ctx.fillStyle = '#8a7a5a';
  ctx.beginPath(); ctx.arc(120, 178, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(112, 160, 16, 18);
}

function drawRug(ctx) {
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath(); ctx.ellipse(640, 528, 260, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d8a24a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, 528, 230, 20, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(640, 528, 150, 12, 0, 0, Math.PI * 2); ctx.stroke();
}

function drawTableAndLamp(ctx, t) {
  // round table under the window
  ctx.fillStyle = '#4a3018';
  ctx.beginPath(); ctx.ellipse(641, 470, 110, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5d3d20';
  ctx.fillRect(628, 470, 26, 60);
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(600, 528, 82, 10);
  // brass lamp
  const lit = GameState.lampLit;
  const filled = GameState.lampFilled;
  if (lit) {
    const glow = ctx.createRadialGradient(641, 420, 6, 641, 420, 150);
    glow.addColorStop(0, 'rgba(255, 210, 110, 0.55)');
    glow.addColorStop(1, 'rgba(255, 210, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(480, 260, 320, 320);
  }
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(628, 452, 26, 12); // base
  ctx.fillStyle = '#c9a13a';
  ctx.beginPath(); ctx.ellipse(641, 440, 26, 16, 0, 0, Math.PI * 2); ctx.fill(); // tank
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(636, 408, 10, 34); // stem
  ctx.fillStyle = lit ? '#ffe98a' : (filled ? '#7a8a9a' : '#5a6a7a');
  ctx.beginPath(); ctx.ellipse(641, 400, 16, 20, 0, 0, Math.PI * 2); ctx.fill(); // glass
  if (lit) {
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath(); ctx.ellipse(641, 404, 7, 12, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#c9a13a';
  ctx.beginPath(); ctx.moveTo(628, 392); ctx.lineTo(654, 392); ctx.lineTo(641, 378); ctx.closePath(); ctx.fill(); // cap
}

function drawDresser(ctx) {
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(758, 372, 140, 148);
  ctx.fillStyle = '#5d3d20';
  ctx.fillRect(766, 380, 124, 60);
  ctx.fillRect(766, 448, 124, 64);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(766, 380, 124, 60);
  ctx.strokeRect(766, 448, 124, 64);
  ctx.fillStyle = '#d8a24a';
  ctx.beginPath(); ctx.arc(828, 410, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(828, 480, 6, 0, Math.PI * 2); ctx.fill();
  // drawer open state shows the mirror + fish being found
  if (GameState.mirrorTaken) {
    ctx.fillStyle = '#3a2812';
    ctx.fillRect(766, 380, 124, 60);
    ctx.fillStyle = '#f5ead2';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('empty', 828, 416);
  }
  // candle on the dresser
  ctx.fillStyle = '#f5ead2';
  ctx.fillRect(772, 352, 10, 20);
  ctx.fillStyle = '#ffb347';
  ctx.beginPath(); ctx.ellipse(777, 348, 4, 7, 0, 0, Math.PI * 2); ctx.fill();
}

function drawBookshelf(ctx) {
  ctx.fillStyle = '#3a2812';
  ctx.fillRect(946, 186, 176, 334);
  const colors = ['#7a2e2e', '#2e5a7a', '#5a7a2e', '#7a5a2e', '#4a2e5a', '#8a3a3a'];
  const rnd = seededRand(4242);
  for (let shelf = 0; shelf < 4; shelf++) {
    const y = 200 + shelf * 82;
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = colors[Math.floor(rnd() * colors.length)];
      const bw = 12 + rnd() * 6;
      ctx.fillRect(956 + i * 18, y + 34 - (26 + rnd() * 18), bw, 26 + rnd() * 18);
    }
    ctx.fillStyle = '#2a1c10';
    ctx.fillRect(946, y + 62, 176, 8);
  }
  // the keeper's logbook, glowing slightly when unread
  ctx.fillStyle = GameState.logbookRead ? '#8a6a2a' : '#d8a24a';
  ctx.fillRect(1000, 300, 34, 44);
  ctx.fillStyle = '#f5ead2';
  ctx.fillRect(1004, 304, 26, 36);
}

function drawDoor(ctx) {
  const open = GameState.doorUnlocked;
  ctx.fillStyle = '#2a1c10';
  ctx.fillRect(1140, 198, 124, 322);
  ctx.fillStyle = open ? '#0d1526' : '#5d3d20';
  ctx.fillRect(1148, 206, 108, 314);
  if (!open) {
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(1202, 206); ctx.lineTo(1202, 520); ctx.stroke();
    ctx.fillStyle = '#d8a24a';
    ctx.beginPath(); ctx.arc(1192, 368, 7, 0, Math.PI * 2); ctx.fill();
    // keyhole
    ctx.fillStyle = '#1a1208';
    ctx.beginPath(); ctx.arc(1192, 392, 4, 0, Math.PI * 2); ctx.fill();
  } else {
    // stairs going up into the dark lamp room, faint light from above
    ctx.fillStyle = '#1d2a44';
    for (let i = 0; i < 5; i++) ctx.fillRect(1156, 480 - i * 44, 92 - i * 8, 12);
    ctx.fillStyle = 'rgba(255, 230, 150, 0.25)';
    ctx.fillRect(1156, 206, 92, 30);
  }
}

function drawHotspotChips(ctx, t) {
  const pulse = 0.6 + Math.sin(t / 400) * 0.25;
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const h of HOTSPOTS) {
    const cx = h.x + h.w / 2;
    const cy = h.y - 14;
    // pulsing ring on the hotspot itself
    ctx.strokeStyle = `rgba(255, 217, 138, ${pulse})`;
    ctx.lineWidth = 2.5;
    roundRect(ctx, h.x, h.y, h.w, h.h, 10);
    ctx.stroke();
    // label chip above the hotspot
    const w = ctx.measureText(h.label).width + 22;
    ctx.fillStyle = 'rgba(12, 10, 24, 0.85)';
    roundRect(ctx, cx - w / 2, cy - 13, w, 26, 13);
    ctx.fill();
    ctx.strokeStyle = '#d8a24a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#ffd98a';
    ctx.fillText('✦ ' + h.label, cx, cy);
  }
  ctx.restore();
}
