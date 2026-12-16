// save-progress.js — stars and best scores per channel in localStorage.
const KEY = 'dead-channel-save-v1';
export function loadSave() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
export function recordResult(channelIndex, stars, score) {
  const save = loadSave();
  const prev = save[channelIndex] || { stars: 0, best: 0 };
  save[channelIndex] = { stars: Math.max(prev.stars, stars), best: Math.max(prev.best, score) };
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* private mode */ }
  return save;
}
export function starsFor(timeLeft, totalTime, wrongs) {
  if (wrongs === 0 && timeLeft > totalTime * 0.35) return 3;
  if (timeLeft > totalTime * 0.15) return 2;
  return 1;
}
