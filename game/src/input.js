// input.js — mouse and keyboard, translated into game verbs.
// The canvas is fixed at 1280x720, so client coordinates map straight onto
// game coordinates; hovering a hotspot shows its label and a pointer cursor.

import { findHotspot } from './scenes.js';
import { DIALOGUE_BOX, dialogueButtonAt } from './dialogue.js';
import { TOP_BUTTONS, END_BUTTON } from './paint.js';
import { ITEMS } from './items.js';

export const INVENTORY_BAR = { x: 110, y: 670, w: 96, h: 44, gap: 106 };

export function inventorySlotAt(x, y, count) {
  if (y < INVENTORY_BAR.y || y > INVENTORY_BAR.y + INVENTORY_BAR.h) return -1;
  for (let i = 0; i < count; i++) {
    const sx = INVENTORY_BAR.x + i * INVENTORY_BAR.gap;
    if (x >= sx && x <= sx + INVENTORY_BAR.w) return i;
  }
  return -1;
}

function topButtonAt(x, y) {
  if (y < 7 || y > 37) return null;
  for (const [key, b] of Object.entries(TOP_BUTTONS)) {
    if (x >= b.x && x <= b.x + b.w) return key;
  }
  return null;
}

// api: { state, onHover, onGround, onHotspot, onInventory, onDialogueClick,
//        onOption, onTopButton, onEndButton, onKey }
export function bindInput(canvas, api) {
  function pos(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: Math.round(((e.clientX - r.left) / r.width) * 1280),
      y: Math.round(((e.clientY - r.top) / r.height) * 720),
    };
  }

  canvas.addEventListener('mousemove', (e) => {
    const { x, y } = pos(e);
    const state = api.state();
    let hover = null;
    let cursor = 'default';
    if (state.phase === 'play') {
      const h = findHotspot(state.scene, x, y);
      if (h) { hover = h.id; cursor = 'pointer'; }
      else if (inventorySlotAt(x, y, state.inventory.length) >= 0) cursor = 'pointer';
      else if (topButtonAt(x, y)) cursor = 'pointer';
      else if (state.dialogue) cursor = 'pointer';
    } else if (x >= END_BUTTON.x && x <= END_BUTTON.x + END_BUTTON.w && y >= END_BUTTON.y && y <= END_BUTTON.y + END_BUTTON.h) {
      cursor = 'pointer';
    }
    api.onHover(hover);
    canvas.style.cursor = cursor;
  });

  canvas.addEventListener('click', (e) => {
    const { x, y } = pos(e);
    api.onClick(x, y);
  });

  window.addEventListener('keydown', (e) => {
    api.onKey(e.key.toLowerCase());
  });
}

// Decide what a click at (x, y) means, in priority order. Returns a verb
// object for main.js to execute.
export function classifyClick(state, x, y) {
  if (state.phase === 'won' || state.phase === 'lost') {
    if (x >= END_BUTTON.x && x <= END_BUTTON.x + END_BUTTON.w && y >= END_BUTTON.y && y <= END_BUTTON.y + END_BUTTON.h) {
      return { verb: 'restart' };
    }
    return { verb: 'none' };
  }
  const top = topButtonAt(x, y);
  if (top) return { verb: 'top', button: top };
  if (state.dialogue) {
    const btn = dialogueButtonAt(state.dialogue, x, y);
    if (btn) return { verb: 'option', option: btn };
    if (x >= DIALOGUE_BOX.x && x <= DIALOGUE_BOX.x + DIALOGUE_BOX.w && y >= DIALOGUE_BOX.y && y <= DIALOGUE_BOX.y + DIALOGUE_BOX.h) {
      return { verb: 'dialogue-box' };
    }
    // Clicking outside an open dialogue dismisses it once the line is done.
    return { verb: 'dismiss-dialogue' };
  }
  const slot = inventorySlotAt(x, y, state.inventory.length);
  if (slot >= 0) return { verb: 'inventory', item: state.inventory[slot] };
  const h = findHotspot(state.scene, x, y);
  if (h) return { verb: 'hotspot', hotspot: h };
  if (y < 664) return { verb: 'ground', x, y: Math.min(y, 560) };
  return { verb: 'none' };
}

export function itemName(id) {
  return ITEMS[id] ? ITEMS[id].name : id;
}
