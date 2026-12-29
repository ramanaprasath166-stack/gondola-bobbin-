"use strict";

const LEVELS = [
  { name: "Pinevale Crossing", sky: "#9bd5ce", far: "#719fa3", near: "#456d78", ground: "#416b58", grass: "#8bc879", cable: "#334e58", spool: "#ed805f", seam: [2, 1, 2] },
  { name: "Cloudbreak Pass", sky: "#a9c5e2", far: "#829cc2", near: "#566b9a", ground: "#435678", grass: "#a2c6a1", cable: "#35445f", spool: "#f1b65e", seam: [3, 1, 2] },
  { name: "Sunspool Mesa", sky: "#efc88d", far: "#d99b76", near: "#aa695f", ground: "#78504c", grass: "#d7a367", cable: "#59464b", spool: "#82c5b5", seam: [1, 3, 1] },
  { name: "Mosslight Woods", sky: "#afc99a", far: "#779b79", near: "#4b775f", ground: "#385947", grass: "#a1ca73", cable: "#344d44", spool: "#d994ca", seam: [2, 3, 2] },
  { name: "Frostthread Summit", sky: "#b7d9df", far: "#91b5c5", near: "#587d99", ground: "#3d6078", grass: "#a9d2c8", cable: "#354f66", spool: "#f2ae77", seam: [3, 2, 1] },
];

const WORLD_WIDTH = 200;
const WORLD_HEIGHT = 125;
const PLAYER_WIDTH = 7;
const PLAYER_HEIGHT = 10;
const PLATFORMS = [
  { x: 0, y: 91, width: 70 },
  { x: 77, y: 73, width: 45 },
  { x: 130, y: 83, width: 70 },
];
const BOBBINS = [
  { x: 45, y: 84 },
  { x: 98, y: 66 },
  { x: 151, y: 76 },
];
const GONDOLA = { x: 177, y: 72 };

class Game {
  constructor(canvas, levels) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.scene = document.createElement("canvas");
    this.scene.width = WORLD_WIDTH;
    this.scene.height = WORLD_HEIGHT;
    this.sceneContext = this.scene.getContext("2d");
    if (!this.context || !this.sceneContext) {
      throw new Error("A 2D canvas context could not be created.");
    }

