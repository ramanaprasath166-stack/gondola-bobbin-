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

    this.wraps = this.previewWind(index);
    this.complete = this.wraps.every((wraps, sheave) => wraps === this.pattern[sheave]);
    this.notify();
    if (this.complete) {
      this.onComplete();
    }
    return true;
  }

  previewWind(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.wraps.length) {
      throw new RangeError("Sheave index is outside the configured sheaves.");
    }
    const wraps = [...this.wraps];
    wraps[index] = (wraps[index] + 1) % 4;
    if (this.coupled) {
      const coupledIndex = (index + 1) % wraps.length;
      wraps[coupledIndex] = (wraps[coupledIndex] + 1) % 4;
    }
    if (this.sway !== 0 && !this.braced) {
      const downwindIndex = (index + (this.sway > 0 ? 1 : wraps.length - 1)) % wraps.length;
      wraps[downwindIndex] = (wraps[downwindIndex] + 1) % 4;
    }

    return wraps;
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
