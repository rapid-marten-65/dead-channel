// input.js — mouse and keyboard, translated into game actions.
import { LAYOUT } from './panel-renderer.js';
import { BUTTONS } from './hud.js';

export function panelPoint(state, mx, my) {
  for (const [side, x] of [['left', LAYOUT.leftX], ['right', LAYOUT.rightX]]) {
    if (mx >= x && mx <= x + LAYOUT.panelW && my >= LAYOUT.panelY && my <= LAYOUT.panelY + LAYOUT.panelH) {
      return { side, x: mx - x, y: my - LAYOUT.panelY, absX: mx, absY: my };
    }
  }
  return null;
}

export function bindInput(canvas, state, actions) {
  const toGame = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (LAYOUT.W / r.width), y: (e.clientY - r.top) * (LAYOUT.H / r.height) };
  };
  canvas.addEventListener('pointermove', (e) => {
    const p = toGame(e);
    const pp = panelPoint(state, p.x, p.y);
    if (pp) state.mag.move(pp.x, pp.y);
  });
  canvas.addEventListener('pointerdown', (e) => {
    const p = toGame(e);
    if (state.mode === 'menu') {
      const i = state.menuRects.findIndex((r) => r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h);
      if (i >= 0) actions.start(i);
      return;
    }
    if (state.mode !== 'play') return;
    for (const b of BUTTONS) {
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
        if (b.id === 'blink') state.blink.held = true;
        else actions.button(b.id);
        return;
      }
    }
    const pp = panelPoint(state, p.x, p.y);
    if (pp) actions.tap(pp);
  });
  const release = () => { state.blink.held = false; };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointerleave', release);
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const k = e.key.toLowerCase();
    if (k === ' ') { state.blink.held = true; e.preventDefault(); }
    else if (k >= '1' && k <= '6') actions.start(Number(k) - 1);
    else if (k === 'h') actions.button('hint');
    else if (k === 'm') actions.button('mag');
    else if (k === 'l') actions.button('menu');
    else if (k === 'p') actions.pause();
    else if (k === 'r') actions.restart();
    else if (k === 'n') actions.mute();
    else if (k === 'enter') actions.next();
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === ' ') state.blink.held = false;
  });
}
