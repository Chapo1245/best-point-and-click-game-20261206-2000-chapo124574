// cursor.js — one job: the cursor. It always says what will answer back:
// a hand over hotspots, a speech bubble over NPCs, a "use" badge while an
// item is held, and a label tooltip naming the target.
const Cursor = {
  x: 0, y: 0,
  hover: null, // {kind: 'hotspot'|'npc'|'item'|'floor'|'dialogue', id, label}
  update(mx, my) {
    Cursor.x = mx; Cursor.y = my;
    Cursor.hover = Cursor.pick(mx, my);
    const c = document.getElementById('game');
    if (!c) return;
    c.style.cursor = Cursor.hover ? 'pointer' : 'default';
  },
  pick(mx, my) {
    const s = GameState;
    if (my >= 556 && my <= 644) return { kind: 'dialogue', label: 'Dialogue — click to finish the line' };
    if (my >= STRIP.y && my <= STRIP.y + 56 && mx >= STRIP.x + 150) {
      const i = Math.floor((mx - (STRIP.x + 150)) / (STRIP.slot + STRIP.gap));
      const id = s.inventory[i];
      if (id) return { kind: 'item', id, label: ITEMS[id].name + ' — ' + ITEMS[id].hint };
      return { kind: 'item', label: 'Empty pocket' };
    }
    if (s.won && mx >= 540 && mx <= 740 && my >= 425 && my <= 475) {
      return { kind: 'button', label: 'Play again' };
    }
    const npc = Puzzles.npcAt(mx, my);
    if (npc === 'bram') return { kind: 'npc', id: 'bram', label: 'Bram — talk' };
    if (npc === 'cat') return { kind: 'npc', id: 'cat', label: 'Pip the cat' };
    const hot = HOTSPOTS.find(h => mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h);
    if (hot) return { kind: 'hotspot', id: hot.id, label: hot.label };
    if (my > 46 && my < 556) return { kind: 'floor', label: 'Walk here' };
    return null;
  },
  draw(ctx) {
    const h = Cursor.hover;
    if (!h) return;
    // tooltip next to the cursor
    const label = (GameState.selectedItem ? 'Use ' + ITEMS[GameState.selectedItem].name + ' on: ' : '') + h.label;
    ctx.save();
    ctx.font = 'bold 14px Georgia, serif';
    const w = ctx.measureText(label).width + 20;
    let tx = Math.min(Cursor.x + 18, 1280 - w - 8);
    let ty = Math.max(Cursor.y - 34, 52);
    ctx.fillStyle = 'rgba(12, 10, 24, 0.92)';
    roundRect(ctx, tx, ty, w, 26, 8);
    ctx.fill();
    ctx.strokeStyle = '#d8a24a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#ffd98a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, tx + 10, ty + 13);
    // cursor badge: hand / talk / use
    const bx = Cursor.x, by = Cursor.y;
    ctx.fillStyle = '#ffd98a';
    ctx.strokeStyle = '#2a1c10';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (h.kind === 'npc') {
      // speech bubble
      ctx.arc(bx, by - 8, 10, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#2a1c10';
      ctx.fillRect(bx - 5, by - 10, 3, 3);
      ctx.fillRect(bx, by - 10, 3, 3);
      ctx.fillRect(bx + 5, by - 10, 3, 3);
    } else if (GameState.selectedItem) {
      // use badge: a small star
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + i * (Math.PI * 2 / 5);
        const r = i % 2 === 0 ? 11 : 5;
        const px = bx + Math.cos(a) * r, py = by - 8 + Math.sin(a) * r;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      // pointing hand: simple arrow
      ctx.beginPath();
      ctx.moveTo(bx, by - 14); ctx.lineTo(bx + 10, by + 2); ctx.lineTo(bx + 4, by + 2);
      ctx.lineTo(bx + 4, by + 12); ctx.lineTo(bx - 2, by + 12); ctx.lineTo(bx - 2, by - 2);
      ctx.lineTo(bx - 8, by - 2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  },
};
