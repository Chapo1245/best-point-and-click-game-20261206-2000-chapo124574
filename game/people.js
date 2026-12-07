// people.js — the three characters, painted as readable silhouettes:
// Theo the apprentice (teal), Master Anselm (burgundy, white beard),
// and Tick the brass sparrow on the windowsill.

function drawTheo(ctx, t) {
  const x = 285, base = 620;
  ctx.save();
  // coat
  ctx.fillStyle = '#1f6f6b';
  ctx.beginPath();
  ctx.moveTo(x - 34, base);
  ctx.lineTo(x - 26, 500);
  ctx.quadraticCurveTo(x, 486, x + 26, 500);
  ctx.lineTo(x + 34, base);
  ctx.closePath();
  ctx.fill();
  // coat trim + buttons
  ctx.strokeStyle = '#e8c55a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, 505);
  ctx.lineTo(x, base - 8);
  ctx.stroke();
  ctx.fillStyle = '#e8c55a';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x, 530 + i * 26, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // head + cap
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, 462, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#155e5a';
  ctx.beginPath();
  ctx.arc(x, 452, 25, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 25, 446, 50, 8);
  // eyes
  ctx.fillStyle = '#141a33';
  ctx.beginPath();
  ctx.arc(x + 8, 462, 3, 0, Math.PI * 2);
  ctx.fill();
  // arm reaching toward the clock
  ctx.strokeStyle = '#1f6f6b';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 24, 520);
  ctx.lineTo(x + 62, 490);
  ctx.stroke();
  // boots
  ctx.fillStyle = '#241a12';
  ctx.fillRect(x - 32, base - 12, 26, 12);
  ctx.fillRect(x + 6, base - 12, 26, 12);
  ctx.restore();
}

function drawAnselm(ctx, t) {
  const x = 845, base = 620;
  ctx.save();
  // robe
  ctx.fillStyle = '#6e2434';
  ctx.beginPath();
  ctx.moveTo(x - 36, base);
  ctx.lineTo(x - 28, 498);
  ctx.quadraticCurveTo(x, 484, x + 28, 498);
  ctx.lineTo(x + 36, base);
  ctx.closePath();
  ctx.fill();
  // robe sash
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(x - 30, 540, 60, 8);
  // white beard
  ctx.fillStyle = '#f4f0e0';
  ctx.beginPath();
  ctx.moveTo(x - 16, 470);
  ctx.quadraticCurveTo(x, 540, x + 16, 470);
  ctx.quadraticCurveTo(x, 490, x - 16, 470);
  ctx.closePath();
  ctx.fill();
  // head
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, 452, 24, 0, Math.PI * 2);
  ctx.fill();
  // beard covers the lower face
  ctx.fillStyle = '#f4f0e0';
  ctx.beginPath();
  ctx.arc(x, 468, 20, 0, Math.PI);
  ctx.fill();
  // bushy eyebrows + eyes
  ctx.fillStyle = '#f4f0e0';
  ctx.fillRect(x - 16, 442, 14, 5);
  ctx.fillRect(x + 2, 442, 14, 5);
  ctx.fillStyle = '#141a33';
  ctx.beginPath();
  ctx.arc(x - 8, 452, 3, 0, Math.PI * 2);
  ctx.arc(x + 8, 452, 3, 0, Math.PI * 2);
  ctx.fill();
  // pointed hat
  ctx.fillStyle = '#6e2434';
  ctx.beginPath();
  ctx.moveTo(x - 26, 436);
  ctx.quadraticCurveTo(x, 396, x + 26, 436);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(x, 400, 4, 0, Math.PI * 2);
  ctx.fill();
  // staff in hand
  ctx.strokeStyle = '#5a3a1a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + 34, 620);
  ctx.lineTo(x + 40, 470);
  ctx.stroke();
  ctx.fillStyle = '#e8c55a';
  ctx.beginPath();
  ctx.arc(x + 40, 462, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTick(ctx, t) {
  const x = 1090, y = 408;
  ctx.save();
  // little brass sparrow on the windowsill
  ctx.fillStyle = S.tickState === 2 ? '#ffe9a8' : '#c9a227';
  // body
  ctx.beginPath();
  ctx.ellipse(x, y, 20, 15, -0.3, 0, Math.PI * 2);
  ctx.fill();
  // head
  ctx.beginPath();
  ctx.arc(x + 16, y - 12, 11, 0, Math.PI * 2);
  ctx.fill();
  // beak
  ctx.fillStyle = '#b03030';
  ctx.beginPath();
  ctx.moveTo(x + 25, y - 14);
  ctx.lineTo(x + 34, y - 10);
  ctx.lineTo(x + 25, y - 8);
  ctx.closePath();
  ctx.fill();
  // eye
  ctx.fillStyle = '#141a33';
  ctx.beginPath();
  ctx.arc(x + 19, y - 14, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // wing
  ctx.strokeStyle = '#7a5a1a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(x - 2, y + 2, 12, 7, -0.4, 0, Math.PI * 2);
  ctx.stroke();
  // tail
  ctx.beginPath();
  ctx.moveTo(x - 18, y + 4);
  ctx.lineTo(x - 32, y + 14);
  ctx.lineTo(x - 16, y + 10);
  ctx.closePath();
  ctx.fill();
  // legs
  ctx.strokeStyle = '#7a5a1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 13);
  ctx.lineTo(x - 6, y + 20);
  ctx.moveTo(x + 6, y + 13);
  ctx.lineTo(x + 6, y + 20);
  ctx.stroke();
  // song notes when he sings
  if (S.tickState === 2) {
    ctx.fillStyle = '#f2c14e';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('♪', x + 30, y - 34 - Math.sin(t / 300) * 4);
    ctx.fillText('♫', x + 44, y - 22 + Math.cos(t / 300) * 3);
  }
  ctx.restore();
}
