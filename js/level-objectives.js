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
    this.maxMistakes = this.levels[index].maxMistakes || (this.objectives.length > 0 ? 3 : 0);
    this.status = this.objectives.length > 0 ? "active" : "inactive";
    this.notify();
  }

  tryWind(sheave, currentWraps, nextWraps) {
    if (!this.active) {
      return true;
    }
    if (this.status !== "active") {
      return false;
    }

    const objective = this.objectives[this.stepIndex];
    if (
      !objective ||
      objective.action !== "wind" ||
      objective.sheave !== sheave ||
      objective.from !== currentWraps ||
      objective.to !== nextWraps
    ) {
      this.recordMistake();
      return false;
    }

    this.score += objective.reward || 0;
    this.stepIndex += 1;
    this.notify();
    return true;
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

  recordMistake() {
    this.mistakes += 1;
    if (this.mistakes >= this.maxMistakes) {
      this.status = "lost";
    }
    this.notify();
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
