"use strict";

class SheaveMechanic {
  constructor(levels, onChange, onComplete) {
    this.levels = levels;
    this.onChange = onChange;
    this.onComplete = onComplete;
    this.levelIndex = 0;
    this.elapsed = 0;
    this.sway = 0;
    this.setLevel(0);
  }

  setLevel(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) {
      throw new RangeError("Level index is outside the configured levels.");
    }

    this.levelIndex = index;
    this.pattern = [...this.levels[index].seam];
    this.wraps = [0, 0, 0];
    this.coupled = false;
    this.braced = false;
    this.complete = false;
    this.elapsed = 0;
    this.sway = 0;
    this.notify();
  }

  update(deltaTime) {
    if (this.levels[this.levelIndex].calm) {
      if (this.sway !== 0) {
        this.sway = 0;
        this.notify();
      }
      return;
    }

    this.elapsed += deltaTime;
    const breeze = Math.sin(this.elapsed * 1.3);
    const nextSway = Math.abs(breeze) < 0.72 ? 0 : Math.sign(breeze);
    if (nextSway !== this.sway) {
      this.sway = nextSway;
      this.notify();
    }
  }

  wind(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.wraps.length) {
      throw new RangeError("Sheave index is outside the configured sheaves.");
    }
    if (this.complete) {
      return false;
    }

    this.advance(index, 1);
    if (this.coupled) {
      this.advance((index + 1) % this.wraps.length, 1);
    }
    if (this.sway !== 0 && !this.braced) {
      const downwindIndex = (index + (this.sway > 0 ? 1 : this.wraps.length - 1)) % this.wraps.length;
      this.advance(downwindIndex, 1);
    }

    this.complete = this.wraps.every((wraps, sheave) => wraps === this.pattern[sheave]);
    this.notify();
    if (this.complete) {
      this.onComplete();
    }
    return true;
  }

  advance(index, amount) {
    this.wraps[index] = (this.wraps[index] + amount) % 4;
  }

  toggleCoupled() {
    this.coupled = !this.coupled;
    this.notify();
  }

  toggleBrace() {
    this.braced = !this.braced;
    this.notify();
  }

  get matchedCount() {
    return this.wraps.reduce(
      (matched, wraps, index) => matched + Number(wraps === this.pattern[index]),
      0,
    );
  }

  getState() {
    return {
      pattern: [...this.pattern],
      wraps: [...this.wraps],
      coupled: this.coupled,
      braced: this.braced,
      sway: this.sway,
      matchedCount: this.matchedCount,
      complete: this.complete,
    };
  }

  notify() {
    this.onChange(this.getState());
  }
}

window.SheaveMechanic = SheaveMechanic;
