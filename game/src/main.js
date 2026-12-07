// main.js — bootstrap and game loop for Lentera Terakhir.
// Click to walk; Rani walks first, then the thing you clicked answers.
// That walk-then-use order is the whole feel of the game.

import { createInitialState, spendStep, hasItem, allFestivalItemsPlaced, GROUND_Y } from './state.js';
import { SCENES } from './scenes.js';
import { talkToNpc, doTrade, placeOnStage } from './trading.js';
import { createDialogueController, advanceDialogue, hintFor, DIALOGUE_BOX } from './dialogue.js';
import { render, TOP_BUTTONS, END_BUTTON } from './paint.js';
import { bindInput, classifyClick } from './input.js';
import { playClick, playTrade, playStep, playWin } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let state = createInitialState();
let dlg = createDialogueController();
let pending = null; // { hotspot } waiting for Rani to arrive
let lastTs = 0;

function openDialogue(d) {
  state.dialogue = d;
  dlg = createDialogueController();
}

function closeDialogue() {
  state.dialogue = null;
}

function setScene(id) {
  state.scene = id;
  state.player.x = id === 'gate' ? 1180 : id === 'stalls' ? 60 : 1180;
  state.player.y = GROUND_Y;
  state.player.targetX = null;
  state.player.walking = false;
  state.hover = null;
  closeDialogue();
}

// What happens once Rani reaches the hotspot she was sent to.
function arriveAt(hotspot) {
  spendStep(state, `sampai:${hotspot.id}`);
  if (hotspot.kind === 'exit') {
    playStep(state.muted);
    setScene(hotspot.to);
    return;
  }
  if (hotspot.kind === 'look') {
    openDialogue({ speaker: hotspot.label, text: hotspot.look, options: [] });
    return;
  }
  if (hotspot.kind === 'place') {
    const sel = state.selectedItem;
    if (sel && ['lentera', 'layang', 'kendang'].includes(sel)) {
      const placed = placeOnStage(state, sel, openDialogue);
      if (placed) {
        playTrade(state.muted);
        if (allFestivalItemsPlaced(state)) {
          state.phase = 'won';
          playWin(state.muted);
        }
      }
    } else {
      const missing = ['lentera', 'layang', 'kendang'].filter((id) => !state.placed.includes(id));
      openDialogue({
        speaker: 'Panggung Festival',
        text: state.placed.length === 0
          ? 'Panggung masih gelap. Tiga benda festival hilang: lentera, layang naga, dan kendang. Pilih bendanya di tas, lalu klik panggung.'
          : `Sudah terpasang: ${state.placed.join(', ')}. Masih kurang: ${missing.join(', ')}.`,
        options: [],
      });
    }
    return;
  }
  // NPC hotspot.
  const sel = state.selectedItem;
  if (sel) {
    const trade = { guard: 'teh', sari: 'koin', layang: 'sate', joko: 'kipas' }[hotspot.npc];
    if (sel === trade && !state.traded[hotspot.npc]) {
      if (doTrade(state, hotspot.npc, openDialogue)) playTrade(state.muted);
      return;
    }
    if (state.traded[hotspot.npc]) {
      talkToNpc(state, hotspot.npc, openDialogue);
      return;
    }
    openDialogue({
      speaker: hotspot.label,
      text: `Dia tidak mau benda itu. Coba tawarkan barang lain — atau ajak bicara dulu tanpa memilih benda.`,
      options: [],
    });
    return;
  }
  talkToNpc(state, hotspot.npc, openDialogue);
}

function runOption(opt) {
  if (opt.action === 'trade') {
    if (doTrade(state, opt.npc, openDialogue)) playTrade(state.muted);
  } else if (opt.action === 'restart') {
    state = createInitialState();
    dlg = createDialogueController();
    pending = null;
    closeDialogue();
  } else {
    closeDialogue();
  }
}

