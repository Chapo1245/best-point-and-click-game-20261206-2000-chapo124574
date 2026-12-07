// dialogue.js — the dialogue box: typewriter text, click to complete/dismiss.

function say(name, text) {
  S.dialogue = { name, text, shown: 0, done: false };
}

function sayFull(name, text) {
  // Used by demo states so screenshots show the whole line at once.
  S.dialogue = { name, text, shown: text.length, done: true };
}

function dialogueTick() {
  const d = S.dialogue;
  if (!d || d.done) return;
  d.shown = Math.min(d.text.length, d.shown + 2);
  if (d.shown >= d.text.length) d.done = true;
}

// Returns true when a click was consumed by the dialogue box.
function dialogueClick() {
  const d = S.dialogue;
  if (!d) return false;
  if (!d.done) {
    d.shown = d.text.length;
    d.done = true;
  } else {
    S.dialogue = null;
  }
  return true;
}

function drawDialogue(ctx) {
  const d = S.dialogue;
  if (!d) return;
  const x = 320, y = 508, w = 640, h = 112;
  // panel
  ctx.save();
  ctx.fillStyle = 'rgba(12, 16, 38, 0.94)';
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.stroke();
  // speaker name
  ctx.fillStyle = '#f2c14e';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(d.name, x + 22, y + 32);
  // body, wrapped to the box
  ctx.fillStyle = '#f4ead2';
  ctx.font = '18px Georgia, serif';
  const lines = wrapText(ctx, d.text.slice(0, d.shown), w - 44);
  lines.forEach((line, i) => ctx.fillText(line, x + 22, y + 60 + i * 24));
  if (d.done) {
    ctx.fillStyle = '#f2c14e';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('click to continue ▸', x + w - 18, y + h - 12);
  }
  ctx.restore();
}

// --- small canvas helpers shared by the other files ---
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}
