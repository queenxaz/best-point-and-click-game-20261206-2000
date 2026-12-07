// paint.js — every pixel of the night market, drawn in code: indigo night
// skies, lantern gold, one red accent. No image files anywhere.

import { ITEMS, drawItemIcon } from './items.js';
import { SCENES } from './scenes.js';
import { DIALOGUE_BOX, optionButtons, visibleText } from './dialogue.js';
import { STEP_BUDGET } from './state.js';

export const TOP_BUTTONS = {
  hint: { x: 1030, y: 7, w: 100, h: 30, label: 'Petunjuk' },
  mute: { x: 1140, y: 7, w: 110, h: 30, label: 'Suara: On' },
};
export const END_BUTTON = { x: 540, y: 540, w: 200, h: 52 };

const GOLD = '#ffcf5c';
const RED = '#e5484d';
const INK = '#141233';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function stars(ctx, seed) {
  ctx.fillStyle = '#ffffff';
  let s = seed;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 1280, y = rnd() * 240, r = rnd() * 1.6 + 0.5;
    ctx.globalAlpha = 0.4 + rnd() * 0.6;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function stringLights(ctx, t) {
  ctx.strokeStyle = '#3a2f6e'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.quadraticCurveTo(640, 130, 1280, 40); ctx.stroke();
  const colors = [GOLD, RED, '#7fd4a8', '#6fb7ff'];
  for (let i = 0; i < 24; i++) {
    const u = i / 23;
    const x = u * 1280;
    const y = 40 + Math.sin(u * Math.PI) * 72;
    const glow = 0.75 + 0.25 * Math.sin(t / 300 + i);
    ctx.globalAlpha = glow;
    ctx.fillStyle = colors[i % 4];
    ctx.beginPath(); ctx.arc(x, y + 12, 6, 0, 7); ctx.fill();
    ctx.globalAlpha = glow * 0.25;
    ctx.beginPath(); ctx.arc(x, y + 12, 14, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function ground(ctx) {
  const g = ctx.createLinearGradient(0, 540, 0, 720);
  g.addColorStop(0, '#4a3220'); g.addColorStop(1, '#241608');
  ctx.fillStyle = g; ctx.fillRect(0, 540, 1280, 180);
  ctx.strokeStyle = 'rgba(255,207,92,0.12)'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 570 + i * 26); ctx.lineTo(1280, 560 + i * 28); ctx.stroke(); }
}

function lantern(ctx, x, y, r, t, phase) {
  const flicker = 0.85 + 0.15 * Math.sin(t / 400 + phase);
  ctx.save(); ctx.globalAlpha = 0.3 * flicker; ctx.fillStyle = GOLD;
  ctx.beginPath(); ctx.arc(x, y, r * 2.1, 0, 7); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#ff9d2e'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0, 7); ctx.fill();
  ctx.fillStyle = RED; ctx.fillRect(x - 3, y - r - 5, 6, 5); ctx.fillRect(x - 3, y + r, 6, 5);
  ctx.strokeStyle = '#7a2e12'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
}

function drawGateScene(ctx, state, t) {
  // Bamboo gate arch with a festival banner.
  ctx.fillStyle = '#7a5a2e';
  ctx.fillRect(330, 150, 26, 380); ctx.fillRect(924, 150, 26, 380);
  ctx.fillRect(300, 150, 680, 26);
  ctx.strokeStyle = '#5f421e'; ctx.lineWidth = 3;
  for (let y = 170; y < 530; y += 34) { ctx.beginPath(); ctx.moveTo(330, y); ctx.lineTo(356, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(924, y); ctx.lineTo(950, y); ctx.stroke(); }
  ctx.fillStyle = RED; roundRect(ctx, 420, 196, 440, 64, 10); ctx.fill();
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('FESTIVAL LENTERA', 640, 228);
  ctx.font = '16px sans-serif'; ctx.fillText('MALAM INI • PASAR MALAM', 640, 250);
  // Hanging lanterns on poles.
  lantern(ctx, 150, 190, 26, t, 0); lantern(ctx, 150, 260, 18, t, 2);
  lantern(ctx, 1130, 190, 26, t, 1); lantern(ctx, 1130, 260, 18, t, 3);
  // Notice board.
  ctx.fillStyle = '#6b4a26'; ctx.fillRect(1060, 330, 130, 160);
  ctx.fillStyle = '#f3e2c0'; ctx.fillRect(1070, 340, 110, 140);
  ctx.fillStyle = '#3a2f6e'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('PENGUMUMAN', 1125, 360);
  ctx.font = '11px sans-serif';
  ctx.fillText('3 benda hilang!', 1125, 382);
  ctx.fillText('Tukar, jangan', 1125, 400);
  ctx.fillText('digabung.', 1125, 418);
}

function drawStallsScene(ctx, state, t) {
  // Bu Sari's sate stall with a striped awning.
  ctx.fillStyle = '#6b4a26'; ctx.fillRect(120, 250, 260, 30);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#fff3c4' : RED;
    ctx.beginPath(); ctx.moveTo(120 + i * 32, 280); ctx.lineTo(152 + i * 32, 280); ctx.lineTo(144 + i * 32, 310); ctx.lineTo(128 + i * 32, 310); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#3a2f6e'; ctx.fillRect(130, 310, 240, 120);
  ctx.fillStyle = '#e8a33d'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('SATE AYAM BU SARI', 250, 345);
  ctx.fillStyle = '#f3e2c0'; ctx.font = '15px sans-serif'; ctx.fillText('1 koin • panas-panas', 250, 372);
  // Smoke curls.
  ctx.strokeStyle = 'rgba(243,226,192,0.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(200 + i * 40, 300);
    ctx.quadraticCurveTo(210 + i * 40 + Math.sin(t / 500 + i) * 8, 260, 200 + i * 40, 225); ctx.stroke();
  }
  // The festival stage, dark until the three items are placed.
  ctx.fillStyle = '#2c1e5e'; ctx.fillRect(920, 420, 300, 110);
  ctx.fillStyle = '#4a3220'; ctx.fillRect(900, 400, 340, 24);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2; ctx.strokeRect(920, 420, 300, 110);
  ctx.fillStyle = GOLD; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('PANGGUNG FESTIVAL', 1070, 448);
  const spots = [['lentera', 1010], ['layang', 1070], ['kendang', 1130]];
  for (const [id, x] of spots) {
    if (state.placed.includes(id)) {
      drawItemIcon(ctx, id, x - 22, 460, 44);
    } else {
      ctx.strokeStyle = 'rgba(255,207,92,0.5)'; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.arc(x, 482, 20, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  lantern(ctx, 940, 200, 20, t, 1); lantern(ctx, 1200, 200, 20, t, 2);
}

function drawKitesScene(ctx, state, t) {
  // Kite rack with colourful kites, a big banyan tree, and kites in the sky.
  ctx.fillStyle = '#6b4a26'; ctx.fillRect(180, 200, 14, 300); ctx.fillRect(420, 200, 14, 300);
  ctx.fillRect(170, 200, 274, 14);
  const kiteColors = ['#e5484d', '#6fb7ff', '#7fd4a8', GOLD];
  for (let i = 0; i < 4; i++) {
    const x = 220 + i * 55, y = 250 + (i % 2) * 60;
    ctx.fillStyle = kiteColors[i];
    ctx.beginPath(); ctx.moveTo(x, y - 34); ctx.lineTo(x + 24, y); ctx.lineTo(x, y + 34); ctx.lineTo(x - 24, y); ctx.closePath(); ctx.fill();
  }
  // Banyan tree.
  ctx.fillStyle = '#4a2f1a'; ctx.fillRect(1120, 300, 34, 240);
  ctx.fillStyle = '#2f6b34'; ctx.beginPath(); ctx.arc(1137, 220, 90, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(1070, 270, 60, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(1205, 270, 60, 0, 7); ctx.fill();
  // Kites drifting in the night sky.
  for (let i = 0; i < 3; i++) {
    const x = 500 + i * 130 + Math.sin(t / 900 + i * 2) * 14;
    const y = 130 + i * 36 + Math.cos(t / 700 + i) * 8;
    ctx.fillStyle = kiteColors[(i + 1) % 4];
    ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x + 16, y); ctx.lineTo(x, y + 18); ctx.lineTo(x - 16, y); ctx.closePath(); ctx.fill();
  }
  // Thread basket.
  ctx.fillStyle = '#8a5a2b'; ctx.beginPath(); ctx.ellipse(975, 490, 70, 34, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.arc(950, 470, 16, 0, 7); ctx.fill();
  ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(980, 462, 16, 0, 7); ctx.fill();
  ctx.fillStyle = '#6fb7ff'; ctx.beginPath(); ctx.arc(1005, 472, 14, 0, 7); ctx.fill();
}

function drawBackground(ctx, state, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, '#0d0a2a'); g.addColorStop(0.6, '#1c1445'); g.addColorStop(1, '#2c1e5e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 560);
  stars(ctx, 12345);
  // Moon.
  ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(1120, 90, 34, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8d9a0'; ctx.beginPath(); ctx.arc(1108, 82, 8, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(1132, 100, 6, 0, 7); ctx.fill();
  stringLights(ctx, t);
  if (state.scene === 'gate') drawGateScene(ctx, state, t);
  else if (state.scene === 'stalls') drawStallsScene(ctx, state, t);
  else drawKitesScene(ctx, state, t);
  ground(ctx);
}

// --- Characters: readable by silhouette, one accent colour each. ---

function drawRani(ctx, p, t) {
  const bob = p.walking ? Math.sin(t / 90) * 3 : Math.sin(t / 600) * 1.5;
  const x = p.x, y = p.y + bob;
  ctx.save();
  if (p.facing < 0) { ctx.translate(x, 0); ctx.scale(-1, 1); ctx.translate(-x, 0); }
  // Dress (red accent) and head.
  ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(x - 22, y); ctx.lineTo(x - 12, y - 78); ctx.lineTo(x + 12, y - 78); ctx.lineTo(x + 22, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f5d76e'; ctx.fillRect(x - 12, y - 78, 24, 8);
  ctx.fillStyle = '#f2c79b'; ctx.fillRect(x - 8, y - 128, 16, 26);
  ctx.fillStyle = '#f2c79b'; ctx.beginPath(); ctx.arc(x, y - 132, 13, 0, 7); ctx.fill();
  // Dark hair with a bun and a gold hairpin.
  ctx.fillStyle = '#241608'; ctx.beginPath(); ctx.arc(x, y - 136, 14, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 150, 7, 0, 7); ctx.fill();
  ctx.fillStyle = GOLD; ctx.fillRect(x + 8, y - 148, 8, 3);
  // Eyes.
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x - 5, y - 132, 1.8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x + 5, y - 132, 1.8, 0, 7); ctx.fill();
  // Arms swing while walking.
  const swing = p.walking ? Math.sin(t / 90) * 10 : 0;
  ctx.strokeStyle = '#f2c79b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 10, y - 104); ctx.lineTo(x - 18, y - 84 + swing); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 10, y - 104); ctx.lineTo(x + 18, y - 84 - swing); ctx.stroke();
  // Feet.
  ctx.fillStyle = '#3a2f6e'; ctx.fillRect(x - 12, y - 6, 10, 6); ctx.fillRect(x + 2, y - 6, 10, 6);
  ctx.restore();
}

function drawNpc(ctx, npcId, h, t) {
  const cx = h.x + h.w / 2, base = h.y + h.h;
  const bob = Math.sin(t / 600 + h.x) * 2;
  ctx.save();
  if (npcId === 'guard') {
    ctx.fillStyle = '#2c3a6e'; ctx.fillRect(cx - 26, base - 170, 52, 110); // uniform
    ctx.fillStyle = '#1d2748'; ctx.fillRect(cx - 26, base - 60, 52, 60);
    ctx.fillStyle = '#f2c79b'; ctx.beginPath(); ctx.arc(cx, base - 186, 16, 0, 7); ctx.fill();
    ctx.fillStyle = '#1d2748'; ctx.beginPath(); ctx.arc(cx, base - 192, 17, Math.PI, 0); ctx.fill();
    ctx.fillRect(cx - 20, base - 196, 40, 8); // cap brim
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(cx, base - 190, 4, 0, 7); ctx.fill();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx - 6, base - 186, 2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 6, base - 186, 2, 0, 7); ctx.fill();
    // Lantern in hand.
    ctx.strokeStyle = '#f2c79b'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx + 24, base - 140); ctx.lineTo(cx + 44, base - 110); ctx.stroke();
    lantern(ctx, cx + 48, base - 96, 15, t, 1);
  } else if (npcId === 'sari') {
    ctx.fillStyle = '#2f6b34'; ctx.beginPath(); ctx.moveTo(cx - 34, base); ctx.lineTo(cx - 22, base - 120); ctx.lineTo(cx + 22, base - 120); ctx.lineTo(cx + 34, base); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7fd4a8'; ctx.fillRect(cx - 22, base - 120, 44, 14); // kebaya trim
    ctx.fillStyle = '#f2c79b'; ctx.beginPath(); ctx.arc(cx, base - 138, 15, 0, 7); ctx.fill();
    ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.arc(cx, base - 140, 17, Math.PI, 0); ctx.fill(); // kerudung
    ctx.fillStyle = '#e5484d'; ctx.fillRect(cx - 17, base - 140, 8, 26); ctx.fillRect(cx + 9, base - 140, 8, 26);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx - 5, base - 138, 2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 5, base - 138, 2, 0, 7); ctx.fill();
    // Skewer in hand.
    ctx.strokeStyle = '#caa06a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + 26, base - 90); ctx.lineTo(cx + 44, base - 120); ctx.stroke();
    ctx.fillStyle = '#d97b2f'; ctx.beginPath(); ctx.arc(cx + 40, base - 112, 7, 0, 7); ctx.fill();
  } else if (npcId === 'joko') {
    ctx.fillStyle = '#f3e2c0'; ctx.fillRect(cx - 20, base - 150, 40, 90); // striped shirt
    ctx.strokeStyle = RED; ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(cx - 20, base - 130 + i * 22); ctx.lineTo(cx + 20, base - 130 + i * 22); ctx.stroke(); }
    ctx.fillStyle = '#2c3a6e'; ctx.fillRect(cx - 20, base - 60, 40, 60);
    ctx.fillStyle = '#f2c79b'; ctx.beginPath(); ctx.arc(cx, base - 166, 15, 0, 7); ctx.fill();
    ctx.fillStyle = '#241608'; ctx.beginPath(); ctx.arc(cx, base - 170, 15, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx - 5, base - 166, 2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 5, base - 166, 2, 0, 7); ctx.fill();
    // Kendang beside him.
    ctx.fillStyle = '#b5773a'; ctx.beginPath(); ctx.ellipse(cx + 52, base - 22, 26, 16, 0.3, 0, 7); ctx.fill();
    ctx.fillStyle = '#f3e2c0'; ctx.beginPath(); ctx.ellipse(cx + 38, base - 30, 10, 9, 0.3, 0, 7); ctx.fill();
  } else if (npcId === 'layang') {
    ctx.fillStyle = '#8a6b3a'; ctx.beginPath(); ctx.moveTo(cx - 30, base); ctx.lineTo(cx - 18, base - 130); ctx.lineTo(cx + 18, base - 130); ctx.lineTo(cx + 30, base); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f3e2c0'; ctx.beginPath(); ctx.arc(cx, base - 148, 15, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, base - 138, 12, Math.PI, 0); ctx.fill(); // white beard
    ctx.fillStyle = '#e8d9a0'; ctx.beginPath(); ctx.arc(cx, base - 152, 16, Math.PI, 0); ctx.fill(); // peci
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx - 5, base - 148, 2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 5, base - 148, 2, 0, 7); ctx.fill();
    // Mini kite in hand.
    ctx.strokeStyle = '#f2c79b'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 20, base - 100); ctx.lineTo(cx - 46, base - 130); ctx.stroke();
    ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(cx - 46, base - 158); ctx.lineTo(cx - 28, base - 138); ctx.lineTo(cx - 46, base - 118); ctx.lineTo(cx - 64, base - 138); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  void bob;
}

function drawHotspotMarks(ctx, state, t) {
  for (const h of SCENES[state.scene].hotspots) {
    const active = state.hover === h.id || state.showLabels;
    if (!active) continue;
    const pulse = 0.5 + 0.3 * Math.sin(t / 300);
    ctx.save();
    ctx.strokeStyle = `rgba(255,207,92,${pulse})`;
    ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
    roundRect(ctx, h.x - 4, h.y - 4, h.w + 8, h.h + 8, 12); ctx.stroke();
    ctx.setLineDash([]);
    // Label pill above the hotspot.
    ctx.font = 'bold 15px sans-serif';
    const w = ctx.measureText(h.label).width + 22;
    const lx = Math.max(8, Math.min(1280 - w - 8, h.x + h.w / 2 - w / 2));
    const ly = Math.max(46, h.y - 34);
    ctx.fillStyle = 'rgba(20,18,51,0.92)'; roundRect(ctx, lx, ly, w, 26, 13); ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 1.5; roundRect(ctx, lx, ly, w, 26, 13); ctx.stroke();
    ctx.fillStyle = '#fff3c4'; ctx.textAlign = 'center'; ctx.fillText(h.label, lx + w / 2, ly + 18);
    ctx.restore();
  }
  // Cursor hint: what the selected item would do.
  if (state.selectedItem && state.hover) {
    const h = SCENES[state.scene].hotspots.find((x) => x.id === state.hover);
    if (h && (h.kind === 'npc' || h.kind === 'place')) {
      ctx.font = 'italic 14px sans-serif'; ctx.fillStyle = '#fff3c4'; ctx.textAlign = 'left';
      ctx.fillText(`Pakai ${ITEMS[state.selectedItem].name} pada ${h.label}`, 16, 500);
    }
  }
}

function drawTopBar(ctx, state) {
  ctx.fillStyle = 'rgba(13,10,42,0.85)'; ctx.fillRect(0, 0, 1280, 44);
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 17px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(`Lentera Terakhir — ${SCENES[state.scene].name}`, 14, 28);
  ctx.font = '15px sans-serif'; ctx.textAlign = 'center';
  const stepsText = `Langkah tersisa: ${state.stepsLeft}/${STEP_BUDGET}`;
  ctx.fillStyle = state.stepsLeft <= 15 ? RED : GOLD;
  ctx.fillText(stepsText, 640, 28);
  ctx.fillStyle = '#fff3c4';
  ctx.fillText(`Benda di panggung: ${state.placed.length}/3`, 830, 28);
  for (const [key, b] of Object.entries(TOP_BUTTONS)) {
    ctx.fillStyle = 'rgba(255,207,92,0.16)'; roundRect(ctx, b.x, b.y, b.w, b.h, 8); ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 1.5; roundRect(ctx, b.x, b.y, b.w, b.h, 8); ctx.stroke();
    ctx.fillStyle = '#fff3c4'; ctx.font = '14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(key === 'mute' && state.muted ? 'Suara: Off' : b.label, b.x + b.w / 2, b.y + 20);
  }
}

function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(13,10,42,0.92)'; ctx.fillRect(0, 664, 1280, 56);
  ctx.fillStyle = GOLD; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('TAS RANI', 16, 698);
  let x = 110;
  state.inventory.forEach((id, i) => {
    const selected = state.selectedItem === id;
    ctx.fillStyle = selected ? 'rgba(255,207,92,0.35)' : 'rgba(255,243,196,0.10)';
    roundRect(ctx, x, 670, 96, 44, 8); ctx.fill();
    ctx.strokeStyle = selected ? GOLD : 'rgba(255,243,196,0.4)';
    ctx.lineWidth = selected ? 2.5 : 1; roundRect(ctx, x, 670, 96, 44, 8); ctx.stroke();
    drawItemIcon(ctx, id, x + 2, 670, 44);
    ctx.fillStyle = '#fff3c4'; ctx.font = '13px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(ITEMS[id].short, x + 48, 690);
    ctx.fillStyle = 'rgba(255,243,196,0.7)'; ctx.font = '11px sans-serif';
    ctx.fillText(`[${i + 1}]`, x + 48, 706);
    x += 106;
  });
  if (state.inventory.length === 0) {
    ctx.fillStyle = 'rgba(255,243,196,0.7)'; ctx.font = '14px sans-serif';
    ctx.fillText('(kosong — semua sudah ditukar atau dipasang)', 110, 698);
  }
  ctx.fillStyle = 'rgba(255,243,196,0.7)'; ctx.font = '13px sans-serif'; ctx.textAlign = 'right';
  ctx.fillText('Klik benda lalu klik orang / panggung untuk menukar', 1264, 698);
}

function drawDialogue(ctx, state, ctrl) {
  const d = state.dialogue;
  if (!d) return;
  const b = DIALOGUE_BOX;
  ctx.fillStyle = 'rgba(13,10,42,0.94)'; roundRect(ctx, b.x, b.y, b.w, b.h, 12); ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2; roundRect(ctx, b.x, b.y, b.w, b.h, 12); ctx.stroke();
  ctx.fillStyle = GOLD; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(d.speaker, b.x + 18, b.y + 28);
  ctx.fillStyle = '#fff3c4'; ctx.font = '17px sans-serif';
  wrapText(ctx, visibleText(ctrl, d), b.x + 18, b.y + 54, b.w - 36, 24);
  if (ctrl.done) {
    for (const btn of optionButtons(d)) {
      ctx.fillStyle = btn.action === 'trade' ? RED : 'rgba(255,207,92,0.2)';
      roundRect(ctx, btn.x, btn.y, btn.w, btn.h, 8); ctx.fill();
      ctx.strokeStyle = GOLD; ctx.lineWidth = 1.5; roundRect(ctx, btn.x, btn.y, btn.w, btn.h, 8); ctx.stroke();
      ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(btn.label, btn.x + btn.w / 2, btn.y + 21);
    }
    if (d.options.length === 0) {
      ctx.fillStyle = 'rgba(255,243,196,0.65)'; ctx.font = '13px sans-serif'; ctx.textAlign = 'right';
      ctx.fillText('klik di mana saja untuk lanjut ▸', b.x + b.w - 16, b.y + b.h - 14);
    }
  }
}

function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy); line = w; yy += lh;
    } else line = test;
  }
  ctx.fillText(line, x, yy);
}

