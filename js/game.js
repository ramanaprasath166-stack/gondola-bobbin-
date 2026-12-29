"use strict";

const LEVELS = [
  { name: "Level 1", sky: "#9bc8bd", ground: "#507d69" },
  { name: "Level 2", sky: "#91b6c4", ground: "#557a83" },
  { name: "Level 3", sky: "#c5bd91", ground: "#8a794e" },
  { name: "Level 4", sky: "#b79b9e", ground: "#795c70" },
  { name: "Level 5", sky: "#82999e", ground: "#455d64" },
];

class Game {
  constructor(canvas, levels) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.levels = levels;
    this.currentLevel = 0;
    this.running = false;
    this.frameId = null;
    this.previousTime = 0;
    this.onFrame = this.onFrame.bind(this);
  }

  start() {
    if (this.running) {
      return;
    }

    this.running = true;
    this.frameId = requestAnimationFrame(this.onFrame);
  }

  stop() {
    this.running = false;
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
  }

  setLevel(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) {
      throw new RangeError("Level index is outside the configured levels.");
    }

    this.currentLevel = index;
    this.render();
  }

  onFrame(time) {
    if (!this.running) {
      return;
    }

    const deltaTime = this.previousTime === 0 ? 0 : (time - this.previousTime) / 1000;
    this.previousTime = time;
    this.update(deltaTime);
    this.render();
    this.frameId = requestAnimationFrame(this.onFrame);
  }

  update(_deltaTime) {
    // Add per-frame game state updates here.
  }

  render() {
    const level = this.levels[this.currentLevel];
    const context = this.context;
    const { width, height } = this.canvas;
    const groundHeight = 110;

    context.clearRect(0, 0, width, height);
    context.fillStyle = level.sky;
    context.fillRect(0, 0, width, height);
    context.fillStyle = level.ground;
    context.fillRect(0, height - groundHeight, width, groundHeight);

    context.fillStyle = "#183239";
    context.font = "600 28px Segoe UI, sans-serif";
    context.textAlign = "center";
    context.fillText(level.name, width / 2, height / 2);

    document.getElementById("level-name").textContent = level.name;
    document.getElementById("level-count").textContent =
      `${this.currentLevel + 1} / ${this.levels.length}`;
  }
}

const canvas = document.getElementById("game-canvas");
if (!(canvas instanceof HTMLCanvasElement)) {
  throw new Error("The game canvas element was not found.");
}

const game = new Game(canvas, LEVELS);
game.start();
