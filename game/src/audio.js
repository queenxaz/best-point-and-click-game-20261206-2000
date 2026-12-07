// audio.js — tiny synthesized sounds, no audio files: a click blip, a
// trade chime, a win arpeggio. WebAudio only, created on first gesture.

let ctx = null;

export function ensureAudio(muted) {
  if (muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(ac, freq, at, dur, type, vol) {
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(ac.destination);
  o.start(at); o.stop(at + dur + 0.05);
}

export function playClick(muted) {
  const ac = ensureAudio(muted);
  if (!ac) return;
  tone(ac, 660, ac.currentTime, 0.07, 'triangle', 0.12);
}

export function playTrade(muted) {
  const ac = ensureAudio(muted);
  if (!ac) return;
  const t0 = ac.currentTime;
  tone(ac, 523, t0, 0.12, 'sine', 0.16);
  tone(ac, 659, t0 + 0.09, 0.12, 'sine', 0.16);
  tone(ac, 784, t0 + 0.18, 0.22, 'sine', 0.18);
}

export function playStep(muted) {
  const ac = ensureAudio(muted);
  if (!ac) return;
  tone(ac, 220, ac.currentTime, 0.05, 'triangle', 0.05);
}

export function playWin(muted) {
  const ac = ensureAudio(muted);
  if (!ac) return;
  const t0 = ac.currentTime;
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(ac, f, t0 + i * 0.11, 0.3, 'sine', 0.16));
}
