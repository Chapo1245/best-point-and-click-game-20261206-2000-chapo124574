// cursor.js — where the mouse is, what it can do there, and what the
// cursor should say about it. One click walks and acts at once; the
// tooltip names the hotspot before the player commits.

import { ITEMS, LAYOUT } from './state.js';
import { slotAt } from './inventory.js';

function inside(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function hitTest(state, x, y) {
  if (state.won) {
    const b = LAYOUT.playAgain;
    if (inside(x, y, b)) return { kind: 'play-again', label: 'Play again' };
  }
  const item = slotAt(state, x, y);
  if (item) {
    return { kind: 'slot', item, label: ITEMS[item].name + ' — click to select' };
  }
  for (const key of Object.keys(LAYOUT.hotspots)) {
    const h = LAYOUT.hotspots[key];
    if (inside(x, y, h)) {
      const label = state.selected
        ? 'Use ' + ITEMS[state.selected].name + ' on ' + h.label
        : h.label + ' — click to look closer';
      return { kind: 'hotspot', id: key, label };
    }
  }
  for (const key of Object.keys(LAYOUT.people)) {
    const p = LAYOUT.people[key];
    if (inside(x, y, p)) {
      const label = key === 'bram' ? 'Bram — click to talk'
        : key === 'pip' ? 'Pip — click to pet'
        : 'Mira — click to think aloud';
      return { kind: 'person', id: key, label };
    }
  }
  return { kind: 'none', label: '' };
}

export function cursorFor(hit) {
  if (hit.kind === 'hotspot' || hit.kind === 'person' || hit.kind === 'slot' || hit.kind === 'play-again') {
    return 'pointer';
  }
  return 'default';
}
