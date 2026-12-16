// paint-testcard.js — CH 03 TEST CARD: colour bars, clock, geometry poster.
import { rr, circ, ring, tri, line, txt, star, clockFace, checker, scanlines } from './paint-kit.js';

export const TESTCARD_DIFFS = [
  { id: 'bar', x: 241, y: 62, r: 34, label: 'a colour bar changed' },
  { id: 'clock', x: 512, y: 128, r: 40, label: 'the clock tells another time' },
  { id: 'star', x: 306, y: 238, r: 42, label: 'the centre star changed colour' },
  { id: 'word', x: 150, y: 150, r: 44, label: 'the caption changed a letter' },
  { id: 'chan', x: 548, y: 52, r: 34, label: 'the channel number changed' },
  { id: 'tri', x: 92, y: 300, r: 38, label: 'the triangle flipped' },
  { id: 'dots', x: 512, y: 300, r: 40, label: 'a dot went missing' },
  { id: 'check', x: 92, y: 428, r: 42, label: 'the checkerboard swapped' },
  { id: 'cross', x: 430, y: 428, r: 38, label: 'the crosshair moved' },
  { id: 'ringc', x: 306, y: 428, r: 36, label: 'the small ring changed colour' },
  { id: 'bell', x: 190, y: 428, r: 36, label: 'the bell lost its clapper' },
  { id: 'arrow', x: 520, y: 428, r: 36, label: 'the arrow points the other way' },
];

export function paintTestCard(c, alt) {
  c.fillStyle = '#f2e7cf'; c.fillRect(0, 0, 612, 510);
  // colour bars
  const bars = ['#c9c9c9', '#f4d35e', '#2ec4b6', '#3a86ff', '#8338ec', '#ff006e', '#e63946'];
  bars.forEach((col, i) => {
    c.fillStyle = i === 3 && alt('bar') ? '#06d6a0' : col;
    c.fillRect(24 + i * 62, 22, 62, 80);
  });
  c.strokeStyle = '#16161c'; c.lineWidth = 5; c.strokeRect(24, 22, 434, 80);
  txt(c, alt('chan') ? '08' : '03', 548, 52, 52, '#16161c');
  txt(c, 'CH', 548, 92, 20, '#e63946');
  txt(c, alt('word') ? 'TEST CORD' : 'TEST CARD', 150, 150, 40, '#16161c');
  txt(c, 'PLEASE STAND BY', 150, 186, 19, '#e63946');
  clockFace(c, 512, 150, 44, alt('clock') ? 2.6 : 0.9, alt('clock') ? 5.2 : 3.4);
  // centre geometry
  ring(c, 306, 238, 86, '#16161c', 6);
  ring(c, 306, 238, 64, '#3a86ff', 10);
  circ(c, 306, 238, 46, '#16161c');
  star(c, 306, 238, 36, alt('star') ? '#2ec4b6' : '#f4d35e');
  line(c, 196, 238, 416, 238, 'rgba(22,22,28,.35)', 3);
  line(c, 306, 128, 306, 348, 'rgba(22,22,28,.35)', 3);
  // side shapes
  if (alt('tri')) tri(c, 92, 332, 52, 268, 132, 268, '#ff006e');
  else tri(c, 92, 268, 52, 332, 132, 332, '#ff006e');
  txt(c, 'A', 92, 356, 22, '#16161c');
  const dotCols = ['#e63946', '#f4d35e', '#2ec4b6', '#3a86ff', '#8338ec', '#ff006e'];
  dotCols.forEach((col, i) => {
    if (alt('dots') && i === 4) return;
    circ(c, 452 + (i % 3) * 56, 272 + Math.floor(i / 3) * 56, 21, col);
  });
  txt(c, 'B', 512, 356, 22, '#16161c');
  // bottom strip
  c.fillStyle = '#16161c'; c.fillRect(24, 382, 564, 104);
  checker(c, 44, 398, 96, 72, 24, alt('check') ? '#f2e7cf' : '#16161c', alt('check') ? '#16161c' : '#f2e7cf');
  // bell
  c.beginPath(); c.arc(190, 428, 30, Math.PI, 0); c.closePath();
  c.fillStyle = '#f4d35e'; c.fill();
  rr(c, 156, 428, 68, 12, 6, '#f4d35e');
  if (!alt('bell')) circ(c, 190, 452, 9, '#e63946');
  circ(c, 190, 392, 8, '#f4d35e');
  ring(c, 306, 434, 30, alt('ringc') ? '#ff006e' : '#2ec4b6', 11);
  circ(c, 306, 434, 8, '#f2e7cf');
  const cx = alt('cross') ? 452 : 430;
  ring(c, cx, 434, 26, '#f2e7cf', 5);
  line(c, cx - 34, 434, cx + 34, 434, '#e63946', 5);
  line(c, cx, 400, cx, 468, '#e63946', 5);
  const dir = alt('arrow') ? -1 : 1;
  line(c, 520 - 26 * dir, 434, 520 + 18 * dir, 434, '#f4d35e', 10);
  tri(c, 520 + 34 * dir, 434, 520 + 8 * dir, 416, 520 + 8 * dir, 452, '#f4d35e');
  txt(c, '625 LINES · PAL', 306, 372, 17, '#16161c');
  scanlines(c, 612, 510, 0.04);
}
