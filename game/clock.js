// clock.js — the giant tower clock, the gear cluster, the pendulum.
// The clock is the focal point: stopped at 11:58 by night, glowing gold
// and striking twelve at dawn.

const CLOCK_CX = 640;
const CLOCK_CY = 235;
const CLOCK_R = 145;

function drawClock(ctx, t) {
  // brass rim
  ctx.save();
  ctx.fillStyle = S.won ? '#f2c14e' : '#8a6a2a';
  ctx.beginPath();
  ctx.arc(CLOCK_CX, CLOCK_CY, CLOCK_R + 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = S.won ? '#7a5a1a' : '#5e4a1a';
  ctx.beginPath();
  ctx.arc(CLOCK_CX, CLOCK_CY, CLOCK_R + 4, 0, Math.PI * 2);
  ctx.fill();
  // face: cream by night, glowing gold at dawn
  const face = ctx.createRadialGradient(CLOCK_CX - 40, CLOCK_CY - 50, 20, CLOCK_CX, CLOCK_CY, CLOCK_R);
  if (S.won) {
    face.addColorStop(0, '#fff6d8');
    face.addColorStop(1, '#f2c14e');
  } else if (S.oiled) {
    face.addColorStop(0, '#f7ecd0');
    face.addColorStop(1, '#d9c08a');
  } else {
    face.addColorStop(0, '#efe6c8');
    face.addColorStop(1, '#cbb98d');
  }
  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.arc(CLOCK_CX, CLOCK_CY, CLOCK_R, 0, Math.PI * 2);
  ctx.fill();

  // Roman numerals
  ctx.fillStyle = '#2a2118';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const romans = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(romans[i], CLOCK_CX + Math.cos(a) * (CLOCK_R - 32), CLOCK_CY + Math.sin(a) * (CLOCK_R - 32));
  }
  // tick marks
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = 2;
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const r1 = CLOCK_R - 10, r2 = CLOCK_R - (i % 5 === 0 ? 20 : 15);
    ctx.beginPath();
    ctx.moveTo(CLOCK_CX + Math.cos(a) * r1, CLOCK_CY + Math.sin(a) * r1);
    ctx.lineTo(CLOCK_CX + Math.cos(a) * r2, CLOCK_CY + Math.sin(a) * r2);
    ctx.stroke();
  }

  // hands: hour near XII, minute at 58 (stopped) — 12:00 once wound
  const minAngle = ((S.wound ? 0 : S.minutePos) / 60) * Math.PI * 2 - Math.PI / 2;
  const hourAngle = ((S.wound ? 0 : 11.97) / 12) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#1c150e';
  ctx.lineCap = 'round';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(CLOCK_CX, CLOCK_CY);
  ctx.lineTo(CLOCK_CX + Math.cos(hourAngle) * 78, CLOCK_CY + Math.sin(hourAngle) * 78);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(CLOCK_CX, CLOCK_CY);
  ctx.lineTo(CLOCK_CX + Math.cos(minAngle) * 112, CLOCK_CY + Math.sin(minAngle) * 112);
  ctx.stroke();
  // second hand sweeps once the clock runs
  if (S.wound) {
    const sec = (t / 1000) % 60;
    const sa = (sec / 60) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = '#b03030';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(CLOCK_CX, CLOCK_CY);
    ctx.lineTo(CLOCK_CX + Math.cos(sa) * 118, CLOCK_CY + Math.sin(sa) * 118);
    ctx.stroke();
  }
  // centre pin
  ctx.fillStyle = '#1c150e';
  ctx.beginPath();
  ctx.arc(CLOCK_CX, CLOCK_CY, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.arc(CLOCK_CX, CLOCK_CY, 4, 0, Math.PI * 2);
  ctx.fill();

  // dawn glow ring once the clock strikes
  if (S.won) {
    ctx.strokeStyle = 'rgba(255, 230, 150, 0.9)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(CLOCK_CX, CLOCK_CY, CLOCK_R + 20, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // long case below the face, with the pendulum inside
  ctx.save();
  ctx.fillStyle = S.won ? '#6b4a1e' : '#241a12';
  ctx.fillRect(570, 380, 140, 230);
  ctx.strokeStyle = S.won ? '#e8c55a' : '#8a6a3a';
  ctx.lineWidth = 3;
  ctx.strokeRect(570, 380, 140, 230);
  ctx.fillStyle = S.won ? '#ffe9a8' : '#0d1330';
  ctx.fillRect(590, 400, 100, 190);
  drawPendulum(ctx, t);
  ctx.restore();
}

function drawPendulum(ctx, t) {
  // swings only once wound; still by night
  let angle = 0;
  if (S.wound) angle = Math.sin(t / 450) * 0.28;
  const px = 640, py = 410;
  const len = 150;
  const bx = px + Math.sin(angle) * len;
  const by = py + Math.cos(angle) * len;
  ctx.strokeStyle = '#e8c55a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.lineTo(bx, by);
  ctx.stroke();
  ctx.fillStyle = S.won ? '#ffe9a8' : '#c9a227';
  ctx.beginPath();
  ctx.arc(bx, by, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a5a1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(bx, by, 22, 0, Math.PI * 2);
  ctx.stroke();
}

function drawGears(ctx, t) {
  // two brass gears on the wall, left of the clock case; they turn once oiled
  if (S.oiled) S.gearAngle += 0.02;
  const gears = [
    { x: 470, y: 480, r: 55, teeth: 10, phase: 0 },
    { x: 552, y: 520, r: 38, teeth: 8, phase: 0.4 },
  ];
  for (const g of gears) {
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.rotate(S.gearAngle * (g.r > 45 ? 1 : -1.4) + g.phase);
    ctx.fillStyle = S.oiled ? '#e8c55a' : '#6a5a30';
    for (let i = 0; i < g.teeth; i++) {
      const a = (i / g.teeth) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (g.r - 6), Math.sin(a) * (g.r - 6));
      ctx.lineTo(Math.cos(a) * (g.r + 8), Math.sin(a) * (g.r + 8));
      ctx.lineWidth = 9;
      ctx.strokeStyle = S.oiled ? '#e8c55a' : '#6a5a30';
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, g.r - 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = S.won ? '#ffe9a8' : '#2a2118';
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // seized look before oiling: dust motes over the gears
  if (!S.oiled) {
    ctx.fillStyle = 'rgba(180, 170, 140, 0.5)';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('seized with dust', 510, 570);
  }
}
