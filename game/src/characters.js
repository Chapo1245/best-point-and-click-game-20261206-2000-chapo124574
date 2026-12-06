// characters.js — the three people of Gull Rock, drawn as flat silhouettes
// that read at a glance: Bram in blue with a grey beard, Mira in her red
// coat, and Pip the orange cat asleep on the rug.

export function drawBram(ctx, x, y) {
  // y is the floor under his feet; he stands about 178 tall.
  ctx.save();
  ctx.translate(x, y);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.30)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // blue coat
  ctx.fillStyle = '#33507e';
  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.lineTo(-20, -108);
  ctx.lineTo(20, -108);
  ctx.lineTo(26, 0);
  ctx.closePath();
  ctx.fill();
  // coat trim
  ctx.fillStyle = '#24395e';
  ctx.fillRect(-26, -14, 52, 6);
  // arms
  ctx.fillStyle = '#2c4a75';
  ctx.fillRect(-30, -102, 10, 62);
  ctx.fillRect(20, -102, 10, 62);
  // hands
  ctx.fillStyle = '#e8b98a';
  ctx.fillRect(-30, -42, 10, 12);
  ctx.fillRect(20, -42, 10, 12);
  // head
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -126, 17, 0, Math.PI * 2);
  ctx.fill();
  // grey beard
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-14, -118);
  ctx.quadraticCurveTo(0, -96, 14, -118);
  ctx.quadraticCurveTo(8, -100, 0, -100);
  ctx.quadraticCurveTo(-8, -100, -14, -118);
  ctx.fill();
  // cap
  ctx.fillStyle = '#1d2f4a';
  ctx.beginPath();
  ctx.arc(0, -134, 17, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-18, -136, 36, 5);
  // eyes
  ctx.fillStyle = '#1a1420';
  ctx.fillRect(-8, -130, 3, 3);
  ctx.fillRect(5, -130, 3, 3);
  ctx.restore();
}

export function drawMira(ctx, x, y) {
  // She stands about 112 tall; y is the floor under her feet.
  ctx.save();
  ctx.translate(x, y);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.30)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // red coat
  ctx.fillStyle = '#a33327';
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.lineTo(-15, -72);
  ctx.lineTo(15, -72);
  ctx.lineTo(20, 0);
  ctx.closePath();
  ctx.fill();
  // coat hem + collar
  ctx.fillStyle = '#7e241b';
  ctx.fillRect(-20, -8, 40, 5);
  ctx.fillStyle = '#e8dcc8';
  ctx.fillRect(-12, -74, 24, 6);
  // arms
  ctx.fillStyle = '#8e2b20';
  ctx.fillRect(-23, -68, 8, 44);
  ctx.fillRect(15, -68, 8, 44);
  // head
  ctx.fillStyle = '#eec39a';
  ctx.beginPath();
  ctx.arc(0, -86, 13, 0, Math.PI * 2);
  ctx.fill();
  // hair
  ctx.fillStyle = '#4a2c17';
  ctx.beginPath();
  ctx.arc(0, -90, 13, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-13, -90, 5, 18);
  ctx.fillRect(8, -90, 5, 18);
  // eyes
  ctx.fillStyle = '#1a1420';
  ctx.fillRect(-6, -88, 3, 3);
  ctx.fillRect(3, -88, 3, 3);
  ctx.restore();
}

export function drawPip(ctx, x, y, fed) {
  // Pip lies curled on the rug; y is the rug line under him.
  ctx.save();
  ctx.translate(x, y);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 52, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // curled body
  ctx.fillStyle = '#d98a3d';
  ctx.beginPath();
  ctx.ellipse(-6, -8, 46, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  // stripes
  ctx.strokeStyle = '#b06a28';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-34, -18);
  ctx.lineTo(-30, -4);
  ctx.moveTo(-18, -22);
  ctx.lineTo(-15, -6);
  ctx.moveTo(2, -22);
  ctx.lineTo(4, -6);
  ctx.stroke();
  // head
  ctx.fillStyle = '#d98a3d';
  ctx.beginPath();
  ctx.arc(44, -14, 14, 0, Math.PI * 2);
  ctx.fill();
  // ears
  ctx.beginPath();
  ctx.moveTo(34, -24);
  ctx.lineTo(38, -34);
  ctx.lineTo(44, -25);
  ctx.closePath();
  ctx.moveTo(46, -25);
  ctx.lineTo(52, -34);
  ctx.lineTo(56, -24);
  ctx.closePath();
  ctx.fill();
  // closed happy eye
  ctx.strokeStyle = '#5a3410';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(44, -14, 4, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  // tail curled around
  ctx.strokeStyle = '#d98a3d';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-48, -4);
  ctx.quadraticCurveTo(-58, 6, -40, 8);
  ctx.stroke();
  // fed heart
  if (fed) {
    ctx.fillStyle = '#e85d75';
    ctx.font = 'bold 18px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('♥', 44, -38);
  }
  ctx.restore();
}
