// state.js — the single mutable game state for Lentera Terakhir.
// Everything the game remembers lives here: where Rani stands, what she
// carries, who she has traded with, and how many steps the night has left.

export const STEP_BUDGET = 90;
export const GROUND_Y = 560;

export function createInitialState() {
  return {
    scene: 'gate',
    player: { x: 640, y: GROUND_Y, targetX: null, facing: 1, walking: false },
    inventory: ['teh', 'koin', 'kipas'],
    selectedItem: null,
    // One flag per trader: true once Rani has closed that deal. NPCs read
    // these flags so their dialogue remembers what already happened.
    traded: { guard: false, sari: false, layang: false, joko: false },
    // Festival items placed on the stage, in the order Rani placed them.
    placed: [],
    stepsUsed: 0,
    stepsLeft: STEP_BUDGET,
    dialogue: null,
    hover: null,
    phase: 'play', // play | won | lost
    showLabels: false, // shot mode forces hotspot labels visible
    muted: false,
    log: [],
  };
}

export function spendStep(state, what) {
  state.stepsUsed += 1;
  state.stepsLeft = Math.max(0, STEP_BUDGET - state.stepsUsed);
  state.log.push(what);
  if (state.stepsLeft === 0 && state.phase === 'play') {
    state.phase = 'lost';
    state.dialogue = {
      speaker: 'Pasar Malam',
      text: 'Lampu-lampu padam satu per satu. Pasar tutup sebelum festival dimulai... Coba lagi, Rani!',
      options: [{ label: 'Main lagi', action: 'restart' }],
    };
  }
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function takeItem(state, id) {
  const i = state.inventory.indexOf(id);
  if (i >= 0) state.inventory.splice(i, 1);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function giveItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function allFestivalItemsPlaced(state) {
  return ['lentera', 'layang', 'kendang'].every((id) => state.placed.includes(id));
}
