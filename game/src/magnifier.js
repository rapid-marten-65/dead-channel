// magnifier.js — twin zoom lenses mirrored across both panels (M to toggle).
export class Magnifier {
  constructor() { this.on = false; this.x = 306; this.y = 255; this.r = 88; this.zoom = 1.9; }
  toggle() { this.on = !this.on; return this.on; }
  move(x, y) { this.x = x; this.y = y; }
  drawLens(c, panelX, panelY, img) {
    const cx = panelX + this.x, cy = panelY + this.y;
    c.save();
    c.beginPath(); c.arc(cx, cy, this.r, 0, Math.PI * 2); c.clip();
    const sw = (this.r * 2) / this.zoom;
    c.drawImage(img, this.x - sw / 2, this.y - sw / 2, sw, sw, cx - this.r, cy - this.r, this.r * 2, this.r * 2);
    c.restore();
    c.beginPath(); c.arc(cx, cy, this.r, 0, Math.PI * 2);
    c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.arc(cx, cy, this.r + 4, 0, Math.PI * 2);
    c.strokeStyle = '#16161c'; c.lineWidth = 3; c.stroke();
    c.beginPath();
    c.moveTo(cx + this.r * 0.72, cy + this.r * 0.72);
    c.lineTo(cx + this.r * 1.08, cy + this.r * 1.08);
    c.strokeStyle = '#16161c'; c.lineWidth = 13; c.lineCap = 'round'; c.stroke();
  }
}
