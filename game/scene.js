// scene.js — paints the clockmaker's workshop: wall, window, workbench,
// rug, bell arch, and the hotspot pins. The room flips from moonlit indigo
// to dawn gold when the clock strikes midnight (S.won).

function drawRoom(ctx, t) {
  // --- wall: indigo plaster by night, warm gold at dawn ---
  const wall = ctx.createLinearGradient(0, 0, 0, 640);
  if (S.won) {
    wall.addColorStop(0, '#7a5a28');
    wall.addColorStop(0.6, '#a87f3a');
    wall.addColorStop(1, '#c99a4a');
  } else {
    wall.addColorStop(0, '#161d3d');
    wall.addColorStop(0.6, '#1e2749');
    wall.addColorStop(1, '#2a3358');
  }
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 640);

  // plaster seams
  ctx.strokeStyle = S.won ? 'rgba(90,60,20,0.35)' : 'rgba(120,135,190,0.14)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 90 + i * 110);
    ctx.lineTo(W, 84 + i * 110);
    ctx.stroke();
  }

  // wainscot band
  ctx.fillStyle = S.won ? '#5e4218' : '#10152e';
  ctx.fillRect(0, 596, W, 44);
  ctx.fillStyle = S.won ? '#d9a94f' : '#3d4a7d';
  ctx.fillRect(0, 596, W, 4);

  // --- rug ---
  ctx.fillStyle = S.won ? '#7d2e2e' : '#4a1f2e';
  ctx.beginPath();
  ctx.ellipse(640, 622, 290, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = S.won ? '#e8c55a' : '#8a5a6a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 622, 250, 19, 0, 0, Math.PI * 2);
  ctx.stroke();

  drawWindow(ctx, t);
  drawBench(ctx);
  drawBellArch(ctx);

  // --- dawn light: golden wash + sunbeams when the clock strikes ---
  if (S.won) {
    const glow = ctx.createRadialGradient(640, 300, 60, 640, 300, 700);
    glow.addColorStop(0, 'rgba(255, 214, 120, 0.34)');
    glow.addColorStop(1, 'rgba(255, 214, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, 640);
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = '#ffe9a8';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(1120, 120);
      ctx.lineTo(700 + i * 170, 640);
      ctx.lineTo(780 + i * 170, 640);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawWindow(ctx, t) {
  // arched window, right side; night sky + moon, or dawn sky + sun
  const x = 1000, y = 60, w = 245, h = 370;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 90);
  ctx.quadraticCurveTo(x + w / 2, y - 60, x + w, y + 90);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.clip();
  if (S.won) {
    const sky = ctx.createLinearGradient(0, y, 0, y + h);
    sky.addColorStop(0, '#f7b733');
    sky.addColorStop(0.55, '#f9d976');
    sky.addColorStop(1, '#fde9c8');
    ctx.fillStyle = sky;
    ctx.fillRect(x, y - 60, w, h + 60);
    // rising sun
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 190, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffdf6b';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 190, 34, 0, Math.PI * 2);
    ctx.fill();
    // rooftops in gold light
    ctx.fillStyle = '#8a5a2a';
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + 300);
    ctx.lineTo(x + 70, y + 260);
    ctx.lineTo(x + 130, y + 305);
    ctx.lineTo(x + 190, y + 270);
    ctx.lineTo(x + w, y + 310);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();
    // birds
    ctx.strokeStyle = '#5e4218';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const bx = x + 40 + i * 60, by = y + 110 + (i % 2) * 40;
      ctx.beginPath();
      ctx.moveTo(bx - 10, by);
      ctx.quadraticCurveTo(bx - 4, by - 8, bx, by);
      ctx.quadraticCurveTo(bx + 4, by - 8, bx + 10, by);
      ctx.stroke();
    }
  } else {
    const sky = ctx.createLinearGradient(0, y, 0, y + h);
    sky.addColorStop(0, '#0a1030');
    sky.addColorStop(1, '#2c3a6e');
    ctx.fillStyle = sky;
    ctx.fillRect(x, y - 60, w, h + 60);
    // stars
    ctx.fillStyle = '#e8ecff';
    const stars = [[30, 40], [90, 90], [160, 50], [210, 130], [60, 160], [190, 200], [120, 220], [30, 240]];
    for (const [sx, sy] of stars) {
      ctx.beginPath();
      ctx.arc(x + sx, y + sy, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    // moon
    ctx.fillStyle = '#f4ead2';
    ctx.beginPath();
    ctx.arc(x + 165, y + 95, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9cba6';
    ctx.beginPath();
    ctx.arc(x + 152, y + 85, 7, 0, Math.PI * 2);
    ctx.arc(x + 176, y + 108, 5, 0, Math.PI * 2);
    ctx.fill();
    // sleeping rooftops
    ctx.fillStyle = '#0d1330';
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + 300);
    ctx.lineTo(x + 70, y + 260);
    ctx.lineTo(x + 130, y + 305);
    ctx.lineTo(x + 190, y + 270);
    ctx.lineTo(x + w, y + 310);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();
  }
  // mullion bars
  ctx.strokeStyle = S.won ? '#5e4218' : '#0d1330';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y - 10);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + 190);
  ctx.lineTo(x + w, y + 190);
  ctx.stroke();
  ctx.restore();

  // frame + sill
  ctx.strokeStyle = S.won ? '#4a3410' : '#0a0f28';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 90);
  ctx.quadraticCurveTo(x + w / 2, y - 60, x + w, y + 90);
  ctx.lineTo(x + w, y + h);
  ctx.stroke();
  ctx.fillStyle = S.won ? '#6b4a1e' : '#1c2447';
  ctx.fillRect(x - 12, y + h - 6, w + 24, 16);
}

