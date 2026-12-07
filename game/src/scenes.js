// scenes.js — the three painted scenes of the night market and everything
// clickable inside them. A hotspot is a rectangle with a label and a kind:
// 'npc' (a person to talk and trade with), 'place' (the stage), 'look'
// (flavour worth re-reading), or 'exit' (walk to another scene).

export const SCENES = {
  gate: {
    name: 'Gerbang Pasar Malam',
    blurb: 'Gerbang bambu dan lentera menyambut malam.',
    hotspots: [
      { id: 'guard', kind: 'npc', npc: 'guard', label: 'Pak Satpam', x: 880, y: 300, w: 110, h: 260, standX: 820 },
      { id: 'gate', kind: 'look', label: 'Gerbang Bambu', x: 300, y: 150, w: 420, h: 330, standX: 520,
        look: 'Gerbang bambu setinggi dua orang, dihias janur dan lampu. Di atasnya tergantung spanduk: "FESTIVAL LENTERA — MALAM INI".' },
      { id: 'lantern-pole', kind: 'look', label: 'Lentera Gantung', x: 90, y: 120, w: 120, h: 200, standX: 180,
        look: 'Lentera kertas oranye bergoyang pelan. Cahayanya hangat, tapi satu lentera besar hilang — lentera festivalnya.' },
      { id: 'board', kind: 'look', label: 'Papan Pengumuman', x: 1060, y: 330, w: 130, h: 160, standX: 1100,
        look: 'Papan pengumuman: "TIGA BENDA HILANG: Lentera Festival, Layang Naga, Kendang Gamelan. Siapa menemukannya, festival terselamatkan. Tukarlah, jangan digabung — setiap orang cuma mau satu barang."' },
      { id: 'to-stalls', kind: 'exit', to: 'stalls', label: 'Warung →', x: 1180, y: 380, w: 90, h: 180, standX: 1180 },
    ],
  },
  stalls: {
    name: 'Warung & Panggung',
    blurb: 'Asap sate, bunyi kendang, dan panggung festival.',
    hotspots: [
      { id: 'sari', kind: 'npc', npc: 'sari', label: 'Bu Sari', x: 300, y: 300, w: 110, h: 260, standX: 240 },
      { id: 'joko', kind: 'npc', npc: 'joko', label: 'Mas Joko', x: 700, y: 320, w: 110, h: 240, standX: 640 },
      { id: 'stall', kind: 'look', label: 'Warung Sate', x: 120, y: 250, w: 260, h: 200, standX: 260,
        look: 'Warung sate Bu Sari: arang membara, tusuk sate berjejer, asapnya wangi. "Sate ayam, panas-panas! Satu koin saja," katanya.' },
      { id: 'stage', kind: 'place', label: 'Panggung Festival', x: 920, y: 180, w: 300, h: 300, standX: 1000,
        look: 'Panggung festival masih gelap. Tiga tempat kosong menanti: lentera di tengah, layang di kiri, kendang di kanan.' },
      { id: 'to-gate', kind: 'exit', to: 'gate', label: '← Gerbang', x: 10, y: 380, w: 80, h: 180, standX: 60 },
      { id: 'to-kites', kind: 'exit', to: 'kites', label: 'Ke Tukang Layang →', x: 1190, y: 380, w: 80, h: 180, standX: 1190 },
    ],
  },
  kites: {
    name: 'Sudut Tukang Layang',
    blurb: 'Benang, bambu, dan layang-layang warna-warni.',
    hotspots: [
      { id: 'layang', kind: 'npc', npc: 'layang', label: 'Mbah Layang', x: 620, y: 290, w: 120, h: 270, standX: 560 },
      { id: 'kite-rack', kind: 'look', label: 'Rak Layang-layang', x: 180, y: 200, w: 260, h: 260, standX: 330,
        look: 'Rak bambu penuh layang-layang: kupu-kupu, elang, ikan. Tapi yang naga merah — layang festival — tidak ada di rak. "Sudah kupesan untuk panggung," kata Mbah Layang.' },
      { id: 'thread', kind: 'look', label: 'Keranjang Benang', x: 900, y: 430, w: 150, h: 120, standX: 950,
        look: 'Keranjang benang gelasan warna-warni. Benang ini yang bikin layang naga bisa terbang tinggi tanpa putus.' },
      { id: 'tree', kind: 'look', label: 'Pohon Beringin', x: 1060, y: 120, w: 180, h: 380, standX: 1100,
        look: 'Pohon beringin tua, daunnya meneduhkan sudut pasar. Konon layang pertama di pasar ini diterbangkan dari dahannya.' },
      { id: 'to-stalls', kind: 'exit', to: 'stalls', label: '← Warung', x: 10, y: 380, w: 80, h: 180, standX: 60 },
    ],
  },
};

export function sceneHotspots(sceneId) {
  return SCENES[sceneId].hotspots;
}

export function findHotspot(sceneId, x, y) {
  for (const h of SCENES[sceneId].hotspots) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
