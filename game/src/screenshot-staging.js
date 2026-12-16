// screenshot-staging.js — ?shot=<name> stages a real mid-game moment for
// the maker's screenshots: same renderer, same rules, frozen clock.
const SHOTS = {
  cover: { channel: 0, found: ['bar', 'clock', 'star', 'word'], time: 187, score: 2400, combo: 3, toast: 'the centre star changed colour' },
  weather: { channel: 1, found: ['temp', 'sun', 'city'], time: 154, score: 3100, combo: 4, mag: { x: 150, y: 330 } },
  gameshow: { channel: 2, found: ['wheel', 'score', 'prize', 'stars', 'car'], time: 121, score: 4600, combo: 5, toast: 'the prize car changed colour' },
  moon: { channel: 3, found: ['flag', 'earth'], time: 160, score: 2000, combo: 2 },
  news: { channel: 5, found: ['chart', 'tie'], time: 140, score: 2000, combo: 2 },
  cooking: { channel: 4, found: ['jar', 'hat', 'tomato', 'flame'], time: 24, score: 3800, combo: 2, hints: 2, hint: 'pepper' },
};

export function stageShot(state, startChannel) {
  const name = new URLSearchParams(location.search).get('shot');
  const shot = SHOTS[name];
  if (!shot) return false;
  startChannel(shot.channel);
  state.found = new Set(shot.found);
  state.timeLeft = shot.time;
  state.score = shot.score;
  state.combo = shot.combo;
  if (shot.hints !== undefined) state.hints = shot.hints;
  if (shot.mag) { state.mag.on = true; state.mag.move(shot.mag.x, shot.mag.y); }
  if (shot.hint) { state.hintId = shot.hint; state.hintUntil = 1e9; }
  if (shot.toast) { state.toast = '✓ ' + shot.toast; state.toastUntil = 1e9; }
  state.frozen = true;
  state.frozenT = 10.3;
  return true;
}
