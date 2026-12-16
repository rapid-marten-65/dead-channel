// paint-weather.js — CH 07 WEATHER WALL: map, sun, temperatures, rain.
import { rr, circ, ell, tri, line, txt, bolt, cloud, scanlines } from './paint-kit.js';

export const WEATHER_DIFFS = [
  { id: 'temp', x: 150, y: 150, r: 44, label: 'the temperature changed' },
  { id: 'sun', x: 492, y: 118, r: 48, label: 'the sun changed colour' },
  { id: 'cloud', x: 330, y: 104, r: 44, label: 'a cloud vanished' },
  { id: 'rain', x: 150, y: 330, r: 46, label: 'the rain turned to snow' },
  { id: 'arrow', x: 470, y: 300, r: 42, label: 'the wind arrow reversed' },
  { id: 'city', x: 306, y: 286, r: 34, label: 'a city dot changed colour' },
  { id: 'bolt', x: 420, y: 410, r: 38, label: 'the lightning bolt vanished' },
  { id: 'thermo', x: 70, y: 300, r: 36, label: 'the thermometer dropped' },
  { id: 'umb', x: 540, y: 420, r: 40, label: 'the umbrella changed colour' },
  { id: 'wave', x: 220, y: 442, r: 44, label: 'a wave went missing' },
  { id: 'moon', x: 70, y: 90, r: 36, label: 'the moon flipped' },
  { id: 'label', x: 306, y: 462, r: 48, label: 'the forecast word changed' },
];

export function paintWeather(c, alt) {
  const g = c.createLinearGradient(0, 0, 0, 510);
  g.addColorStop(0, '#123a7d'); g.addColorStop(1, '#1d6fb8');
  c.fillStyle = g; c.fillRect(0, 0, 612, 510);
  // landmass
  c.beginPath();
  c.moveTo(90, 210); c.bezierCurveTo(150, 150, 300, 170, 360, 220);
  c.bezierCurveTo(440, 280, 420, 380, 320, 410);
  c.bezierCurveTo(200, 445, 90, 400, 78, 300); c.closePath();
  c.fillStyle = '#8fd0a8'; c.fill();
  c.strokeStyle = '#0d2b52'; c.lineWidth = 5; c.stroke();
  c.beginPath();
  c.moveTo(430, 180); c.bezierCurveTo(500, 160, 560, 210, 545, 270);
  c.bezierCurveTo(520, 320, 450, 310, 435, 250); c.closePath();
  c.fillStyle = '#a8dcb8'; c.fill(); c.stroke();
  // grid
  c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 2;
  for (let x = 60; x < 612; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 510); c.stroke(); }
  for (let y = 60; y < 510; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(612, y); c.stroke(); }
  // moon
  circ(c, 70, 90, 30, '#f7ead1');
  circ(c, alt('moon') ? 54 : 86, 80, 26, '#16407f');
  // sun
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(c, 492 + Math.cos(a) * 44, 118 + Math.sin(a) * 44,
      492 + Math.cos(a) * 62, 118 + Math.sin(a) * 62, alt('sun') ? '#ff8c42' : '#ffd23f', 7);
  }
  circ(c, 492, 118, 40, alt('sun') ? '#ff8c42' : '#ffd23f');
  circ(c, 478, 110, 5, '#7a4a00'); circ(c, 506, 110, 5, '#7a4a00');
  c.beginPath(); c.arc(492, 122, 16, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#7a4a00'; c.lineWidth = 4; c.stroke();
  if (!alt('cloud')) cloud(c, 330, 104, 1, '#ffffff');
  cloud(c, 150, 250, 0.8, '#eaf6ff');
  // temperature badge
  rr(c, 82, 116, 136, 70, 14, '#e63946');
  txt(c, alt('temp') ? '18°' : '28°', 150, 150, 46, '#ffffff');
  txt(c, 'TODAY', 150, 104, 17, '#ffffff');
  // cities
  const cities = [[190, 270, 'NORTH'], [306, 286, 'PORT'], [250, 360, 'VALE'], [480, 240, 'ISLE']];
  cities.forEach(([x, y, name], i) => {
    circ(c, x, y, 11, i === 1 && alt('city') ? '#8338ec' : '#e63946');
    circ(c, x, y, 4, '#ffffff');
    txt(c, name, x, y + 26, 15, '#0d2b52');
  });
  // rain / snow under cloud
  for (let i = 0; i < 5; i++) {
    const x = 112 + i * 20;
    if (alt('rain')) {
      txt(c, '✳', x, 318 + (i % 2) * 26, 26, '#ffffff');
    } else {
      line(c, x, 306 + (i % 2) * 22, x - 7, 330 + (i % 2) * 22, '#bfe9ff', 5);
    }
  }
  // wind arrow
  const dir = alt('arrow') ? -1 : 1;
  line(c, 470 - 34 * dir, 300, 470 + 22 * dir, 300, '#ffffff', 9);
  tri(c, 470 + 42 * dir, 300, 470 + 14 * dir, 282, 470 + 14 * dir, 318, '#ffffff');
  txt(c, 'WIND 40', 470, 338, 17, '#ffffff');
  // thermometer
  rr(c, 60, 226, 20, 110, 10, '#ffffff');
  const level = alt('thermo') ? 46 : 86;
  rr(c, 64, 336 - level, 12, level, 6, '#e63946');
  circ(c, 70, 348, 17, '#e63946');
  ringStroke(c, 70, 348, 17);
  if (!alt('bolt')) bolt(c, 420, 410, 34, '#ffd23f');
  cloud(c, 420, 362, 0.75, '#dbeafe');
  // umbrella
  c.beginPath(); c.arc(540, 420, 42, Math.PI, 0); c.closePath();
  c.fillStyle = alt('umb') ? '#8338ec' : '#ff006e'; c.fill();
  line(c, 540, 420, 540, 466, '#ffffff', 6);
  c.beginPath(); c.arc(552, 466, 12, 0, Math.PI); c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.stroke();
  // waves
  for (let i = 0; i < 4; i++) {
    if (alt('wave') && i === 2) continue;
    c.beginPath(); c.arc(150 + i * 52, 442, 24, Math.PI, 0);
    c.strokeStyle = '#bfe9ff'; c.lineWidth = 6; c.stroke();
  }
  rr(c, 196, 438, 220, 48, 10, '#0d2b52');
  txt(c, alt('label') ? 'STORMY' : 'SUNNY', 306, 463, 30, '#ffd23f');
  txt(c, 'WEATHER WALL', 306, 34, 30, '#ffffff');
  scanlines(c, 612, 510, 0.04);
}
function ringStroke(c, x, y, r) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.stroke();
}
