"use strict";

class LevelObjectiveTracker {
  constructor(levels, onChange) {
    this.levels = levels;
    this.onChange = onChange;
    this.score = 0;
    this.setLevel(0);
  }

  setLevel(index, resetScore) {
    if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) {
      throw new RangeError("Level index is outside the configured objective levels.");
    }

    if (resetScore) {
      this.score = 0;
    }
    this.levelIndex = index;
    this.objectives = [...(this.levels[index].objectives || [])];
    this.stepIndex = 0;
    this.mistakes = 0;
    this.failureReason = "";
    this.maxMistakes = this.levels[index].maxMistakes || (this.objectives.length > 0 ? 3 : 0);
    this.status = this.objectives.length > 0 ? "active" : "inactive";
    this.notify();
  }

  tryWind(sheave, currentWraps, nextWraps, coupled, braced, windPhase, windDirection) {
    if (!this.active) {
      return true;
    }
    if (this.status !== "active") {
      return false;
    }
    const objective = this.objectives[this.stepIndex];
    const wrapsMatch = objective && objective.expectedWraps
      ? objective.expectedWraps.every((wraps, index) => wraps === nextWraps[index])
      : objective && objective.from === currentWraps[sheave] &&
        objective.to === nextWraps[sheave];
    const couplingMatches = objective && (
      objective.coupled === undefined || objective.coupled === coupled
    );
    const braceMatches = objective && (
      objective.braced === undefined || objective.braced === braced
    );
    const windIsSafe = objective && (
      objective.safeWind !== true || braced || windPhase === "calm"
    );
    const timingMatches = objective && (
      objective.windPhase === undefined || objective.windPhase === windPhase
    );
    const directionMatches = objective && (
      objective.windDirection === undefined || objective.windDirection === windDirection
    );
    if (!objective || objective.action !== "wind" || objective.sheave !== sheave ||
      !wrapsMatch || !couplingMatches || !braceMatches || !windIsSafe ||
      !timingMatches || !directionMatches) {
      this.recordMistake();
      return false;
    }

    return this.completeObjective(objective);
  }

  tryCouple(coupled) {
    if (!this.active) {
      return true;
    }
    if (this.status !== "active") {
      return false;
    }

    const objective = this.objectives[this.stepIndex];
    if (!objective || objective.action !== "couple" || objective.coupled !== coupled) {
      this.recordMistake();
      return false;
    }

    return this.completeObjective(objective);
  }

  tryBrace(braced) {
    if (!this.active) {
      return true;
    }
    if (this.status !== "active") {
      return false;
    }

    const objective = this.objectives[this.stepIndex];
    if (!objective || objective.action !== "brace" || objective.braced !== braced) {
      this.recordMistake();
      return false;
    }

    return this.completeObjective(objective);
  }

  tryBoard() {
    if (!this.active) {
      return true;
    }
    if (this.status !== "active") {
      return false;
    }

    const objective = this.objectives[this.stepIndex];
    if (!objective || objective.action !== "board") {
      this.recordMistake();
      return false;
    }

    this.score += objective.reward || 0;
    if (this.mistakes === 0) {
      this.score += this.levels[this.levelIndex].cleanReward || 0;
    }
    this.stepIndex += 1;
    this.status = "won";
    this.notify();
    return true;
  }

  fail(reason) {
    if (!this.active || this.status !== "active") {
      return false;
    }
    if (typeof reason !== "string" || reason.trim() === "") {
      throw new TypeError("A route failure reason must be a non-empty string.");
    }

    this.failureReason = reason;
    this.status = "lost";
    this.notify();
    return true;
  }

  recordMistake() {
    this.mistakes += 1;
    if (this.mistakes >= this.maxMistakes) {
      this.status = "lost";
      this.failureReason = "Too many incorrect actions.";
    }
    this.notify();
  }

  completeObjective(objective) {
    this.score += objective.reward || 0;
    this.stepIndex += 1;
    this.notify();
    return true;
  }

  get active() {
    return this.objectives.length > 0;
  }

  getState() {
    const currentObjective = this.objectives[this.stepIndex] || null;
    return {
      active: this.active,
      status: this.status,
      score: this.score,
      mistakes: this.mistakes,
      maxMistakes: this.maxMistakes,
      failureReason: this.failureReason,
      step: this.stepIndex,
      stepCount: this.objectives.length,
      objective: currentObjective ? currentObjective.label : "",
    };
  }

  notify() {
    this.onChange(this.getState());
  }
}

window.LevelObjectiveTracker = LevelObjectiveTracker;
