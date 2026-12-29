"use strict";

class SheaveMechanic {
  constructor(levels, onChange, onComplete) {
    this.levels = levels;
    this.onChange = onChange;
    this.onComplete = onComplete;
    this.levelIndex = 0;
    this.elapsed = 0;
    this.sway = 0;
    this.windPhase = "calm";
    this.windDirection = 1;
    this.timeUntilGust = null;
    this.setLevel(0);
  }

  setLevel(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) {
      throw new RangeError("Level index is outside the configured levels.");
    }

    const spoolBudget = this.levels[index].spoolBudget;
    if (spoolBudget !== undefined && (!Number.isInteger(spoolBudget) || spoolBudget < 1)) {
      throw new RangeError("A configured spool budget must be a positive whole number.");
    }
    const windStrength = this.levels[index].windStrength === undefined
      ? 1
      : this.levels[index].windStrength;
    if (!Number.isInteger(windStrength) || windStrength < 1) {
      throw new RangeError("A configured wind strength must be a positive whole number.");
    }

    this.levelIndex = index;
    this.pattern = [...this.levels[index].seam];
    this.wraps = [0, 0, 0];
    this.spoolBudget = spoolBudget === undefined ? null : spoolBudget;
    this.spoolsRemaining = this.spoolBudget;
    this.windStrength = windStrength;
    this.coupled = false;
    this.braced = false;
    this.complete = false;
    this.elapsed = 0;
    this.sway = 0;
    this.windPhase = "calm";
    this.windDirection = this.levels[index].windSchedule
      ? this.levels[index].windSchedule.firstDirection
      : 1;
    this.timeUntilGust = this.levels[index].windSchedule
      ? Math.ceil(
        this.levels[index].windSchedule.initialCalm +
        this.levels[index].windSchedule.calmDuration +
        this.levels[index].windSchedule.warningDuration,
      )
      : null;
    this.notify();
  }

  update(deltaTime) {
    const level = this.levels[this.levelIndex];
    if (level.calm) {
      if (this.sway !== 0 || this.windPhase !== "calm" || this.timeUntilGust !== null) {
        this.sway = 0;
        this.windPhase = "calm";
        this.timeUntilGust = null;
        this.notify();
      }
      return;
    }

    this.elapsed += deltaTime;
    if (level.windSchedule) {
      this.updateScheduledWind(level.windSchedule);
      return;
    }

    const breeze = Math.sin(this.elapsed * 1.3);
    const nextSway = Math.abs(breeze) < 0.72 ? 0 : Math.sign(breeze);
    const nextPhase = nextSway === 0 ? "calm" : "gust";
    const nextDirection = Math.sign(breeze) || this.windDirection;
    if (nextSway !== this.sway || nextPhase !== this.windPhase ||
      nextDirection !== this.windDirection || this.timeUntilGust !== null) {
      this.sway = nextSway;
      this.windPhase = nextPhase;
      this.windDirection = nextDirection;
      this.timeUntilGust = null;
      this.notify();
    }
  }

  updateScheduledWind(schedule) {
    const previousState = `${this.sway}:${this.windPhase}:${this.windDirection}:${this.timeUntilGust}`;
    const firstDirection = schedule.firstDirection;
    if (this.elapsed < schedule.initialCalm) {
      this.sway = 0;
      this.windPhase = "calm";
      this.windDirection = firstDirection;
      this.timeUntilGust = Math.ceil(
        schedule.initialCalm - this.elapsed +
        schedule.calmDuration + schedule.warningDuration,
      );
    } else {
      const cycleDuration = schedule.calmDuration +
        schedule.warningDuration + schedule.gustDuration;
      const elapsedAfterStart = this.elapsed - schedule.initialCalm;
      const cycle = Math.floor(elapsedAfterStart / cycleDuration);
      const cycleTime = elapsedAfterStart % cycleDuration;
      this.windDirection = cycle % 2 === 0 ? firstDirection : -firstDirection;

      if (cycleTime < schedule.calmDuration) {
        this.sway = 0;
        this.windPhase = "calm";
        this.timeUntilGust = Math.ceil(
          schedule.calmDuration - cycleTime + schedule.warningDuration,
        );
      } else if (cycleTime < schedule.calmDuration + schedule.warningDuration) {
        this.sway = 0;
        this.windPhase = "warning";
        this.timeUntilGust = Math.ceil(
          schedule.calmDuration + schedule.warningDuration - cycleTime,
        );
      } else {
        this.sway = this.windDirection;
        this.windPhase = "gust";
        this.timeUntilGust = null;
      }
    }

    const nextState = `${this.sway}:${this.windPhase}:${this.windDirection}:${this.timeUntilGust}`;
    if (nextState !== previousState) {
      this.notify();
    }
  }

  wind(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.wraps.length) {
      throw new RangeError("Sheave index is outside the configured sheaves.");
    }
    if (this.complete || (this.spoolsRemaining !== null && this.spoolsRemaining <= 0)) {
      return false;
    }

    this.wraps = this.previewWind(index);
    if (this.spoolsRemaining !== null) {
      this.spoolsRemaining -= 1;
    }
    this.complete = this.wraps.every((wraps, sheave) => wraps === this.pattern[sheave]);
    this.notify();
    if (this.complete) {
      this.onComplete();
    }
    return true;
  }

  consumeSpool() {
    if (this.spoolsRemaining === null || this.spoolsRemaining <= 0) {
      return false;
    }

    this.spoolsRemaining -= 1;
    this.notify();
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
      for (let drift = 0; drift < this.windStrength; drift += 1) {
        wraps[downwindIndex] = (wraps[downwindIndex] + 1) % 4;
      }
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
      windPhase: this.windPhase,
      windDirection: this.windDirection,
      timeUntilGust: this.timeUntilGust,
      windStrength: this.windStrength,
      spoolsRemaining: this.spoolsRemaining,
      spoolBudget: this.spoolBudget,
      matchedCount: this.matchedCount,
      complete: this.complete,
    };
  }

  notify() {
    this.onChange(this.getState());
  }
}

window.SheaveMechanic = SheaveMechanic;