function drawEndScreen(ctx, state, t) {
  ctx.fillStyle = state.phase === 'won' ? 'rgba(13,10,42,0.82)' : 'rgba(20,8,8,0.85)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  if (state.phase === 'won') {
    // The dragon kite flying over the lit stage.
    const kx = 640 + Math.sin(t / 800) * 60, ky = 150 + Math.cos(t / 600) * 14;
    ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(kx, ky - 40); ctx.lineTo(kx + 44, ky); ctx.lineTo(kx, ky + 40); ctx.lineTo(kx - 44, ky); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(kx, ky + 40); ctx.quadraticCurveTo(kx - 30, ky + 110, kx + 10, ky + 170); ctx.stroke();
    lantern(ctx, 420, 300, 24, t, 0); lantern(ctx, 860, 300, 24, t, 2);
    ctx.fillStyle = GOLD; ctx.font = 'bold 52px sans-serif';
    ctx.fillText('FESTIVAL TERSELAMATKAN!', 640, 380);
    ctx.fillStyle = '#fff3c4'; ctx.font = '22px sans-serif';
    ctx.fillText('Lentera menyala, layang naga terbang, kendang berbunyi.', 640, 420);
    ctx.fillText('Pasar malam bersorak — semua karena Rani menukar dengan tepat.', 640, 450);
    ctx.font = '18px sans-serif';
    ctx.fillText(`Diselesaikan dalam ${state.stepsUsed} langkah • ${state.traded ? Object.values(state.traded).filter(Boolean).length : 0} kali tukar-menukar • ${state.placed.length}/3 benda di panggung`, 640, 490);
  } else {
    ctx.fillStyle = '#ff9d9d'; ctx.font = 'bold 52px sans-serif';
    ctx.fillText('PASAR TUTUP...', 640, 340);
    ctx.fillStyle = '#fff3c4'; ctx.font = '22px sans-serif';
    ctx.fillText('Lampu-lampu padam sebelum festival dimulai.', 640, 390);
    ctx.fillText('Tapi malam masih muda — Rani bisa mencoba lagi.', 640, 422);
    ctx.font = '18px sans-serif';
    ctx.fillText(`Benda di panggung: ${state.placed.length}/3 • Langkah terpakai: ${state.stepsUsed}`, 640, 470);
  }
  ctx.fillStyle = RED; roundRect(ctx, END_BUTTON.x, END_BUTTON.y, END_BUTTON.w, END_BUTTON.h, 10); ctx.fill();
  ctx.fillStyle = '#fff3c4'; ctx.font = 'bold 20px sans-serif';
  ctx.fillText('▶ Main lagi', 640, END_BUTTON.y + 34);
}

export function render(ctx, state, ctrl, t) {
  ctx.clearRect(0, 0, 1280, 720);
  if (state.phase === 'won' || state.phase === 'lost') {
    drawBackground(ctx, state, t);
    drawEndScreen(ctx, state, t);
    return;
  }
  drawBackground(ctx, state, t);
  drawHotspotMarks(ctx, state, t);
  for (const h of SCENES[state.scene].hotspots) {
    if (h.kind === 'npc') drawNpc(ctx, h.npc, h, t);
  }
  drawRani(ctx, state.player, t);
  drawTopBar(ctx, state);
  drawDialogue(ctx, state, ctrl);
  drawInventory(ctx, state);
}