    this.levels = levels;
    this.currentLevel = 0;
    this.running = false;
    this.frameId = null;
    this.previousTime = 0;
    this.elapsed = 0;
    this.keys = new Set();
    this.mechanic = null;
    this.mouseTarget = null;
    this.grounded = false;
    this.jumpQueued = false;
    this.player = { x: 12, y: 81, velocityX: 0, velocityY: 0 };
    this.hint = "Match the seam pattern by winding each sheave.";
    this.onFrame = this.onFrame.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);
    this.onPointerDown = this.onPointerDown.bind(this);
    this.onWindButton = this.onWindButton.bind(this);
    this.onGearButton = this.onGearButton.bind(this);
    this.onBraceButton = this.onBraceButton.bind(this);

    document.addEventListener("keydown", this.onKeyDown);
    document.addEventListener("keyup", this.onKeyUp);
    window.addEventListener("blur", () => this.keys.clear());
    this.canvas.addEventListener("pointerdown", this.onPointerDown);
    document.querySelectorAll("[data-wind]").forEach((button) => {
      button.addEventListener("click", this.onWindButton);
    });
    document.getElementById("gear-toggle").addEventListener("click", this.onGearButton);
    document.getElementById("brace-toggle").addEventListener("click", this.onBraceButton);
    this.mechanic = new window.SheaveMechanic(
      levels,
      (state) => this.updateMechanicUI(state),
      () => this.onSeamComplete(),
    );
    this.resetLevel();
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
    this.previousTime = 0;
  }

  setLevel(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) {
      throw new RangeError("Level index is outside the configured levels.");
    }

    this.currentLevel = index;
    this.resetLevel();
    this.mechanic.setLevel(index);
    this.render();
  }

  resetLevel() {
    this.player = { x: 12, y: 81, velocityX: 0, velocityY: 0 };
    this.grounded = false;
    this.jumpQueued = false;
    this.mouseTarget = null;
    this.hint = "Match the seam pattern by winding each sheave.";
  }

  onKeyDown(event) {
    const key = event.key.toLowerCase();
    if (["arrowleft", "arrowright", "arrowup", " ", "w", "a", "d", "e", "1", "2", "3"].includes(key)) {
      event.preventDefault();
    }

    this.keys.add(key);
    if (["arrowleft", "arrowright", "arrowup", " ", "w", "a", "d"].includes(key)) {
      this.mouseTarget = null;
    }
    if (!event.repeat && [" ", "arrowup", "w"].includes(key)) {
      this.jumpQueued = true;
    }
    if (!event.repeat && key === "e") {
      this.interact();
    }
    if (!event.repeat && ["1", "2", "3"].includes(key)) {
      this.windSheave(Number(key) - 1);
    }
    if (!event.repeat && key === "g") {
      this.mechanic.toggleCoupled();
      this.hint = this.mechanic.coupled
        ? "Gears coupled: winding a sheave also turns the next one clockwise."
        : "Gears uncoupled: each sheave winds independently.";
    }
    if (!event.repeat && key === "b") {
      this.mechanic.toggleBrace();
      this.hint = this.mechanic.braced
        ? "Crosswind brace set. Wind is steady."
        : "Brace released. Gusts can sway thread into a neighboring sheave.";
    }
  }

  onKeyUp(event) {
    this.keys.delete(event.key.toLowerCase());
  }

  onPointerDown(event) {
    if (event.button !== 0) {
      return;
    }

    const bounds = this.canvas.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * WORLD_WIDTH;
    const y = ((event.clientY - bounds.top) / bounds.height) * WORLD_HEIGHT;
    const sheaveIndex = BOBBINS.findIndex(
      (item) => Math.abs(item.x - x) <= 5 && Math.abs(item.y - y) <= 6,
    );

    if (sheaveIndex !== -1) {
      if (this.isNearSheave(sheaveIndex)) {
        this.windSheave(sheaveIndex);
      } else {
        this.mouseTarget = {
          x: BOBBINS[sheaveIndex].x,
          y: BOBBINS[sheaveIndex].y,
          action: "wind",
          sheaveIndex,
        };
        this.hint = `Heading to sheave ${String.fromCharCode(65 + sheaveIndex)}.`;
      }
    } else if (Math.abs(GONDOLA.x - x) <= 8 && Math.abs(GONDOLA.y - y) <= 10) {
      if (this.isNearGondola()) {
        this.interact();
      } else {
        this.mouseTarget = { x: GONDOLA.x, y: 83, action: "interact" };
        this.hint = "Heading over to the gondola.";
      }
    } else {
      this.mouseTarget = { x, y, action: "move" };
      if (y < this.player.y - 6) {
        this.jumpQueued = true;
      }
      this.hint = "Walking to your marker. Click a bobbin or the gondola to interact.";
    }
  }

  onWindButton(event) {
    this.windSheave(Number(event.currentTarget.dataset.wind));
  }

  onGearButton() {
    this.mechanic.toggleCoupled();
    this.hint = this.mechanic.coupled
      ? "Gears coupled: winding a sheave also turns the next one clockwise."
      : "Gears uncoupled: each sheave winds independently.";
    this.render();
  }

  onBraceButton() {
    this.mechanic.toggleBrace();
    this.hint = this.mechanic.braced
      ? "Crosswind brace set. Wind is steady."
      : "Brace released. Gusts can sway thread into a neighboring sheave.";
    this.render();
  }

  onFrame(time) {
    if (!this.running) {
      return;
    }

    const deltaTime = this.previousTime === 0 ? 0 : Math.min((time - this.previousTime) / 1000, 0.05);
    this.previousTime = time;
    this.elapsed += deltaTime;
    this.mechanic.update(deltaTime);
    this.update(deltaTime);
    this.render();
    this.frameId = requestAnimationFrame(this.onFrame);
  }

  update(deltaTime) {
    const moveLeft = this.keys.has("arrowleft") || this.keys.has("a");
    const moveRight = this.keys.has("arrowright") || this.keys.has("d");
    const direction = Number(moveRight) - Number(moveLeft);
    const target = this.mouseTarget;
    if (direction !== 0) {
      this.player.velocityX = direction * 42;
    } else if (target) {
      const targetPlatform = PLATFORMS.find(
        (platform) => target.x >= platform.x && target.x <= platform.x + platform.width,
      );
      const currentPlatform = this.grounded
        ? PLATFORMS.find((platform) => Math.abs(this.player.y + PLAYER_HEIGHT - platform.y) < 1)
        : null;
      const targetDirection = Math.sign(target.x - (this.player.x + PLAYER_WIDTH / 2));

      if (currentPlatform && targetPlatform && currentPlatform !== targetPlatform) {
        const edge = targetDirection > 0
          ? currentPlatform.x + currentPlatform.width - PLAYER_WIDTH
          : currentPlatform.x;
        const distanceToEdge = edge - this.player.x;
        this.player.velocityX = targetDirection * 42;
        if (Math.abs(distanceToEdge) <= 4 && this.grounded) {
          this.jumpQueued = true;
        }
      } else {
        const distanceToTarget = target.x - (this.player.x + PLAYER_WIDTH / 2);
        this.player.velocityX = Math.abs(distanceToTarget) > 1.5 ? Math.sign(distanceToTarget) * 42 : 0;
        if (this.player.velocityX === 0 && target.action === "move") {
          this.mouseTarget = null;
        }
      }
    } else {
      this.player.velocityX = 0;
    }
    this.player.x += this.player.velocityX * deltaTime;
    this.player.x = Math.max(0, Math.min(WORLD_WIDTH - PLAYER_WIDTH, this.player.x));

    if (this.jumpQueued) {
      if (this.grounded) {
        this.player.velocityY = -102;
        this.grounded = false;
      }
      this.jumpQueued = false;
    }

    const previousBottom = this.player.y + PLAYER_HEIGHT;
    this.player.velocityY += 230 * deltaTime;
    this.player.y += this.player.velocityY * deltaTime;
    this.grounded = false;

    if (this.player.velocityY >= 0) {
      for (const platform of PLATFORMS) {
        const bottom = this.player.y + PLAYER_HEIGHT;
        const overlaps = this.player.x + PLAYER_WIDTH > platform.x &&
          this.player.x < platform.x + platform.width;
        if (overlaps && previousBottom <= platform.y && bottom >= platform.y) {
          this.player.y = platform.y - PLAYER_HEIGHT;
          this.player.velocityY = 0;
          this.grounded = true;
          break;
        }
      }
    }

    if (this.player.y > WORLD_HEIGHT) {
      this.player.x = 12;
      this.player.y = 81;
      this.player.velocityY = 0;
      this.hint = "The valley caught you. Try that jump again!";
    }

    if (this.mouseTarget && this.mouseTarget.action === "wind" &&
      this.isNearSheave(this.mouseTarget.sheaveIndex)) {
      const sheaveIndex = this.mouseTarget.sheaveIndex;
      this.mouseTarget = null;
      this.windSheave(sheaveIndex);
    } else if (this.mouseTarget && this.mouseTarget.action === "interact" &&
      this.isNearGondola()) {
      this.mouseTarget = null;
      this.interact();
    }
  }

  isNearSheave(index) {
    const playerCenter = this.player.x + PLAYER_WIDTH / 2;
    const platform = PLATFORMS.find(
      (item) => BOBBINS[index].x >= item.x && BOBBINS[index].x <= item.x + item.width,
    );
    return Math.abs(playerCenter - BOBBINS[index].x) < 11 &&
      Boolean(platform) &&
      Math.abs(this.player.y + PLAYER_HEIGHT - platform.y) < 14;
  }

  isNearGondola() {
    const playerCenter = this.player.x + PLAYER_WIDTH / 2;
    return Math.abs(playerCenter - GONDOLA.x) < 13 &&
      Math.abs(this.player.y + PLAYER_HEIGHT - 83) < 13;
  }

  windSheave(index) {
    if (!this.mechanic.wind(index)) {
      this.hint = "That seam is already complete. Head to the gondola.";
      this.render();
      return;
    }

    if (!this.mechanic.complete) {
      const gustText = this.mechanic.sway !== 0 && !this.mechanic.braced
        ? " The crosswind nudged its neighbor."
        : "";
      this.hint = `Wound sheave ${String.fromCharCode(65 + index)}.${gustText}`;
      this.render();
    }
  }

  onSeamComplete() {
    this.hint = "Seam matched! Head to the gondola and press E to ride on.";
    this.render();
  }

  updateMechanicUI(state) {
    const pattern = document.getElementById("seam-pattern");
    pattern.replaceChildren();
    state.pattern.forEach((wraps, index) => {
      const marker = document.createElement("span");
      marker.className = "pattern-mark";
      marker.textContent = `${String.fromCharCode(65 + index)} · ${wraps}`;
      pattern.appendChild(marker);
    });

    state.wraps.forEach((wraps, index) => {
      document.getElementById(`winding-${index}`).textContent = String(wraps);
      document.getElementById(`sheave-${index}`).setAttribute(
        "aria-label",
        `Wind sheave ${String.fromCharCode(65 + index)}. Current wraps ${wraps}; target ${state.pattern[index]}.`,
      );
    });
    document.getElementById("thread-progress").textContent = `${state.matchedCount} / 3`;
    document.getElementById("matched-progress").textContent = `${state.matchedCount} / 3`;
    const windState = document.getElementById("wind-state");
    windState.textContent = state.sway === 0
      ? "Crosswind: calm"
      : `Crosswind: ${state.sway > 0 ? "right" : "left"}${state.braced ? " · braced" : " · gusting"}`;
    windState.dataset.sway = String(state.sway);
    document.getElementById("gear-toggle").setAttribute("aria-pressed", String(state.coupled));
    document.getElementById("gear-toggle").textContent =
      `Gear coupling: ${state.coupled ? "on" : "off"} · G`;
    document.getElementById("brace-toggle").setAttribute("aria-pressed", String(state.braced));
    document.getElementById("brace-toggle").textContent =
      `Crosswind brace: ${state.braced ? "on" : "off"} · B`;
  }

  interact() {
    const sheaveIndex = BOBBINS.findIndex((_, index) => this.isNearSheave(index));
    if (sheaveIndex !== -1) {
      this.windSheave(sheaveIndex);
      return;
    }

    if (!this.isNearGondola()) {
      this.hint = "Get close to a sheave to wind it, or the gondola to board.";
      return;
    }
    if (!this.mechanic.complete) {
      this.hint = "Match all three seam marks before boarding the gondola.";
      return;
    }

    if (this.currentLevel === this.levels.length - 1) {
      this.hint = "All five routes cleared! What a lovely ride.";
      return;
    }

    this.setLevel(this.currentLevel + 1);
    this.hint = "New seam pattern. Wind the three sheaves.";
  }

  drawMountain(context, center, base, height, color) {
    context.fillStyle = color;
    for (let row = 0; row < height; row += 3) {
      const halfWidth = Math.floor((row / height) * 31);
      context.fillRect(center - halfWidth, base - height + row, halfWidth * 2 + 3, 3);
    }
    context.fillStyle = "#d9eee0";
    context.fillRect(center - 2, base - height, 5, 3);
    context.fillRect(center - 7, base - height + 3, 4, 3);
  }

  drawCloud(context, x, y, color) {
    context.fillStyle = color;
    context.fillRect(x + 3, y, 10, 3);
    context.fillRect(x, y + 3, 19, 4);
    context.fillRect(x + 4, y + 7, 12, 2);
  }

  drawBobbin(context, bobbin, level, index) {
    const x = Math.round(bobbin.x);
    const y = Math.round(bobbin.y);
    const wraps = this.mechanic.wraps[index];
    context.fillStyle = "#283d49";
    context.fillRect(x - 4, y - 4, 9, 10);
    context.fillStyle = "#f4d28a";
    context.fillRect(x - 3, y - 3, 7, 2);
    context.fillRect(x - 3, y + 3, 7, 2);
    context.fillStyle = level.spool;
    context.fillRect(x - 2, y - 1, 5, 4);
    context.fillStyle = "#fff0bc";
    context.fillRect(x - 1, y, 3, 1);
    for (let wrap = 0; wrap < wraps; wrap += 1) {
      context.fillStyle = wrap % 2 === 0 ? "#fff0bc" : level.spool;
      context.fillRect(x - 2, y + 4 + wrap, 5, 1);
    }
    context.fillStyle = "#283d49";
    for (let pip = 0; pip < 3; pip += 1) {
      context.fillStyle = pip < wraps ? "#f4d28a" : "#596b68";
      context.fillRect(x - 3 + pip * 3, y + 7, 2, 1);
    }
  }

  drawGondola(context, x, y) {
    context.fillStyle = "#344952";
    context.fillRect(x - 1, 20, 2, y - 17);
    context.fillStyle = "#e9c174";
    context.fillRect(x - 7, y, 14, 2);
    context.fillStyle = "#354d59";
    context.fillRect(x - 8, y + 2, 16, 8);
    context.fillStyle = "#91c5bd";
    context.fillRect(x - 6, y + 3, 4, 3);
    context.fillRect(x + 2, y + 3, 4, 3);
    context.fillStyle = "#d97f61";
    context.fillRect(x - 8, y + 8, 16, 2);
    context.fillStyle = "#f4d28a";
    context.fillRect(x - 3, y + 5, 2, 3);
    context.fillRect(x + 1, y + 5, 2, 3);
  }

  drawScene(context, level) {
    context.fillStyle = level.sky;
    context.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    context.fillStyle = "#fff0c1";
    context.fillRect(165, 12, 9, 9);
    context.fillRect(162, 15, 15, 3);
    this.drawCloud(context, 20, 18, "#d5eee0");
    this.drawCloud(context, 61, 31, "#c8e5df");
    this.drawMountain(context, 35, 91, 48, level.far);
    this.drawMountain(context, 105, 91, 59, level.near);
    this.drawMountain(context, 176, 91, 42, level.far);

    context.fillStyle = level.cable;
    context.fillRect(0, 20, WORLD_WIDTH, 1);
    context.fillRect(27, 15, 3, 16);
    context.fillRect(24, 15, 9, 2);
    context.fillRect(157, 14, 3, 17);
    context.fillRect(154, 14, 9, 2);
    const hangingY = 27 + Math.round(Math.sin(this.elapsed * 1.5) * 2) + this.mechanic.sway;
    this.drawGondola(context, 111, hangingY);

    for (const platform of PLATFORMS) {
      context.fillStyle = level.ground;
      context.fillRect(platform.x, platform.y, platform.width, WORLD_HEIGHT - platform.y);
      context.fillStyle = level.grass;
      context.fillRect(platform.x, platform.y, platform.width, 3);
      context.fillStyle = "#2d4d4b";
      for (let x = platform.x + 5; x < platform.x + platform.width; x += 13) {
        context.fillRect(x, platform.y + 9 + ((x * 3) % 9), 3, 2);
      }
    }

    const threadSway = this.mechanic.braced ? 0 : this.mechanic.sway;
    context.strokeStyle = "#ead6a4";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(BOBBINS[0].x, BOBBINS[0].y);
    context.quadraticCurveTo(72, 83 + threadSway * 3, BOBBINS[1].x, BOBBINS[1].y);
    context.quadraticCurveTo(127, 71 + threadSway * 3, BOBBINS[2].x, BOBBINS[2].y);
    context.stroke();

    context.fillStyle = "#405c61";
    context.fillRect(166, 73, 21, 10);
    context.fillStyle = "#e9c174";
    context.fillRect(165, 71, 23, 3);
    context.fillStyle = "#6b9f91";
    context.fillRect(169, 75, 5, 5);
    context.fillRect(179, 75, 5, 5);
    context.fillStyle = "#354d59";
    context.fillRect(175, 75, 3, 8);
    context.fillStyle = this.mechanic.complete ? "#f5d276" : "#b78560";
    context.fillRect(173, 68, 7, 4);

    BOBBINS.forEach((bobbin, index) => {
      this.drawBobbin(context, bobbin, level, index);
    });

    if (this.mouseTarget) {
      const markerX = Math.round(this.mouseTarget.x);
      const markerY = Math.round(this.mouseTarget.y);
      context.fillStyle = "#fff0bc";
      context.fillRect(markerX - 1, markerY - 6, 2, 3);
      context.fillRect(markerX - 1, markerY + 4, 2, 3);
      context.fillRect(markerX - 6, markerY - 1, 3, 2);
      context.fillRect(markerX + 4, markerY - 1, 3, 2);
    }

    const playerX = Math.round(this.player.x);
    const playerY = Math.round(this.player.y);
    context.fillStyle = "#263b49";
    context.fillRect(playerX + 1, playerY + 2, 5, 7);
    context.fillStyle = "#f0bd8c";
    context.fillRect(playerX + 2, playerY, 4, 4);
    context.fillStyle = "#4a3945";
    context.fillRect(playerX + 1, playerY - 1, 6, 2);
    context.fillStyle = "#e47765";
    context.fillRect(playerX, playerY + 5, 7, 2);
    context.fillStyle = "#f2d594";
    context.fillRect(playerX + 1, playerY + 9, 2, 1);
    context.fillRect(playerX + 5, playerY + 9, 2, 1);
  }

  render() {
    const level = this.levels[this.currentLevel];
    this.drawScene(this.sceneContext, level);
    this.context.imageSmoothingEnabled = false;
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.context.drawImage(this.scene, 0, 0, this.canvas.width, this.canvas.height);

    document.getElementById("level-name").textContent = level.name;
    document.getElementById("level-count").textContent =
      `${this.currentLevel + 1} / ${this.levels.length}`;
    document.getElementById("game-hint").textContent = this.hint;
  }
}

const canvas = document.getElementById("game-canvas");
if (!(canvas instanceof HTMLCanvasElement)) {
  throw new Error("The game canvas element was not found.");
}

const game = new Game(canvas, LEVELS);
game.start();
