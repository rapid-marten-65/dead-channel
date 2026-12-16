// blink-flip.js — hold SPACE: the two panels flip-flop like a blink
// comparator, so anything that changed appears to jump. The meter drains
// while held and only finding differences recharges it.
export class BlinkFlip {
  constructor() { this.meter = 100; this.held = false; this.phase = 0; }
  reset() { this.meter = 100; this.held = false; this.phase = 0; }
  get active() { return this.held && this.meter > 0; }
  get swapped() { return this.active && Math.floor(this.phase * 4) % 2 === 1; }
  update(dt) {
    if (this.active) { this.phase += dt; this.meter = Math.max(0, this.meter - 26 * dt); }
  }
  recharge() { this.meter = Math.min(100, this.meter + 20); }
}
