// trading.js — the one rule of the night market: TRADE, DON'T COMBINE.
// Every puzzle is solved by handing the right object to the right person.
// Each trader wants exactly one thing, gives exactly one thing, and
// remembers the deal afterwards, so their dialogue changes for good.

import { giveItem, hasItem, takeItem } from './state.js';
import { ITEMS } from './items.js';

// npc -> { wants, gives, ask, thanks, tradedLine }
export const TRADES = {
  guard: {
    wants: 'teh', gives: 'lentera',
    ask: 'Aduh, haus sekali jaga gerbang... Teh manis hangat itu kelihatannya enak. Kalau kau berikan padaku, lentera festival ini milikmu — aku yang menyimpannya semalaman.',
    thanks: 'Ahh, segar! Ini lenteranya. Jaga baik-baik, ya — cahayanya yang membuka festival.',
    tradedLine: 'Teh manis tadi nikmat sekali. Lentera festival sudah di tanganmu, kan? Cepat pasang di panggung!',
  },
  sari: {
    wants: 'koin', gives: 'sate',
    ask: 'Sate ayam, panas-panas! Satu koin pasar saja, Nak. Arangnya masih membara, bumbunya rahasia keluarga.',
    thanks: 'Terima kasih! Ini sate paling enak malam ini. Hati-hati, masih panas!',
    tradedLine: 'Satenya sudah habis? Mbah Layang di sudut sana suka sekali sateku... katanya lapar dari sore.',
  },
  layang: {
    wants: 'sate', gives: 'layang',
    ask: 'Perutku keroncongan dari sore, Nak... Sate ayam itu wanginya sampai ke sini. Kalau kau beri aku sebungkus, layang naga festival ini kuberi — sudah kusiapkan untuk panggung.',
    thanks: 'Wah, nikmat! Nah, layang naganya. Sayapnya lebar, benangnya kuat. Terbangkan di panggung, biar festival hidup!',
    tradedLine: 'Layang naganya sudah di tanganmu. Dulu aku menerbangkan layang dari pohon beringin itu, waktu masih muda.',
  },
  joko: {
    wants: 'kipas', gives: 'kendang',
    ask: 'Panas sekali malam ini, keringatku sampai ke kendang... Kipas bambu itu kelihatannya adem. Tukarkan dengan kendangku? Kendang festival ini butuh panggung, bukan gudang.',
    thanks: 'Ah, adem! Ini kendangnya. Pukul yang kencang di panggung, biar seluruh pasar ikut bergoyang!',
    tradedLine: 'Kipasmu menyelamatkanku malam ini. Kendang sudah di tanganmu — jangan lupa dipasang di panggung!',
  },
};

export const NPC_NAMES = {
  guard: 'Pak Satpam',
  sari: 'Bu Sari',
  layang: 'Mbah Layang',
  joko: 'Mas Joko',
};

// What happens when Rani talks to an NPC. Returns nothing; it writes the
// dialogue box directly. A trade offer appears only while Rani still holds
// the thing that person wants.
export function talkToNpc(state, npcId, openDialogue) {
  const trade = TRADES[npcId];
  if (state.traded[npcId]) {
    openDialogue({ speaker: NPC_NAMES[npcId], text: trade.tradedLine, options: [] });
    return;
  }
  const options = [];
  if (hasItem(state, trade.wants)) {
    options.push({
      label: `Tukar ${ITEMS[trade.wants].name} → ${ITEMS[trade.gives].name}`,
      action: 'trade',
      npc: npcId,
    });
  }
  options.push({ label: 'Nanti dulu', action: 'close' });
  openDialogue({ speaker: NPC_NAMES[npcId], text: trade.ask, options });
}

// Execute a trade: the wanted item leaves, the offered item arrives, and
// the trader remembers it forever.
export function doTrade(state, npcId, openDialogue) {
  const trade = TRADES[npcId];
  if (!hasItem(state, trade.wants)) return false;
  takeItem(state, trade.wants);
  giveItem(state, trade.gives);
  state.traded[npcId] = true;
  openDialogue({ speaker: NPC_NAMES[npcId], text: trade.thanks, options: [] });
  return true;
}

// The stage accepts one festival item at a time, placed by hand.
export function placeOnStage(state, itemId, openDialogue) {
  if (!['lentera', 'layang', 'kendang'].includes(itemId)) {
    openDialogue({ speaker: 'Panggung Festival', text: 'Benda ini bukan bagian festival. Panggung menunggu lentera, layang naga, dan kendang.', options: [] });
    return false;
  }
  if (state.placed.includes(itemId)) {
    openDialogue({ speaker: 'Panggung Festival', text: `${ITEMS[itemId].name} sudah terpasang di panggung.`, options: [] });
    return false;
  }
  takeItem(state, itemId);
  state.placed.push(itemId);
  const left = 3 - state.placed.length;
  openDialogue({
    speaker: 'Panggung Festival',
    text: left === 0
      ? `${ITEMS[itemId].name} terpasang! Ketiganya lengkap — panggung bersinar, layang naik, kendang berbunyi!`
      : `${ITEMS[itemId].name} terpasang di panggung. Tinggal ${left} lagi.`,
    options: [],
  });
  return true;
}