function handleClick(x, y) {
  playClick(state.muted);
  const c = classifyClick(state, x, y);
  if (c.verb === 'restart') {
    state = createInitialState();
    dlg = createDialogueController();
    pending = null;
    return;
  }
  if (c.verb === 'none') return;
  if (c.verb === 'top') {
    if (c.button === 'hint') openDialogue({ speaker: 'Petunjuk', text: hintFor(state), options: [] });
    else if (c.button === 'mute') state.muted = !state.muted;
    return;
  }
  if (c.verb === 'option') { runOption(c.option); return; }
  if (c.verb === 'dialogue-box') {
    if (!dlg.done) { dlg.shown = state.dialogue.text.length; dlg.done = true; }
    else if (state.dialogue.options.length === 0) closeDialogue();
    return;
  }
  if (c.verb === 'dismiss-dialogue') {
    if (!dlg.done) { dlg.shown = state.dialogue.text.length; dlg.done = true; }
    else closeDialogue();
    return;
  }
  if (c.verb === 'inventory') {
    state.selectedItem = state.selectedItem === c.item ? null : c.item;
    return;
  }
  if (c.verb === 'ground') {
    pending = null;
    state.player.targetX = Math.max(40, Math.min(1240, c.x));
    state.player.facing = state.player.targetX >= state.player.x ? 1 : -1;
    return;
  }
  if (c.verb === 'hotspot') {
    const h = c.hotspot;
    closeDialogue();
    pending = h;
    const dest = h.standX ?? (h.x + h.w / 2);
    state.player.targetX = Math.max(40, Math.min(1240, dest));
    state.player.facing = state.player.targetX >= state.player.x ? 1 : -1;
    // Already standing close enough: answer at once, never leave her waiting.
    if (Math.abs(state.player.x - state.player.targetX) < 24) {
      state.player.targetX = null;
      state.player.walking = false;
      pending = null;
      arriveAt(h);
    }
  }
}

function handleKey(key) {
  if (key === 'escape') {
    if (state.dialogue) closeDialogue();
    state.selectedItem = null;
    return;
  }
  if (key === 'h') { openDialogue({ speaker: 'Petunjuk', text: hintFor(state), options: [] }); return; }
  if (key === 'm') { state.muted = !state.muted; return; }
  const n = Number.parseInt(key, 10);
  if (n >= 1 && n <= state.inventory.length) {
    const id = state.inventory[n - 1];
    state.selectedItem = state.selectedItem === id ? null : id;
  }
}

function update(dt) {
  const p = state.player;
  if (p.targetX !== null) {
    const dx = p.targetX - p.x;
    const step = 260 * (dt / 1000);
    p.walking = true;
    if (Math.abs(dx) <= step) {
      p.x = p.targetX;
      p.targetX = null;
      p.walking = false;
      if (pending) {
        const h = pending;
        pending = null;
        arriveAt(h);
      }
    } else {
      p.x += Math.sign(dx) * step;
      p.facing = Math.sign(dx);
    }
  } else {
    p.walking = false;
  }
  if (state.dialogue) advanceDialogue(dlg, state.dialogue, dt);
}

function loop(ts) {
  const dt = Math.min(100, ts - (lastTs || ts));
  lastTs = ts;
  update(dt);
  render(ctx, state, dlg, ts);
  requestAnimationFrame(loop);
}

bindInput(canvas, {
  state: () => state,
  onHover: (id) => { state.hover = id; },
  onClick: handleClick,
  onKey: handleKey,
});

// Opening line: the guard greets Rani and states the quest.
openDialogue({
  speaker: 'Pak Satpam',
  text: 'Selamat datang di Pasar Malam, Rani! Tiga benda festival hilang — lentera, layang naga, dan kendang. Tukarkan barangmu dengan orang yang tepat, sebelum pasar tutup!',
  options: [],
});

// Staged states for screenshots (?shot=cover|trade|kite|win) — real renders
// of this same code, with the scene set up for the camera.
applyShot(state, openDialogue);

requestAnimationFrame(loop);

// Test hook: read-only state for play-testing (never used by the game).
window.__lentera = {
  get state() { return state; },
  get scene() { return SCENES[state.scene].name; },
};
