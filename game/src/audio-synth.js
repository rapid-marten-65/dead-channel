// audio-synth.js — WebAudio chimes, buzzes and static. No audio files.
let ctx = null;
export let muted = false;
export function toggleMute() { muted = !muted; return muted; }
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.12, when = 0, slide = 0) {
  if (muted) return;
  const a = ac(); if (!a) return;
  const t = a.currentTime + when;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  find(combo = 1) { const base = 620 + Math.min(combo, 8) * 60; tone(base, 0.14, 'triangle', 0.16); tone(base * 1.5, 0.2, 'sine', 0.12, 0.07); },
  wrong() { tone(150, 0.22, 'sawtooth', 0.1, 0, -70); },
  hint() { tone(980, 0.12, 'sine', 0.1); tone(1318, 0.16, 'sine', 0.1, 0.1); },
  flip() { tone(240, 0.05, 'square', 0.035, 0, 500); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.28, 'triangle', 0.15, i * 0.11)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'triangle', 0.13, i * 0.13)); },
  click() { tone(760, 0.05, 'square', 0.05); },
};
