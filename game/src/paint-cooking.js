// paint-cooking.js — CH 23 COOKING LIVE: chef, pot, shelves of jars.
import { rr, circ, ell, tri, line, txt, heart, clockFace, scanlines } from './paint-kit.js';

export const COOKING_DIFFS = [
  { id: 'jar', x: 134, y: 122, r: 38, label: 'a jar changed colour' },
  { id: 'clock', x: 512, y: 110, r: 40, label: 'the kitchen clock changed' },
  { id: 'hat', x: 306, y: 178, r: 40, label: 'the chef hat stripe changed' },
  { id: 'tomato', x: 164, y: 346, r: 38, label: 'a tomato vanished' },
  { id: 'flame', x: 306, y: 430, r: 42, label: 'the flame changed colour' },
  { id: 'steam', x: 306, y: 300, r: 42, label: 'the steam heart vanished' },
  { id: 'pepper', x: 470, y: 330, r: 38, label: 'the pepper changed colour' },
  { id: 'eggs', x: 470, y: 430, r: 40, label: 'an egg went missing' },
  { id: 'spoon', x: 410, y: 240, r: 38, label: 'the spoon vanished' },
  { id: 'recipe', x: 110, y: 430, r: 42, label: 'the recipe number changed' },
  { id: 'bow', x: 306, y: 252, r: 34, label: 'the neckerchief changed colour' },
  { id: 'sign', x: 306, y: 52, r: 52, label: 'the show sign changed' },
];

export function paintCooking(c, alt) {
  c.fillStyle = '#f7e3c3'; c.fillRect(0, 0, 612, 510);
  // tiles
  c.strokeStyle = 'rgba(180,120,60,.25)'; c.lineWidth = 2;
  for (let x = 0; x <= 612; x += 51) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 510); c.stroke(); }
  for (let y = 0; y <= 510; y += 51) { c.beginPath(); c.moveTo(0, y); c.lineTo(612, y); c.stroke(); }
  rr(c, 156, 24, 300, 56, 12, '#a4133c');
  txt(c, alt('sign') ? 'COOKING DEAD' : 'COOKING LIVE', 306, 53, 34, '#fff8e7');
  // shelves with jars
  const jarCols = ['#e63946', '#f77f00', '#2ec4b6', '#8338ec'];
  jarCols.forEach((col, i) => {
    const x = 62 + i * 52;
    rr(c, x, 96, 40, 52, 8, i === 1 && alt('jar') ? '#3a86ff' : col);
    rr(c, x + 4, 86, 32, 12, 5, '#7a4a2b');
    circ(c, x + 20, 122, 11, 'rgba(255,255,255,.55)');
  });
  rr(c, 44, 148, 240, 12, 6, '#7a4a2b');
  clockFace(c, 512, 110, 42, alt('clock') ? 4.4 : 1.8, alt('clock') ? 0.6 : 4.9);
  // hanging pans
  [430, 486, 542].forEach((x, i) => {
    line(c, x, 168, x, 196, '#555', 5);
    circ(c, x, 224, 27, i === 1 ? '#8d99ae' : '#5a6272');
    circ(c, x, 224, 19, '#39404d');
  });
  // chef
  circ(c, 306, 216, 42, '#f2c29b');
  ell(c, 306, 158, 52, 40, '#ffffff');
  circ(c, 268, 138, 28, '#ffffff'); circ(c, 344, 138, 28, '#ffffff'); circ(c, 306, 124, 32, '#ffffff');
  rr(c, 258, 176, 96, 22, 8, alt('hat') ? '#2ec4b6' : '#e63946');
  circ(c, 290, 212, 5, '#16161c'); circ(c, 322, 212, 5, '#16161c');
  ell(c, 274, 230, 11, 7, '#f4a7a7'); ell(c, 338, 230, 11, 7, '#f4a7a7');
  c.beginPath(); c.arc(306, 228, 16, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#16161c'; c.lineWidth = 4; c.stroke();
  tri(c, 306, 286, 278, 252, 334, 252, alt('bow') ? '#ffd23f' : '#e63946');
  rr(c, 248, 282, 116, 96, 20, '#ffffff');
  circ(c, 306, 316, 6, '#16161c'); circ(c, 306, 342, 6, '#16161c');
  line(c, 256, 300, 208, 348, '#ffffff', 22); line(c, 356, 300, 404, 262, '#ffffff', 22);
  circ(c, 404, 262, 13, '#f2c29b');
  if (!alt('spoon')) {
    line(c, 404, 262, 438, 214, '#7a4a2b', 8);
    ell(c, 444, 202, 14, 20, '#c0c8d4', 0.6);
  }
  // counter
  c.fillStyle = '#7a4a2b'; c.fillRect(0, 378, 612, 132);
  c.fillStyle = '#96603a'; c.fillRect(0, 378, 612, 18);
  // pot + flame
  const flame = alt('flame') ? '#3a86ff' : '#f77f00';
  for (let i = -1; i <= 1; i++) {
    tri(c, 306 + i * 34, 402, 288 + i * 34, 448, 324 + i * 34, 448, flame);
    tri(c, 306 + i * 34, 420, 296 + i * 34, 448, 316 + i * 34, 448, '#ffd23f');
  }
  rr(c, 224, 330, 164, 78, 16, '#39404d');
  rr(c, 214, 318, 184, 24, 12, '#5a6272');
  ell(c, 306, 320, 78, 12, '#e63946');
  circ(c, 272, 318, 9, '#ffd23f'); circ(c, 330, 322, 8, '#06d6a0'); circ(c, 306, 316, 7, '#ffffff');
  if (!alt('steam')) heart(c, 306, 288, 20, '#ff8fab');
  c.beginPath(); c.arc(262, 292, 16, Math.PI * 0.9, Math.PI * 1.9);
  c.strokeStyle = 'rgba(120,120,140,.7)'; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(350, 292, 16, Math.PI * 1.1, Math.PI * 2.1); c.stroke();
  // vegetables
  circ(c, 104, 344, 26, '#e63946'); starLeaf(c, 104, 320);
  if (!alt('tomato')) { circ(c, 164, 350, 24, '#e63946'); starLeaf(c, 164, 326); }
  circ(c, 134, 366, 20, '#ff5964'); starLeaf(c, 134, 348);
  ell(c, 470, 344, 26, 32, alt('pepper') ? '#ffd23f' : '#06d6a0');
  rr(c, 460, 306, 20, 16, 6, '#2d6a4f');
  ell(c, 524, 352, 20, 28, '#f77f00', 0.3); line(c, 524, 326, 524, 312, '#2d6a4f', 6);
  // recipe card
  rr(c, 52, 402, 116, 84, 10, '#fff8e7');
  txt(c, 'RECIPE', 110, 420, 17, '#a4133c');
  txt(c, alt('recipe') ? 'No 9' : 'No 3', 110, 450, 36, '#16161c');
  // eggs
  ell(c, 436, 440, 20, 26, '#fff8e7'); ell(c, 478, 444, 20, 26, '#f7e3c3');
  if (!alt('eggs')) ell(c, 518, 440, 20, 26, '#fff8e7');
  rr(c, 414, 458, 140, 16, 8, '#5a6272');
  scanlines(c, 612, 510, 0.035);
}
function starLeaf(c, x, y) {
  tri(c, x, y - 12, x - 14, y + 4, x + 14, y + 4, '#2d6a4f');
}
