// inventory.js — the strip at the bottom of the screen: what Mira carries,
// what is selected, and the eight scripted combinations.

import { COMBOS, ITEMS, LAYOUT } from './state.js';

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

export function addItem(state, itemId) {
  if (!hasItem(state, itemId) && state.inventory.length < LAYOUT.slots.count) {
    state.inventory.push(itemId);
  }
}

export function selectItem(state, itemId) {
  state.selected = state.selected === itemId ? null : itemId;
}

export function slotRect(index) {
  const s = LAYOUT.slots;
  return { x: s.x0 + index * (s.size + s.gap), y: s.y, w: s.size, h: s.size };
}

export function slotAt(state, x, y) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return state.inventory[i];
  }
  return null;
}

export function findCombo(itemId, targetId) {
  return COMBOS.find((c) => c.item === itemId && c.target === targetId) || null;
}

export function comboDone(state, comboId) {
  return state.combosDone.includes(comboId);
}

export function markCombo(state, comboId) {
  if (!comboDone(state, comboId)) state.combosDone.push(comboId);
}

export function itemName(itemId) {
  return ITEMS[itemId] ? ITEMS[itemId].name : itemId;
}
