// main.js — one job: boot the game, run the loop, and route mouse input.
// Title bar, win overlay, and the play-test hooks live here.
window.__errors = [];
window.addEventListener('error', (e) => window.__errors.push(String(e.message || e.error)));

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function scalePos(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (canvas.width / r.width),
    y: (e.clientY - r.top) * (canvas.height / r.height),
  };
}

canvas.addEventListener('mousemove', (e) => {
  const p = scalePos(e);
  Cursor.update(p.x, p.y);
});
canvas.addEventListener('click', (e) => {
  const p = scalePos(e);
  Puzzles.clickAt(p.x, p.y);
});
canvas.addEventListener('mouseleave', () => { Cursor.hover = null; });

function drawTitleBar(ctx) {
  ctx.save();
  ctx.fillStyle = '#14101e';
  ctx.fillRect(0, 0, 1280, 46);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE LAST LAMP', 24, 24);
  ctx.fillStyle = '#c9b48a';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('3 story puzzles  ·  2 remembering NPCs  ·  6 hotspots  ·  8 inventory combos', 240, 24);
  ctx.textAlign = 'right';
  ctx.fillStyle = GameState.won ? '#8ae89a' : '#f5ead2';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(GameState.won ? '✓ The light is back!' : `Puzzle ${GameState.puzzlesSolved}/3`, 1256, 24);
  ctx.restore();
}

function drawWinOverlay(ctx, t) {
  if (!GameState.won) return;
  ctx.save();
  ctx.fillStyle = 'rgba(8, 8, 20, 0.72)';
  ctx.fillRect(0, 46, 1280, 510);
  ctx.fillStyle = 'rgba(12, 10, 24, 0.95)';
  roundRect(ctx, 340, 140, 600, 350, 16);
  ctx.fill();
  ctx.strokeStyle = '#d8a24a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('THE LIGHT IS BACK', 640, 210);
  ctx.fillStyle = '#f5ead2';
  ctx.font = '19px Georgia, serif';
  ctx.fillText('The ship answers with three flashes.', 640, 260);
  ctx.fillText('Gull Rock is safe tonight.', 640, 290);
  const secs = Math.max(1, Math.round((performance.now() - GameState.startTime) / 1000));
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#c9b48a';
  ctx.fillText(`Puzzles 3/3  ·  Combos ${GameState.combosFound}/8  ·  Time ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, 640, 340);
  ctx.fillText(GameState.catFed ? 'Pip is fed and purring. Bram is proud.' : 'Pip is still hungry — the fish is in the drawer.', 640, 372);
  // Play again button
  const pulse = 0.7 + Math.sin(t / 300) * 0.3;
  ctx.fillStyle = `rgba(216, 162, 74, ${pulse})`;
  roundRect(ctx, 540, 425, 200, 50, 10);
  ctx.fill();
  ctx.fillStyle = '#14101e';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('▶  Play again', 640, 451);
  ctx.restore();
}

let lastT = 0;
let typeTimer = 0;
function loop(t) {
  const dt = Math.min(50, t - (lastT || t));
  lastT = t;
  // typewriter: one char per 14 ms, instant on click
  typeTimer += dt;
  while (typeTimer >= 14) { typeTimer -= 14; if (!Dialogue.lineComplete()) Dialogue.tickTypewriter(); }
  updateWalk(dt);
  ctx.clearRect(0, 0, 1280, 720);
  drawScene(ctx, t);
  drawCharacters(ctx, t);
  drawTitleBar(ctx);
  drawDialogueBox(ctx);
  drawInventory(ctx, t);
  drawWinOverlay(ctx, t);
  Cursor.draw(ctx);
  requestAnimationFrame(loop);
}

function boot() {
  const params = new URLSearchParams(location.search);
  GameState.demo = params.get('demo');
  GameState.startTime = performance.now();
  applyDemo();
  Dialogue.typewriter = 0;
  requestAnimationFrame(loop);
}

// play-test hook: the driver reads this after every shot
window.__gameState = function () {
  const s = GameState;
  return {
    puzzlesSolved: s.puzzlesSolved,
    combosFound: s.combosFound,
    doorUnlocked: s.doorUnlocked,
    lampFilled: s.lampFilled,
    lampLit: s.lampLit,
    shipSignaled: s.shipSignaled,
    catFed: s.catFed,
    won: s.won,
    inventory: s.inventory.slice(),
    dialogue: s.dialogue.speaker + ': ' + s.dialogue.text,
  };
};

boot();
