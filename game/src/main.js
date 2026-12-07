// main.js — The Cartographer's Last Map: boot, loop, input wiring.
// One job: start the game and keep the frame going.

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let last = performance.now();

function frame(now) {
  const dt = Math.min(100, now - last);
  last = now;
  stepWalk(dt);
  typewriterStep();
  drawScene(ctx, state, now);
  requestAnimationFrame(frame);
}

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}

canvas.addEventListener('click', (e) => { const p = canvasPos(e); onClick(p.x, p.y); });
canvas.addEventListener('mousemove', (e) => { const p = canvasPos(e); onMove(p.x, p.y); });

const params = new URLSearchParams(location.search);
const demo = params.get('demo');
say('Nadia', INTRO_LINE);
if (demo) applyDemo(demo);

requestAnimationFrame(frame);
