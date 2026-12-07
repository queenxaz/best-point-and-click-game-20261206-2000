// shots.js — staged states for screenshots (?shot=...).
// Each one sets up the same live game (same code, same render) in a moment
// worth photographing: a cover, a trade, the kite corner, and the win.

import { talkToNpc } from './trading.js';

export function applyShot(state, openDialogue) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return;
  state.showLabels = true;
  state.player.y = 560;

  if (shot === 'cover') {
    // Gate scene: Rani mid-market, guard talking, three starting items.
    state.scene = 'gate';
    state.player.x = 640;
    openDialogue({
      speaker: 'Pak Satpam',
      text: 'Selamat datang di Pasar Malam, Rani! Tiga benda festival hilang — lentera, layang naga, dan kendang. Tukarkan barangmu dengan orang yang tepat, sebelum pasar tutup!',
      options: [],
    });
  } else if (shot === 'trade') {
    // Stalls: Bu Sari offers a trade for the market coin.
    state.scene = 'stalls';
    state.player.x = 520;
    state.inventory = ['teh', 'koin', 'kipas'];
    talkToNpc(state, 'sari', openDialogue);
  } else if (shot === 'kite') {
    // Kite corner: Mbah Layang asks for sate, dragon kite behind him.
    state.scene = 'kites';
    state.player.x = 480;
    state.inventory = ['teh', 'kipas', 'sate'];
    talkToNpc(state, 'layang', openDialogue);
  } else if (shot === 'win') {
    // The win screen: all three festival items on the stage.
    state.scene = 'stalls';
    state.player.x = 1000;
    state.inventory = ['teh'];
    state.traded = { guard: true, sari: true, layang: true, joko: true };
    state.placed = ['lentera', 'layang', 'kendang'];
    state.stepsUsed = 23;
    state.stepsLeft = 67;
    state.phase = 'won';
    state.dialogue = null;
  }
}
