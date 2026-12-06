// characters.js — one job: draw the three characters (Mira the player, old
// Bram, Pip the cat) and animate Mira's walk. Silhouettes read at a glance:
// red coat, grey beard, orange cat.
const Characters = {
  // Bram stands by the fireplace; Pip naps on the rug until fed.
  bram: { x: 300, y: 430 },
  pip: { x: 480, y: 540 },
};

function drawCharacters(ctx, t) {
  drawBram(ctx, t);
  drawPip(ctx, t);
  drawMira(ctx, t);
}

// --- Mira: the player, red hooded coat, walks to what you click -----------
function drawMira(ctx, t) {
  const s = GameState;
  const bob = s.walking ? Math.abs(Math.sin(t / 90)) * 4 : 0;
  const x = s.playerX;
  const y = s.playerY - bob;
  ctx.save();
  ctx.translate(x, y);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 4, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
  // legs
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 7;
  const step = s.walking ? Math.sin(t / 90) * 8 : 0;
  ctx.beginPath(); ctx.moveTo(-6, -34); ctx.lineTo(-6 + step, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -34); ctx.lineTo(6 - step, 0); ctx.stroke();
  // red coat (the silhouette that reads)
  ctx.fillStyle = '#a83232';
  ctx.beginPath();
  ctx.moveTo(-20, -30); ctx.lineTo(-14, -78); ctx.lineTo(14, -78); ctx.lineTo(20, -30);
  ctx.closePath(); ctx.fill();
  // coat trim
  ctx.strokeStyle = '#d8a24a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-20, -30); ctx.lineTo(20, -30); ctx.stroke();
  // arms
  ctx.strokeStyle = '#a83232';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-13, -70); ctx.lineTo(-22, -44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(13, -70); ctx.lineTo(22, -44); ctx.stroke();
  // hood + face
  ctx.fillStyle = '#a83232';
  ctx.beginPath(); ctx.arc(0, -88, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath(); ctx.arc(s.facing * 4, -88, 10, 0, Math.PI * 2); ctx.fill();
  // hair + scarf
  ctx.fillStyle = '#4a2c12';
  ctx.beginPath(); ctx.arc(-2, -96, 10, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(-14, -76, 28, 6);
  // name tag
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5ead2';
  ctx.fillText('Mira', 0, -112);
  ctx.restore();
}

// --- Bram: old keeper, grey beard, blue coat, cap ---------------------------
function drawBram(ctx, t) {
  const b = Characters.bram;
  const breathe = Math.sin(t / 700) * 1.5;
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 4, 28, 7, 0, 0, Math.PI * 2); ctx.fill();
  // legs
  ctx.strokeStyle = '#2a2a3a';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-7, -36); ctx.lineTo(-7, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(7, -36); ctx.lineTo(7, 0); ctx.stroke();
  // blue coat
  ctx.fillStyle = '#2e4a6e';
  ctx.beginPath();
  ctx.moveTo(-22, -32); ctx.lineTo(-16, -84 + breathe); ctx.lineTo(16, -84 + breathe); ctx.lineTo(22, -32);
  ctx.closePath(); ctx.fill();
  // arms, one holding a pipe
  ctx.strokeStyle = '#2e4a6e';
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(-15, -76); ctx.lineTo(-24, -48); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(15, -76); ctx.lineTo(24, -52); ctx.stroke();
  ctx.strokeStyle = '#6b4a2c';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(24, -52); ctx.lineTo(32, -56); ctx.stroke();
  // head, cap, grey beard (the silhouette that reads)
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(0, -94, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.moveTo(-11, -88); ctx.lineTo(11, -88); ctx.lineTo(7, -66); ctx.lineTo(-7, -66);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a3a4a';
  ctx.beginPath(); ctx.arc(0, -102, 13, Math.PI, 0); ctx.fill();
  ctx.fillRect(-13, -104, 26, 5);
  // name tag
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5ead2';
  ctx.fillText('Bram', 0, -122);
  ctx.restore();
}

// --- Pip: orange cat on the rug ----------------------------------------------
function drawPip(ctx, t) {
  const p = Characters.pip;
  const fed = GameState.catFed;
  const purr = fed ? Math.sin(t / 120) * 2 : 0;
  ctx.save();
  ctx.translate(p.x, p.y + purr);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 2, 30, 6, 0, 0, Math.PI * 2); ctx.fill();
  // curled body
  ctx.fillStyle = '#d88a3a';
  ctx.beginPath(); ctx.ellipse(0, -10, 26, 13, 0, 0, Math.PI * 2); ctx.fill();
  // stripes
  ctx.strokeStyle = '#a8621e';
  ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(i * 9 - 4, -20); ctx.lineTo(i * 9 - 4, -12); ctx.stroke();
  }
  // head + ears
  ctx.fillStyle = '#d88a3a';
  ctx.beginPath(); ctx.arc(24, -16, 11, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(16, -24); ctx.lineTo(19, -32); ctx.lineTo(24, -25); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(26, -25); ctx.lineTo(30, -32); ctx.lineTo(33, -24); ctx.closePath(); ctx.fill();
  // eye: closed happy curve when fed, open dot when hungry
  ctx.strokeStyle = '#2a1c10';
  ctx.lineWidth = 2;
  if (fed) {
    ctx.beginPath(); ctx.arc(26, -16, 4, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  } else {
    ctx.fillStyle = '#2a1c10';
    ctx.beginPath(); ctx.arc(27, -16, 2.5, 0, Math.PI * 2); ctx.fill();
  }
  // tail, curls when fed
  ctx.strokeStyle = '#d88a3a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-24, -8);
  ctx.quadraticCurveTo(-38, -14, -34, fed ? -30 : -18);
  ctx.stroke();
  // name tag
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5ead2';
  ctx.fillText(fed ? 'Pip ♥' : 'Pip', 0, -40);
  ctx.restore();
}

// walk Mira toward her target; call the queued action when she arrives
function updateWalk(dt) {
  const s = GameState;
  if (!s.walkTarget) { s.walking = false; return; }
  const dx = s.walkTarget.x - s.playerX;
  const dy = s.walkTarget.y - s.playerY;
  const dist = Math.hypot(dx, dy);
  const speed = 0.34 * dt; // px per ms — brisk, never a wait
  if (dist <= speed) {
    s.playerX = s.walkTarget.x;
    s.playerY = s.walkTarget.y;
    const then = s.walkTarget.then;
    s.walkTarget = null;
    s.walking = false;
    if (then) then();
    return;
  }
  s.walking = true;
  s.facing = dx >= 0 ? 1 : -1;
  s.playerX += (dx / dist) * speed;
  s.playerY += (dy / dist) * speed;
}
