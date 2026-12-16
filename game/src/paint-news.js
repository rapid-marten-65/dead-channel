// paint-news.js — CH 31 NEWS AT NINE: anchor desk, chart, ticker.
import { rr, circ, ell, tri, line, txt, clockFace, scanlines } from './paint-kit.js';

export const NEWS_DIFFS = [
  { id: 'chart', x: 490, y: 262, r: 44, label: 'a chart bar changed' },
  { id: 'tie', x: 200, y: 394, r: 34, label: 'the anchor tie changed colour' },
  { id: 'ticker', x: 306, y: 462, r: 60, label: 'the ticker word changed' },
  { id: 'clock', x: 92, y: 104, r: 40, label: 'the studio clock changed' },
  { id: 'mapdot', x: 470, y: 96, r: 38, label: 'a map dot vanished' },
  { id: 'logo', x: 540, y: 420, r: 38, label: 'the logo shape changed' },
  { id: 'papers', x: 110, y: 420, r: 42, label: 'the paper stack shrank' },
  { id: 'micflag', x: 330, y: 420, r: 38, label: 'the mic number changed' },
  { id: 'globe', x: 200, y: 130, r: 46, label: 'the globe continent changed' },
  { id: 'lamp', x: 356, y: 96, r: 32, label: 'a studio lamp went dark' },
  { id: 'mug', x: 452, y: 420, r: 36, label: 'the mug changed colour' },
  { id: 'headline', x: 306, y: 36, r: 56, label: 'the headline changed' },
];

export function paintNews(c, alt) {
  const g = c.createLinearGradient(0, 0, 0, 510);
  g.addColorStop(0, '#0b1e4b'); g.addColorStop(1, '#173a7d');
  c.fillStyle = g; c.fillRect(0, 0, 612, 510);
  rr(c, 0, 0, 612, 66, 0, '#e63946');
  txt(c, alt('headline') ? 'NEWS AT NINE?' : 'NEWS AT NINE', 306, 34, 40, '#ffffff');
  // studio lamps
  [256, 306, 356].forEach((x, i) => {
    line(c, x, 66, x, 84, '#8d99ae', 4);
    circ(c, x, 96, 14, i === 2 && alt('lamp') ? '#39404d' : '#ffd23f');
  });
  clockFace(c, 92, 130, 40, alt('clock') ? 5.5 : 2.7, alt('clock') ? 1.2 : 5.8);
  // globe
  circ(c, 200, 150, 54, '#2a9d8f');
  ell(c, 182, 132, 28, 17, alt('globe') ? '#f77f00' : '#f4d35e', -0.4);
  ell(c, 222, 172, 20, 13, '#f4d35e', 0.5);
  c.beginPath(); c.arc(200, 150, 54, 0, Math.PI * 2);
  c.strokeStyle = '#bfe9ff'; c.lineWidth = 3; c.stroke();
  line(c, 200, 204, 200, 226, '#8d99ae', 6); rr(c, 168, 226, 64, 10, 5, '#8d99ae');
  // world map dots
  for (let i = 0; i < 26; i++) {
    const x = 400 + (i % 7) * 28, y = 92 + Math.floor(i / 7) * 24 + (i % 3) * 4;
    if (alt('mapdot') && i === 10) continue;
    circ(c, x, y, i === 10 ? 8 : 5, i === 10 ? '#ffd23f' : 'rgba(191,233,255,.8)');
  }
  // chart panel
  rr(c, 386, 178, 190, 150, 12, '#ffffff');
  txt(c, 'MARKETS', 481, 198, 19, '#0b1e4b');
  const bars = [46, 72, 58, 92];
  bars.forEach((h, i) => {
    const bh = i === 2 && alt('chart') ? 96 : h;
    c.fillStyle = i === 3 ? '#06d6a0' : '#3a86ff';
    c.fillRect(410 + i * 40, 312 - bh, 28, bh);
  });
  line(c, 404, 312, 560, 312, '#0b1e4b', 4);
  // anchor
  circ(c, 200, 300, 44, '#f2c29b');
  c.beginPath(); c.arc(200, 282, 46, Math.PI * 1.02, Math.PI * 1.98); c.closePath();
  c.fillStyle = '#2b2d42'; c.fill();
  circ(c, 184, 300, 5, '#16161c'); circ(c, 216, 300, 5, '#16161c');
  rr(c, 172, 282, 24, 7, 3, '#2b2d42'); rr(c, 204, 282, 24, 7, 3, '#2b2d42');
  line(c, 186, 326, 214, 326, '#a4133c', 5);
  rr(c, 128, 348, 144, 92, 20, '#2b2d42');
  tri(c, 200, 348, 172, 348, 200, 402, '#ffffff');
  tri(c, 200, 348, 228, 348, 200, 402, '#ffffff');
  tri(c, 200, 356, 188, 356, 200, 376, alt('tie') ? '#06d6a0' : '#e63946');
  tri(c, 200, 376, 190, 376, 210, 376, alt('tie') ? '#06d6a0' : '#e63946');
  c.beginPath(); c.moveTo(200, 376); c.lineTo(188, 376); c.lineTo(200, 424); c.lineTo(212, 376); c.closePath();
  c.fillStyle = alt('tie') ? '#06d6a0' : '#e63946'; c.fill();
  // desk
  c.fillStyle = '#8d99ae'; c.fillRect(40, 440, 532, 14);
  c.fillStyle = '#5a6272'; c.fillRect(40, 454, 532, 56);
  // papers
  const sheets = alt('papers') ? 2 : 5;
  for (let i = 0; i < sheets; i++) {
    rr(c, 62 + i * 4, 432 - i * 7, 92, 12, 3, i % 2 ? '#e8ecf4' : '#ffffff');
  }
  // mic
  line(c, 330, 452, 316, 398, '#16161c', 8);
  circ(c, 314, 388, 17, '#16161c');
  rr(c, 306, 404, 48, 34, 6, '#e63946');
  txt(c, alt('micflag') ? '13' : '31', 330, 422, 24, '#ffffff');
  // mug
  rr(c, 428, 402, 44, 40, 8, alt('mug') ? '#8338ec' : '#ffd23f');
  c.beginPath(); c.arc(478, 422, 14, -Math.PI / 2, Math.PI / 2);
  c.strokeStyle = alt('mug') ? '#8338ec' : '#ffd23f'; c.lineWidth = 8; c.stroke();
  txt(c, '31', 450, 423, 22, '#16161c');
  // logo bug
  if (alt('logo')) tri(c, 540, 396, 512, 446, 568, 446, '#ffd23f');
  else circ(c, 540, 422, 27, '#ffd23f');
  txt(c, '31', 540, 424, 24, '#0b1e4b');
  // ticker
  c.fillStyle = '#ffd23f'; c.fillRect(0, 486, 612, 24);
  // (ticker text sits on the desk strip above the yellow bar)
  rr(c, 96, 448, 420, 30, 8, '#16161c');
  txt(c, alt('ticker') ? 'CAT WINS ELECTION +++' : 'DOG WINS ELECTION +++', 306, 464, 22, '#ffd23f');
  scanlines(c, 612, 510, 0.04);
}
