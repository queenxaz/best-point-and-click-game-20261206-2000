// dialogue.js — the dialogue box: typewriter text, a speaker name, and
// clickable option buttons (trade, hint, restart). Clicking the box
// finishes the line at once; clicking an option runs it.

export const DIALOGUE_BOX = { x: 90, y: 508, w: 1100, h: 150 };

export function createDialogueController() {
  return {
    shown: 0, // characters revealed so far
    done: false,
  };
}

// Advance the typewriter by dt milliseconds; returns true when the line
// has just finished revealing.
export function advanceDialogue(ctrl, dialogue, dt) {
  if (!dialogue) return false;
  if (ctrl.done) return false;
  ctrl.shown = Math.min(dialogue.text.length, ctrl.shown + dt / 18);
  if (ctrl.shown >= dialogue.text.length) {
    ctrl.done = true;
    return true;
  }
  return false;
}

export function visibleText(ctrl, dialogue) {
  if (!dialogue) return '';
  return dialogue.text.slice(0, Math.floor(ctrl.shown));
}

// Option buttons sit in a row at the bottom of the dialogue box.
export function optionButtons(dialogue) {
  if (!dialogue || !dialogue.options || dialogue.options.length === 0) return [];
  const buttons = [];
  let x = DIALOGUE_BOX.x + 16;
  const y = DIALOGUE_BOX.y + DIALOGUE_BOX.h - 44;
  for (const opt of dialogue.options) {
    const w = Math.min(430, 24 + opt.label.length * 8.4);
    buttons.push({ ...opt, x, y, w, h: 32 });
    x += w + 12;
  }
  return buttons;
}

export function dialogueButtonAt(dialogue, x, y) {
  for (const b of optionButtons(dialogue)) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b;
  }
  return null;
}

export function hintFor(state) {
  if (state.phase === 'won') return 'Festival terselamatkan! Main lagi untuk menemukan semua percakapan.';
  if (state.phase === 'lost') return 'Pasar tutup... tapi Rani bisa mencoba lagi dari awal.';
  if (state.placed.length === 3) return 'Ketiganya sudah di panggung — festival dimulai!';
  if (!state.traded.guard) return 'Pak Satpam di gerbang kelihatan haus. Dia menjaga Lentera Festival.';
  if (!state.traded.sari) return 'Bu Sari menjual sate — satu koin pasar. Mbah Layang lapar dari sore...';
  if (!state.traded.layang) return 'Mbah Layang di sudut pasar mau sate ayam. Layang naganya untuk panggung.';
  if (!state.traded.joko) return 'Mas Joko kepanasan di dekat panggung. Kendangnya menunggu dipasang.';
  const missing = ['lentera', 'layang', 'kendang'].filter((id) => !state.placed.includes(id));
  if (missing.length > 0) return 'Pilih benda festival di inventaris, lalu klik Panggung Festival untuk memasangnya.';
  return 'Panggung sudah lengkap — festival dimulai!';
}
