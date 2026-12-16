// paint-moon.js — CH 19 MOON LANDING: live from the surface, allegedly.
import { rr, circ, ell, tri, line, txt, star, scanlines } from './paint-kit.js';

export const MOON_DIFFS = [
  { id: 'flag', x: 452, y: 300, r: 42, label: 'the flag changed colour' },
  { id: 'earth', x: 110, y: 104, r: 46, label: 'a continent changed colour' },
  { id: 'visor', x: 306, y: 330, r: 38, label: 'the visor changed colour' },
  { id: 'star', x: 500, y: 90, r: 36, label: 'a bright star vanished' },
  { id: 'window', x: 150, y: 300, r: 38, label: 'the lander window went dark' },
  { id: 'antenna', x: 150, y: 196, r: 34, label: 'the antenna light changed' },
  { id: 'crater', x: 500, y: 440, r: 42, label: 'a crater vanished' },
  { id: 'print', x: 380, y: 452, r: 38, label: 'a footprint vanished' },
  { id: 'ring', x: 540, y: 180, r: 40, label: 'the planet ring flipped' },
  { id: 'badge', x: 306, y: 408, r: 34, label: 'the chest badge changed' },
  { id: 'clock', x: 70, y: 452, r: 44, label: 'the mission clock changed' },
  { id: 'word', x: 306, y: 52, r: 52, label: 'the headline changed' },
];

export function paintMoon(c, alt) {
  c.fillStyle = '#070812'; c.fillRect(0, 0, 612, 510);
  // stars (seeded by index, identical on both panels)
  for (let i = 0; i < 90; i++) {
    const x = (i * 137 + 41) % 612, y = (i * 89 + 23) % 330;
    circ(c, x, y, i % 7 === 0 ? 2.6 : 1.5, i % 5 ? '#ffffff' : '#bfe9ff');
  }
  if (!alt('star')) star(c, 500, 90, 17, '#ffd23f');
  star(c, 392, 140, 11, '#ffffff'); star(c, 250, 80, 10, '#bfe9ff');
  // earth
  circ(c, 110, 104, 52, '#3a86ff');
  ell(c, 92, 88, 26, 16, alt('earth') ? '#f77f00' : '#06d6a0', -0.5);
  ell(c, 128, 124, 20, 13, '#06d6a0', 0.4);
  ell(c, 84, 128, 14, 9, '#ffffff', 0.2);
  c.beginPath(); c.arc(110, 104, 52, 0, Math.PI * 2);
  c.strokeStyle = '#bfe9ff'; c.lineWidth = 3; c.stroke();
  // ringed planet
  circ(c, 540, 180, 26, '#f2c29b');
  c.beginPath();
  c.ellipse(540, 180, 48, 13, alt('ring') ? -0.45 : 0.45, 0, Math.PI * 2);
  c.strokeStyle = '#ffd23f'; c.lineWidth = 7; c.stroke();
  txt(c, alt('word') ? 'MOON LANDING?' : 'MOON LANDING', 306, 52, 38, '#ffffff');
  rr(c, 248, 76, 116, 30, 8, '#e63946');
  txt(c, '● LIVE', 306, 92, 21, '#ffffff');
  // ground
  c.beginPath(); c.moveTo(0, 400);
  c.bezierCurveTo(160, 368, 330, 392, 612, 376);
  c.lineTo(612, 510); c.lineTo(0, 510); c.closePath();
  c.fillStyle = '#9aa3b2'; c.fill();
  ell(c, 120, 462, 54, 13, '#7d8698'); ell(c, 330, 486, 70, 14, '#7d8698');
  if (!alt('crater')) { ell(c, 500, 440, 46, 15, '#6e7789'); ell(c, 500, 436, 34, 10, '#8b95a9'); }
  // lander
  line(c, 104, 356, 78, 404, '#ffd23f', 8); line(c, 196, 356, 224, 404, '#ffd23f', 8);
  rr(c, 64, 400, 42, 10, 5, '#ffd23f'); rr(c, 198, 400, 42, 10, 5, '#ffd23f');
  c.beginPath();
  c.moveTo(96, 356); c.lineTo(112, 262); c.lineTo(188, 262); c.lineTo(204, 356); c.closePath();
  c.fillStyle = '#d9dee8'; c.fill(); c.strokeStyle = '#16161c'; c.lineWidth = 4; c.stroke();
  rr(c, 112, 262, 76, 22, 6, '#f77f00');
  circ(c, 150, 312, 24, alt('window') ? '#16161c' : '#7ee8fa');
  c.beginPath(); c.arc(150, 312, 24, 0, Math.PI * 2); c.strokeStyle = '#16161c'; c.lineWidth = 4; c.stroke();
  if (!alt('window')) circ(c, 141, 303, 7, '#ffffff');
  line(c, 150, 262, 150, 206, '#d9dee8', 5);
  circ(c, 150, 196, 11, alt('antenna') ? '#06d6a0' : '#e63946');
  txt(c, '19', 150, 342, 22, '#16161c');
  // astronaut
  circ(c, 306, 330, 34, '#ffffff');
  ell(c, 306, 334, 24, 20, alt('visor') ? '#8338ec' : '#f77f00');
  ell(c, 297, 326, 9, 6, 'rgba(255,255,255,.8)', -0.5);
  rr(c, 272, 366, 68, 74, 18, '#ffffff');
  rr(c, 288, 392, 36, 30, 6, '#d9dee8');
  circ(c, 297, 401, 8, alt('badge') ? '#3a86ff' : '#e63946');
  circ(c, 313, 401, 5, '#06d6a0'); circ(c, 305, 413, 5, '#ffd23f');
  line(c, 276, 380, 240, 420, '#ffffff', 17); line(c, 336, 380, 374, 348, '#ffffff', 17);
  circ(c, 374, 348, 12, '#ffffff');
  rr(c, 278, 438, 22, 44, 9, '#ffffff'); rr(c, 314, 438, 22, 44, 9, '#ffffff');
  // flag
  line(c, 420, 268, 420, 420, '#d9dee8', 6);
  c.beginPath();
  c.moveTo(420, 272); c.bezierCurveTo(452, 258, 478, 282, 510, 268);
  c.lineTo(510, 322); c.bezierCurveTo(478, 336, 452, 312, 420, 326); c.closePath();
  c.fillStyle = alt('flag') ? '#3a86ff' : '#e63946'; c.fill();
  star(c, 452, 298, 15, '#ffffff');
  txt(c, 'TV', 486, 298, 20, '#ffffff');
  // footprints
  ell(c, 356, 470, 15, 7, '#6e7789', 0.4);
  if (!alt('print')) ell(c, 392, 452, 15, 7, '#6e7789', 0.4);
  ell(c, 428, 470, 15, 7, '#6e7789', 0.4);
  // mission clock
  rr(c, 18, 428, 104, 48, 9, '#16161c');
  txt(c, alt('clock') ? 'T+ 09:41' : 'T+ 04:19', 70, 453, 24, '#06d6a0');
  scanlines(c, 612, 510, 0.05);
}
