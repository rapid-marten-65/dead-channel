// hud.js — poster header, big TO-FIND counter, buttons, menu/end overlays.
// Green means one thing only: progress (found markers, progress bar).
import { CHANNELS } from './channels.js';
import { LAYOUT } from './panel-renderer.js';

export const BUTTONS = [
  { id: 'hint', x: 20, y: 644, w: 168, h: 56, label: 'HINT  H' },
  { id: 'blink', x: 202, y: 644, w: 252, h: 56, label: 'HOLD SPACE · BLINK' },
  { id: 'mag', x: 468, y: 644, w: 196, h: 56, label: 'MAGNIFIER  M' },
  { id: 'menu', x: 1092, y: 644, w: 168, h: 56, label: 'CHANNELS' },
];

function text(c, s, x, y, size, fill, align = 'left') {
  c.fillStyle = fill; c.font = `900 ${size}px Arial Black, Arial, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

export function drawHud(c, state, t) {
  const ch = state.channel;
  const total = ch.diffs.length, found = state.found.size, left = total - found;
  c.fillStyle = '#101016'; c.fillRect(0, 0, LAYOUT.W, LAYOUT.H);
  // colour-bar strip across the very top, like a test card
  const bars = ['#c9c9c9', '#f4d35e', '#2ec4b6', '#3a86ff', '#8338ec', '#ff006e', '#e63946'];
  bars.forEach((col, i) => { c.fillStyle = col; c.fillRect((LAYOUT.W / 7) * i, 0, LAYOUT.W / 7 + 1, 10); });
  text(c, 'DEAD', 24, 42, 44, '#f2e7cf');
  text(c, 'CHANNEL', 24, 84, 44, ch.accent);
  text(c, 'CH ' + ch.ch, 330, 42, 40, '#ffffff');
  text(c, ch.name, 330, 84, 34, ch.accent);
  // score / combo / clock
  text(c, 'SCORE ' + state.score, 650, 42, 26, '#ffffff');
  if (state.combo > 1) text(c, 'COMBO ×' + state.combo, 650, 84, 26, '#ffd23f');
  const low = state.timeLeft < 30 && state.mode === 'play';
  text(c, fmtTime(state.timeLeft), 1010, 52, 52, low ? '#e63946' : '#ffffff', 'right');
  // the giant counter: how many lies remain
  text(c, String(left), 1152, 56, 92, '#ffffff', 'right');
  text(c, 'TO', 1170, 36, 30, '#1ed760');
  text(c, 'FIND', 1170, 74, 30, '#1ed760');
  text(c, `FOUND ${found}/${total}`, 1010, 96, 18, '#9aa3b2', 'right');
  // bottom bar
  for (const b of BUTTONS) {
    const active = (b.id === 'blink' && state.blink.active) || (b.id === 'mag' && state.mag.on);
    c.fillStyle = active ? '#1ed760' : '#23232e';
    c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 12); c.fill();
    c.strokeStyle = '#3a3a48'; c.lineWidth = 2; c.stroke();
    const label = b.id === 'hint' ? `HINT ×${state.hints}  H` : b.label;
    text(c, label, b.x + b.w / 2, b.y + b.h / 2 + 1, 20, active ? '#0a2e16' : '#f2e7cf', 'center');
  }
  // blink meter + progress between buttons
  text(c, 'BLINK', 692, 656, 15, '#9aa3b2');
  c.fillStyle = '#23232e'; c.beginPath(); c.roundRect(692, 668, 180, 14, 7); c.fill();
  c.fillStyle = state.blink.meter > 25 ? '#ffd23f' : '#e63946';
  c.beginPath(); c.roundRect(692, 668, 180 * state.blink.meter / 100, 14, 7); c.fill();
  text(c, 'FOUND', 892, 656, 15, '#9aa3b2');
  c.fillStyle = '#23232e'; c.beginPath(); c.roundRect(892, 668, 180, 14, 7); c.fill();
  c.fillStyle = '#1ed760';
  c.beginPath(); c.roundRect(892, 668, 180 * found / total, 14, 7); c.fill();
}

export function drawToast(c, state, t) {
  if (!state.toast || t >= state.toastUntil) return;
  c.fillStyle = 'rgba(10,10,16,.9)';
  const w = 40 + state.toast.length * 12;
  c.beginPath(); c.roundRect(640 - w / 2, 576, w, 42, 12); c.fill();
  c.strokeStyle = '#1ed760'; c.lineWidth = 2; c.stroke();
  text(c, state.toast, 640, 598, 21, '#1ed760', 'center');
}

export function drawMenu(c, state, t) {
  c.fillStyle = 'rgba(8,8,14,.9)'; c.fillRect(0, 0, LAYOUT.W, LAYOUT.H);
  text(c, 'DEAD CHANNEL', 640, 92, 84, '#f2e7cf', 'center');
  text(c, '12 LIES ON LIVE TV — SPOT EVERY ONE', 640, 152, 28, '#e63946', 'center');
  text(c, 'ON AIR vs TAPE: click a difference on either picture. Hold SPACE to blink-flip the panels.', 640, 196, 21, '#9aa3b2', 'center');
  CHANNELS.forEach((ch, i) => {
    const x = 70 + (i % 3) * 400, y = 240 + Math.floor(i / 3) * 190;
    c.fillStyle = '#1b1b26'; c.beginPath(); c.roundRect(x, y, 370, 160, 18); c.fill();
    c.strokeStyle = ch.accent; c.lineWidth = 4; c.stroke();
    text(c, 'CH ' + ch.ch, x + 28, y + 46, 44, ch.accent);
    text(c, ch.name, x + 28, y + 92, 28, '#ffffff');
    const save = state.save[i];
    const stars = save ? '★'.repeat(save.stars) + '☆'.repeat(3 - save.stars) : '☆☆☆';
    text(c, `${ch.diffs.length} lies · ${stars}`, x + 28, y + 128, 21, '#ffd23f');
    state.menuRects[i] = { x, y, w: 370, h: 160 };
  });
  text(c, 'Keys 1–6 pick a channel · H hint · M magnifier · P pause · N mute', 640, 672, 20, '#9aa3b2', 'center');
}

export function drawEnd(c, state) {
  c.fillStyle = 'rgba(8,8,14,.86)'; c.fillRect(0, 0, LAYOUT.W, LAYOUT.H);
  const win = state.mode === 'win';
  text(c, win ? 'SIGNAL CLEAN!' : 'SIGNAL LOST', 640, 230, 88, win ? '#1ed760' : '#e63946', 'center');
  text(c, win
    ? `Every lie on CH ${state.channel.ch} found with ${fmtTime(state.timeLeft)} to spare.`
    : `${state.channel.diffs.length - state.found.size} lies stayed on air. The tape keeps them.`,
    640, 310, 27, '#f2e7cf', 'center');
  if (win) text(c, '★'.repeat(state.stars) + '☆'.repeat(3 - state.stars), 640, 376, 64, '#ffd23f', 'center');
  text(c, 'SCORE ' + state.score, 640, 448, 36, '#ffffff', 'center');
  text(c, 'ENTER next channel · R replay · L channel guide', 640, 520, 23, '#9aa3b2', 'center');
}

export function drawPause(c) {
  c.fillStyle = 'rgba(8,8,14,.78)'; c.fillRect(0, 0, LAYOUT.W, LAYOUT.H);
  text(c, 'PAUSED', 640, 330, 80, '#f2e7cf', 'center');
  text(c, 'P to resume', 640, 410, 26, '#9aa3b2', 'center');
}
