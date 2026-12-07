// items.js — every object Rani can carry, and how each one is drawn.
// The night market runs on trades, never on combining: each item exists to
// be handed to exactly one person who wants it.

export const ITEMS = {
  teh:     { name: 'Teh Manis',     short: 'Teh',     color: '#e8a33d', desc: 'Teh manis hangat dalam gelas kaca.' },
  koin:    { name: 'Koin Pasar',    short: 'Koin',    color: '#f5d76e', desc: 'Satu koin pasar, cukup untuk sebungkus sate.' },
  kipas:   { name: 'Kipas Bambu',   short: 'Kipas',   color: '#c98f5f', desc: 'Kipas bambu anyaman, adem kalau dikibas.' },
  sate:    { name: 'Sate Ayam',     short: 'Sate',    color: '#d97b2f', desc: 'Sate ayam panas, asapnya masih mengepul.' },
  lentera: { name: 'Lentera Festival', short: 'Lentera', color: '#ffcf5c', desc: 'Lentera festival — cahaya pembuka malam.' },
  layang:  { name: 'Layang Naga',   short: 'Layang',  color: '#e5484d', desc: 'Layang-layang naga merah, sayapnya lebar.' },
  kendang: { name: 'Kendang Gamelan', short: 'Kendang', color: '#b5773a', desc: 'Kendang gamelan, kulitnya kencang.' },
};

export const FESTIVAL_ITEMS = ['lentera', 'layang', 'kendang'];

// Draw one inventory icon (a small painted glyph) inside a 44x44 box.
export function drawItemIcon(ctx, id, x, y, size) {
  const s = size / 44;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 2;
  if (id === 'teh') {
    ctx.fillStyle = '#f3e2c0'; ctx.fillRect(14, 12, 16, 24);
    ctx.fillStyle = '#a35d1e'; ctx.fillRect(15, 14, 14, 20);
    ctx.strokeStyle = '#f3e2c0'; ctx.beginPath(); ctx.arc(31, 24, 5, -1.2, 1.2); ctx.stroke();
    ctx.strokeStyle = '#e8a33d'; ctx.beginPath(); ctx.moveTo(20, 12); ctx.lineTo(26, 4); ctx.stroke();
  } else if (id === 'koin') {
    ctx.fillStyle = '#f5d76e'; ctx.beginPath(); ctx.arc(22, 22, 13, 0, 7); ctx.fill();
    ctx.strokeStyle = '#a8842a'; ctx.beginPath(); ctx.arc(22, 22, 9, 0, 7); ctx.stroke();
    ctx.fillStyle = '#a8842a'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Rp', 22, 27);
  } else if (id === 'kipas') {
    ctx.fillStyle = '#c98f5f';
    for (let i = 0; i < 5; i++) {
      ctx.save(); ctx.translate(22, 38); ctx.rotate(-0.7 + i * 0.35);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-4, -26); ctx.lineTo(4, -26); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    ctx.fillStyle = '#8a5a2b'; ctx.fillRect(19, 34, 6, 6);
  } else if (id === 'sate') {
    ctx.strokeStyle = '#caa06a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(8, 36); ctx.lineTo(36, 8); ctx.stroke();
    ctx.fillStyle = '#d97b2f';
    for (const [cx, cy] of [[16, 28], [22, 22], [28, 16]]) { ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#7a3c10'; ctx.beginPath(); ctx.arc(22, 22, 2, 0, 7); ctx.fill();
  } else if (id === 'lentera') {
    ctx.fillStyle = '#ffcf5c'; ctx.beginPath(); ctx.arc(22, 22, 13, 0, 7); ctx.fill();
    ctx.fillStyle = '#e5484d'; ctx.fillRect(20, 6, 4, 4); ctx.fillRect(20, 34, 4, 4);
    ctx.strokeStyle = '#7a2e12'; ctx.beginPath(); ctx.arc(22, 22, 13, 0, 7); ctx.stroke();
    ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(18, 18, 4, 0, 7); ctx.fill();
  } else if (id === 'layang') {
    ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.moveTo(22, 4); ctx.lineTo(38, 22); ctx.lineTo(22, 40); ctx.lineTo(6, 22); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7a1020'; ctx.beginPath(); ctx.moveTo(22, 4); ctx.lineTo(22, 40); ctx.moveTo(6, 22); ctx.lineTo(38, 22); ctx.stroke();
    ctx.strokeStyle = '#f5d76e'; ctx.beginPath(); ctx.moveTo(22, 40); ctx.quadraticCurveTo(18, 46, 24, 50); ctx.stroke();
  } else if (id === 'kendang') {
    ctx.fillStyle = '#b5773a'; ctx.beginPath(); ctx.ellipse(22, 22, 15, 10, 0.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#f3e2c0'; ctx.beginPath(); ctx.ellipse(14, 17, 7, 6, 0.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#f3e2c0'; ctx.beginPath(); ctx.ellipse(30, 27, 7, 6, 0.5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#5f3a17'; ctx.beginPath(); ctx.ellipse(22, 22, 15, 10, 0.5, 0, 7); ctx.stroke();
  }
  ctx.restore();
}
