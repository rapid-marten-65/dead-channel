// paint-kit.js — tiny canvas helpers every channel painter shares.
// All channel art is procedural: shapes, numbers and labels drawn in code.

export const PANEL_W = 612;
export const PANEL_H = 510;

export function rr(c, x, y, w, h, r, fill) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function ring(c, x, y, r, stroke, w = 4) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = stroke; c.lineWidth = w; c.stroke();
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function line(c, x1, y1, x2, y2, stroke, w = 4) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function txt(c, s, x, y, size, fill, align = 'center', weight = 900, font = 'Arial Black, Arial, sans-serif') {
  c.fillStyle = fill;
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
export function star(c, x, y, r, fill, points = 5, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = rot + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}
export function bolt(c, x, y, s, fill) {
  c.beginPath();
  c.moveTo(x + 0.2 * s, y - s); c.lineTo(x - 0.45 * s, y + 0.15 * s);
  c.lineTo(x - 0.02 * s, y + 0.15 * s); c.lineTo(x - 0.2 * s, y + s);
  c.lineTo(x + 0.45 * s, y - 0.15 * s); c.lineTo(x + 0.02 * s, y - 0.15 * s);
  c.closePath(); c.fillStyle = fill; c.fill();
}
export function heart(c, x, y, s, fill) {
  c.beginPath();
  c.moveTo(x, y + 0.75 * s);
  c.bezierCurveTo(x - 1.3 * s, y - 0.1 * s, x - 0.7 * s, y - 1.05 * s, x, y - 0.35 * s);
  c.bezierCurveTo(x + 0.7 * s, y - 1.05 * s, x + 1.3 * s, y - 0.1 * s, x, y + 0.75 * s);
  c.fillStyle = fill; c.fill();
}
export function cloud(c, x, y, s, fill) {
  ell(c, x, y, 46 * s, 24 * s, fill);
  circ(c, x - 30 * s, y + 4 * s, 20 * s, fill);
  circ(c, x + 4 * s, y - 14 * s, 26 * s, fill);
  circ(c, x + 34 * s, y + 5 * s, 19 * s, fill);
  rr(c, x - 48 * s, y, 96 * s, 22 * s, 11 * s, fill);
}
export function clockFace(c, x, y, r, hourAngle, minAngle, face = '#fff8e7', rim = '#16161c') {
  circ(c, x, y, r, rim); circ(c, x, y, r - 5, face);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(c, x + Math.sin(a) * (r - 13), y - Math.cos(a) * (r - 13),
      x + Math.sin(a) * (r - 8), y - Math.cos(a) * (r - 8), rim, 3);
  }
  line(c, x, y, x + Math.sin(hourAngle) * r * 0.5, y - Math.cos(hourAngle) * r * 0.5, rim, 6);
  line(c, x, y, x + Math.sin(minAngle) * r * 0.74, y - Math.cos(minAngle) * r * 0.74, '#e63946', 4);
  circ(c, x, y, 5, rim);
}
export function bulbRow(c, x0, x1, y, n, on, off, skip = -1) {
  for (let i = 0; i < n; i++) {
    const x = x0 + ((x1 - x0) * i) / (n - 1);
    circ(c, x, y, 9, i === skip ? off : (i % 2 ? on : '#fff3b0'));
    circ(c, x - 3, y - 3, 3, 'rgba(255,255,255,.75)');
  }
}
export function scanlines(c, w, h, alpha = 0.05) {
  c.fillStyle = `rgba(0,0,0,${alpha})`;
  for (let y = 0; y < h; y += 5) c.fillRect(0, y, w, 2);
}
export function checker(c, x, y, w, h, cell, a, b) {
  for (let j = 0; j * cell < h; j++)
    for (let i = 0; i * cell < w; i++) {
      c.fillStyle = (i + j) % 2 ? a : b;
      c.fillRect(x + i * cell, y + j * cell, Math.min(cell, w - i * cell), Math.min(cell, h - j * cell));
    }
}
