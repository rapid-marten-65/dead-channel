// paint-gameshow.js — CH 11 GAME SHOW: prize wheel, bulbs, score board.
import { rr, circ, tri, line, txt, star, bulbRow, scanlines } from './paint-kit.js';

export const GAMESHOW_DIFFS = [
  { id: 'wheel', x: 292, y: 186, r: 42, label: 'a wheel segment changed colour' },
  { id: 'score', x: 478, y: 96, r: 48, label: 'the score changed' },
  { id: 'bulb', x: 306, y: 44, r: 34, label: 'a marquee bulb went dark' },
  { id: 'prize', x: 478, y: 230, r: 44, label: 'the prize word changed' },
  { id: 'stars', x: 100, y: 420, r: 42, label: 'a star vanished' },
  { id: 'pointer', x: 212, y: 74, r: 34, label: 'the pointer changed colour' },
  { id: 'coins', x: 478, y: 360, r: 42, label: 'the coin stack shrank' },
  { id: 'curtain', x: 56, y: 220, r: 40, label: 'the curtain stripe changed' },
  { id: 'mic', x: 356, y: 420, r: 38, label: 'the microphone vanished' },
  { id: 'car', x: 150, y: 330, r: 46, label: 'the prize car changed colour' },
  { id: 'ticket', x: 540, y: 448, r: 38, label: 'the ticket number changed' },
  { id: 'hat', x: 356, y: 300, r: 38, label: 'the host hat changed colour' },
];

export function paintGameShow(c, alt) {
  const g = c.createLinearGradient(0, 0, 0, 510);
  g.addColorStop(0, '#3b0a4f'); g.addColorStop(1, '#7b1163');
  c.fillStyle = g; c.fillRect(0, 0, 612, 510);
  // curtains
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? '#a4133c' : '#c9184a';
    c.fillRect(i * 22, 0, 22, 510); c.fillRect(612 - (i + 1) * 22, 0, 22, 510);
  }
  if (alt('curtain')) { c.fillStyle = '#ffd23f'; c.fillRect(44, 0, 22, 510); }
  bulbRow(c, 130, 482, 44, 10, '#ffd23f', '#4a2b12', alt('bulb') ? 5 : -1);
  // wheel
  const cols = ['#e63946', '#ffd23f', '#2ec4b6', '#3a86ff', '#ff006e', '#f77f00', '#8338ec', '#06d6a0'];
  for (let i = 0; i < 8; i++) {
    c.beginPath(); c.moveTo(212, 220);
    c.arc(212, 220, 128, (i * Math.PI) / 4 - Math.PI / 2, ((i + 1) * Math.PI) / 4 - Math.PI / 2);
    c.closePath();
    c.fillStyle = i === 1 && alt('wheel') ? '#16161c' : cols[i]; c.fill();
    c.strokeStyle = '#fff8e7'; c.lineWidth = 4; c.stroke();
    const a = ((i + 0.5) * Math.PI) / 4 - Math.PI / 2;
    txt(c, String((i + 1) * 100), 212 + Math.cos(a) * 92, 220 + Math.sin(a) * 92, 21, '#ffffff');
  }
  circ(c, 212, 220, 34, '#fff8e7'); txt(c, '★', 212, 222, 34, '#e63946');
  tri(c, 212, 96, 192, 64, 232, 64, alt('pointer') ? '#2ec4b6' : '#ffd23f');
  line(c, 212, 348, 170, 420, '#fff8e7', 10); line(c, 212, 348, 254, 420, '#fff8e7', 10);
  // score board
  rr(c, 386, 62, 184, 74, 12, '#16161c');
  txt(c, 'SCORE', 478, 82, 17, '#ffd23f');
  txt(c, alt('score') ? '9000' : '5000', 478, 112, 42, '#06d6a0');
  // prize sign
  rr(c, 392, 196, 172, 72, 12, '#ffd23f');
  txt(c, 'TOP PRIZE', 478, 216, 17, '#7b1163');
  txt(c, alt('prize') ? 'A CAT' : 'A CAR', 478, 246, 34, '#16161c');
  // host
  circ(c, 356, 330, 30, '#f2c29b');
  c.beginPath(); c.arc(356, 306, 34, Math.PI, 0); c.closePath();
  c.fillStyle = alt('hat') ? '#2ec4b6' : '#e63946'; c.fill();
  rr(c, 316, 300, 80, 12, 6, alt('hat') ? '#2ec4b6' : '#e63946');
  circ(c, 345, 328, 4, '#16161c'); circ(c, 367, 328, 4, '#16161c');
  c.beginPath(); c.arc(356, 338, 13, 0.1 * Math.PI, 0.9 * Math.PI);
  c.strokeStyle = '#16161c'; c.lineWidth = 4; c.stroke();
  rr(c, 322, 362, 68, 86, 16, '#3a86ff');
  tri(c, 356, 362, 340, 362, 356, 398, '#ffffff');
  tri(c, 356, 362, 372, 362, 356, 398, '#ffffff');
  if (!alt('mic')) {
    line(c, 392, 392, 362, 420, '#16161c', 7);
    circ(c, 398, 386, 15, '#16161c');
    txt(c, '11', 398, 387, 15, '#ffd23f');
  }
  // prize car silhouette
  const carCol = alt('car') ? '#3a86ff' : '#e63946';
  rr(c, 96, 322, 118, 30, 12, carCol);
  c.beginPath(); c.moveTo(118, 324); c.lineTo(140, 296); c.lineTo(182, 296); c.lineTo(198, 324); c.closePath();
  c.fillStyle = carCol; c.fill();
  rr(c, 144, 302, 34, 20, 5, '#bfe9ff');
  circ(c, 124, 354, 15, '#16161c'); circ(c, 188, 354, 15, '#16161c');
  circ(c, 124, 354, 6, '#fff8e7'); circ(c, 188, 354, 6, '#fff8e7');
  // stars row
  for (let i = 0; i < 3; i++) {
    if (alt('stars') && i === 1) continue;
    star(c, 64 + i * 40, 420, 18, '#ffd23f');
  }
  // coins
  const stack = alt('coins') ? 3 : 6;
  for (let i = 0; i < stack; i++) {
    ellCoin(c, 478, 404 - i * 15);
  }
  txt(c, '$', 478, 404 - (stack - 1) * 15, 20, '#7a4a00');
  // ticket
  rr(c, 476, 424, 128, 48, 8, '#fff8e7');
  txt(c, alt('ticket') ? 'No 777' : 'No 111', 540, 449, 26, '#a4133c');
  txt(c, 'CH 11', 540, 44, 24, '#ffd23f');
  scanlines(c, 612, 510, 0.04);
}
function ellCoin(c, x, y) {
  c.beginPath(); c.ellipse(x, y, 40, 13, 0, 0, Math.PI * 2);
  c.fillStyle = '#ffd23f'; c.fill();
  c.strokeStyle = '#c98a00'; c.lineWidth = 3; c.stroke();
}
