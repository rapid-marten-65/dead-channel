// panel-renderer.js — offscreen panel painting, found markers, hint pulse.
import { PANEL_W, PANEL_H } from './paint-kit.js';

export const LAYOUT = {
  W: 1280, H: 720,
  panelY: 116, panelH: PANEL_H, panelW: PANEL_W,
  leftX: 20, rightX: 648,
};

const cache = new Map();
export function panelImage(channel, variant) {
  const key = channel.ch + ':' + variant;
  if (!cache.has(key)) {
    const cv = document.createElement('canvas');
    cv.width = PANEL_W; cv.height = PANEL_H;
    const c = cv.getContext('2d');
    channel.paint(c, (id) => variant === 1 && channel.diffs.some((d) => d.id === id));
    cache.set(key, cv);
  }
  return cache.get(key);
}

export function drawPanel(c, x, y, img, label, labelColour, state, t) {
  c.save();
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = '#000'; c.fillRect(x, y, PANEL_W, PANEL_H);
  c.restore();
  c.drawImage(img, x, y);
  c.strokeStyle = '#f2e7cf'; c.lineWidth = 4; c.strokeRect(x, y, PANEL_W, PANEL_H);
  // broadcast bug
  c.fillStyle = 'rgba(10,10,16,.82)';
  c.beginPath(); c.roundRect(x + 14, y + 14, 132, 38, 9); c.fill();
  const pulse = 0.65 + 0.35 * Math.sin(t * 4);
  c.beginPath(); c.arc(x + 36, y + 33, 9, 0, Math.PI * 2);
  c.fillStyle = labelColour; c.globalAlpha = label === 'ON AIR' ? pulse : 1; c.fill(); c.globalAlpha = 1;
  c.fillStyle = '#ffffff'; c.font = '900 22px Arial'; c.textAlign = 'left'; c.textBaseline = 'middle';
  c.fillText(label, x + 54, y + 34);
  drawMarkers(c, x, y, state, t);
}

export function drawMarkers(c, x, y, state, t) {
  for (const d of state.channel.diffs) {
    if (!state.found.has(d.id)) continue;
    const pop = state.popAt[d.id] ? Math.max(0, 1 - (t - state.popAt[d.id]) * 2.4) : 0;
    const r = d.r * 0.92 + pop * 16;
    c.beginPath(); c.arc(x + d.x, y + d.y, r + 4, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(10,10,16,.75)'; c.lineWidth = 9; c.stroke();
    c.beginPath(); c.arc(x + d.x, y + d.y, r, 0, Math.PI * 2);
    c.strokeStyle = '#1ed760'; c.lineWidth = 6; c.stroke();
    // check tick at top of ring
    const tx = x + d.x + r * 0.72, ty = y + d.y - r * 0.72;
    c.beginPath(); c.arc(tx, ty, 14, 0, Math.PI * 2); c.fillStyle = '#1ed760'; c.fill();
    c.strokeStyle = '#0a2e16'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(tx - 6, ty); c.lineTo(tx - 1, ty + 6); c.lineTo(tx + 8, ty - 6); c.stroke();
  }
  if (state.hintId && t < state.hintUntil) {
    const d = state.channel.diffs.find((v) => v.id === state.hintId);
    if (d && !state.found.has(d.id)) {
      const r = 30 + 12 * Math.sin(t * 7);
      for (const px of [LAYOUT.leftX, LAYOUT.rightX]) {
        c.beginPath(); c.arc(px + d.x, LAYOUT.panelY + d.y, r, 0, Math.PI * 2);
        c.strokeStyle = '#ffd23f'; c.lineWidth = 5;
        c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]);
      }
    }
  }
  if (state.wrongAt && t - state.wrongAt.t < 0.55) {
    const { x: wx, y: wy } = state.wrongAt;
    c.strokeStyle = '#e63946'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(wx - 16, wy - 16); c.lineTo(wx + 16, wy + 16);
    c.moveTo(wx + 16, wy - 16); c.lineTo(wx - 16, wy + 16); c.stroke();
  }
}