function drawBench(ctx) {
  // workbench, left; drawer opens to reveal the key and the gear
  ctx.fillStyle = S.won ? '#6b4a1e' : '#2c2118';
  ctx.fillRect(30, 460, 310, 26);
  ctx.fillStyle = S.won ? '#54381a' : '#241a12';
  ctx.fillRect(48, 486, 22, 130);
  ctx.fillRect(300, 486, 22, 130);
  // drawer front
  const open = S.drawerOpen ? 26 : 0;
  ctx.fillStyle = S.won ? '#7d5a26' : '#3a2a1a';
  ctx.fillRect(90, 490, 160, 86);
  ctx.strokeStyle = S.won ? '#e8c55a' : '#8a6a3a';
  ctx.lineWidth = 2;
  ctx.strokeRect(90, 490, 160, 86);
  if (S.drawerOpen) {
    ctx.fillStyle = '#120d08';
    ctx.fillRect(90, 576, 160, open);
    if (!S.hasKey || !S.hasGear) {
      ctx.fillStyle = '#e8c55a';
      ctx.beginPath();
      ctx.arc(140, 588, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(210, 588, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // brass knob
    ctx.fillStyle = '#e8c55a';
    ctx.beginPath();
    ctx.arc(170, 533, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  // tools on the bench: hammer, screwdriver, oil rag
  ctx.strokeStyle = S.won ? '#3a2a12' : '#5a4a30';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(305, 450); ctx.lineTo(338, 440); ctx.stroke();
  ctx.fillStyle = S.won ? '#3a2a12' : '#5a4a30';
  ctx.fillRect(330, 428, 20, 12);
  ctx.strokeStyle = '#b03030';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(60, 452); ctx.lineTo(110, 452); ctx.stroke();
}

function drawBellArch(ctx) {
  // small arched bell niche above the rope, right of the clock
  ctx.fillStyle = S.won ? '#5e4218' : '#141a33';
  ctx.beginPath();
  ctx.moveTo(898, 140);
  ctx.lineTo(898, 92);
  ctx.quadraticCurveTo(933, 52, 968, 92);
  ctx.lineTo(968, 140);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = S.won ? '#e8c55a' : '#3d4a7d';
  ctx.lineWidth = 3;
  ctx.stroke();
  // the bell itself
  ctx.fillStyle = S.bellFixed ? '#e8c55a' : '#8a7a4a';
  ctx.beginPath();
  ctx.moveTo(918, 132);
  ctx.quadraticCurveTo(918, 96, 933, 92);
  ctx.quadraticCurveTo(948, 96, 948, 132);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = S.bellFixed ? '#c9a227' : '#6a5a30';
  ctx.beginPath();
  ctx.arc(933, 134, 5, 0, Math.PI * 2);
  ctx.fill();
  // rope
  ctx.strokeStyle = '#d9cba6';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(933, 138);
  ctx.lineTo(933, 300);
  ctx.stroke();
  ctx.fillStyle = '#d9cba6';
  ctx.beginPath();
  ctx.arc(933, 312, 8, 0, Math.PI * 2);
  ctx.fill();
}

// --- hotspot pins: numbered gold dots + short labels, always visible ---
function drawPins(ctx) {
  ctx.save();
  ctx.font = 'bold 12px Georgia, serif';
  HOTSPOTS.forEach((h, i) => {
    const px = h.x + h.w / 2;
    const py = h.y - 14;
    const label = h.label;
    const tw = ctx.measureText(label).width;
    // label pill
    ctx.fillStyle = 'rgba(12, 16, 38, 0.88)';
    roundRect(ctx, px + 12, py - 11, tw + 16, 22, 9);
    ctx.fill();
    ctx.fillStyle = '#f2c14e';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, px + 20, py + 1);
    // numbered pin
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(px, py, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#141a33';
    ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), px, py + 1);
  });
  ctx.restore();
}
