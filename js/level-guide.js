"use strict";

class LevelGuide {
  constructor(levels, onChange) {
    this.levels = levels;
    this.onChange = onChange;
    this.levelIndex = 0;
    this.steps = [];
    this.stepIndex = 0;
    this.setLevel(0);
  }

  setLevel(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) {
      throw new RangeError("Level index is outside the configured guide levels.");
    }

    this.levelIndex = index;
    this.steps = [...(this.levels[index].guide || [])];
    this.stepIndex = 0;
    this.notify();
  }

  observe(mechanicState) {
    const step = this.steps[this.stepIndex];
    if (!step) {
      return;
    }

    const windComplete = step.action === "wind" &&
      mechanicState.wraps[step.sheave] === step.wraps;
    const couplingComplete = step.action === "couple" &&
      mechanicState.coupled === step.coupled;
    const braceComplete = step.action === "brace" &&
      mechanicState.braced === step.braced;
    if (!windComplete && !couplingComplete && !braceComplete) {
      return;
    }

    this.stepIndex += 1;
    this.notify();
  }

  boarded() {
    const step = this.steps[this.stepIndex];
    if (step && step.action === "board") {
      this.stepIndex += 1;
      this.notify();
    }
  }

  getState() {
    const step = this.steps[this.stepIndex] || null;
    const active = this.steps.length > 0;
    return {
      active,
      complete: active && step === null,
      stepNumber: step ? this.stepIndex + 1 : this.steps.length,
      stepCount: this.steps.length,
      text: step
        ? step.text
        : active
          ? "Lesson complete. You're ready for the next cableway."
          : "",
      sheave: step && step.action === "wind" ? step.sheave : null,
      coupling: step && step.action === "couple" ? step.coupled : null,
      bracing: Boolean(step && step.action === "brace"),
      boarding: Boolean(step && step.action === "board"),
    };
  }

  notify() {
    this.onChange(this.getState());
  }
}

window.LevelGuide = LevelGuide;
