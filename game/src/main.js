// main.js — DEAD CHANNEL game loop and rules.
// ON AIR (left) vs TAPE (right): someone changed the broadcast. Find every lie.
import { CHANNELS } from './channels.js';
import { LAYOUT, panelImage, drawPanel } from './panel-renderer.js';
import { drawHud, drawMenu, drawEnd, drawPause, drawToast } from './hud.js';
import { BlinkFlip } from './blink-flip.js';
import { Magnifier } from './magnifier.js';
import { bindInput } from './input.js';
import { sfx, toggleMute } from './audio-synth.js';
import { loadSave, recordResult, starsFor } from './save-progress.js';
import { stageShot } from './screenshot-staging.js';

const canvas = document.getElementById('game');
const c = canvas.getContext('2d');

const state = {
  mode: 'menu', channelIndex: 0, channel: CHANNELS[0],
  found: new Set(), popAt: {}, timeLeft: CHANNELS[0].time,
  score: 0, combo: 0, comboUntil: 0, wrongs: 0, hints: 3,
  hintId: null, hintUntil: 0, toast: '', toastUntil: 0,
  wrongAt: null, stars: 0, save: loadSave(), menuRects: [],
  blink: new BlinkFlip(), mag: new Magnifier(),
  frozen: false, frozenT: 0,
};
let now = 0;

function startChannel(i) {
  state.channelIndex = i;
  state.channel = CHANNELS[i];
  state.found = new Set(); state.popAt = {};
  state.timeLeft = state.channel.time;
  state.score = 0; state.combo = 0; state.wrongs = 0; state.hints = 3;
  state.hintId = null; state.toast = ''; state.wrongAt = null;
  state.blink.reset(); state.mag.on = false;
  state.mode = 'play';
}
function toast(msg) { state.toast = msg; state.toastUntil = now + 2.4; }

function tap(pp) {
  const hit = state.channel.diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(pp.x - d.x, pp.y - d.y) <= d.r + 16);
  if (!hit) {
    state.wrongs++; state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongAt = { x: pp.absX, y: pp.absY, t: now };
    sfx.wrong(); toast('✗ not a lie — −5s');
    return;
  }
  state.found.add(hit.id);
  state.popAt[hit.id] = now;
  state.combo = now < state.comboUntil ? state.combo + 1 : 1;
  state.comboUntil = now + 6;
  state.score += 100 * state.combo + Math.round(state.timeLeft);
  state.blink.recharge();
  sfx.find(state.combo);
  toast('✓ ' + hit.label);
  if (state.found.size === state.channel.diffs.length) {
    state.mode = 'win';
    state.stars = starsFor(state.timeLeft, state.channel.time, state.wrongs);
    state.score += Math.round(state.timeLeft) * 10;
    state.save = recordResult(state.channelIndex, state.stars, state.score);
    sfx.win();
  }
}

const actions = {
  start(i) { sfx.click(); startChannel(i); },
  tap,
  button(id) {
    if (id === 'menu') { state.mode = 'menu'; sfx.click(); }
    else if (id === 'mag') { state.mag.toggle(); sfx.click(); }
    else if (id === 'hint' && state.mode === 'play') {
      const left = state.channel.diffs.filter((d) => !state.found.has(d.id));
      if (state.hints > 0 && left.length) {
        state.hints--; state.timeLeft = Math.max(0, state.timeLeft - 15);
        state.hintId = left[Math.floor(Math.random() * left.length)].id;
        state.hintUntil = now + 3; sfx.hint(); toast('hint — −15s');
      } else toast('no hints left');
    }
  },
  pause() {
    if (state.mode === 'play') state.mode = 'pause';
    else if (state.mode === 'pause') state.mode = 'play';
  },
  restart() { if (state.mode !== 'menu') startChannel(state.channelIndex); },
  mute() { toast(toggleMute() ? 'muted' : 'sound on'); },
  next() {
    if (state.mode === 'win' || state.mode === 'lose') {
      startChannel((state.channelIndex + 1) % CHANNELS.length);
    }
  },
};
bindInput(canvas, state, actions);
stageShot(state, startChannel);

let last = performance.now();
function frame(ts) {
  const dt = Math.min(0.05, (ts - last) / 1000);
  last = ts;
  now = state.frozen ? state.frozenT : ts / 1000;
  if (state.mode === 'play' && !state.frozen) {
    state.timeLeft -= dt;
    state.blink.update(dt);
    if (state.timeLeft <= 0) { state.timeLeft = 0; state.mode = 'lose'; sfx.lose(); }
  }
  drawHud(c, state, now);
  const swapped = state.blink.swapped;
  const leftImg = panelImage(state.channel, swapped ? 1 : 0);
  const rightImg = panelImage(state.channel, swapped ? 0 : 1);
  drawPanel(c, LAYOUT.leftX, LAYOUT.panelY, leftImg, swapped ? 'TAPE' : 'ON AIR', '#e63946', state, now);
  drawPanel(c, LAYOUT.rightX, LAYOUT.panelY, rightImg, swapped ? 'ON AIR' : 'TAPE', '#f4d35e', state, now);
  if (state.mag.on && state.mode === 'play') {
    state.mag.drawLens(c, LAYOUT.leftX, LAYOUT.panelY, leftImg);
    state.mag.drawLens(c, LAYOUT.rightX, LAYOUT.panelY, rightImg);
  }
  drawToast(c, state, now);
  if (state.mode === 'menu') drawMenu(c, state, now);
  else if (state.mode === 'win' || state.mode === 'lose') drawEnd(c, state);
  else if (state.mode === 'pause') drawPause(c);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
