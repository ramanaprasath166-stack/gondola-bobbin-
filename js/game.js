"use strict";

const LEVELS = [
  {
    name: "Pinevale Calm Station",
    sky: "#9bd5ce",
    far: "#719fa3",
    near: "#456d78",
    ground: "#416b58",
    grass: "#8bc879",
    cable: "#334e58",
    spool: "#ed805f",
    seam: [2, 1, 2],
    calm: true,
    guide: [
      { action: "wind", sheave: 0, wraps: 2, text: "Welcome to Pinevale Calm Station. Gears and wind are paused for practice. Wind Sheave A twice with its button or key 1." },
      { action: "wind", sheave: 1, wraps: 1, text: "Nice winding. Sheave A now matches. Wind Sheave B once with its button or key 2." },
      { action: "wind", sheave: 2, wraps: 2, text: "Two down. Wind Sheave C twice with its button or key 3 to finish the simple A · B · C seam." },
      { action: "board", text: "The seam is ready. Walk to the gondola on the right and press E to board; there's no crosswind in this lesson." },
    ],
    gearLock: true,
    maxMistakes: 3,
    cleanReward: 150,
    objectives: [
      { action: "wind", sheave: 0, from: 0, to: 1, label: "Wind Sheave A to 1 wrap", reward: 100 },
      { action: "wind", sheave: 0, from: 1, to: 2, label: "Finish Sheave A at 2 wraps", reward: 100 },
      { action: "wind", sheave: 1, from: 0, to: 1, label: "Wind Sheave B to 1 wrap", reward: 100 },
      { action: "wind", sheave: 2, from: 0, to: 1, label: "Wind Sheave C to 1 wrap", reward: 100 },
      { action: "wind", sheave: 2, from: 1, to: 2, label: "Finish Sheave C at 2 wraps", reward: 100 },
      { action: "board", label: "Board the gondola", reward: 250 },
    ],
  },
  {
    name: "Cloudbreak Gear Station",
    sky: "#a9c5e2",
    far: "#829cc2",
    near: "#566b9a",
    ground: "#435678",
    grass: "#a2c6a1",
    cable: "#35445f",
    spool: "#f1b65e",
    seam: [2, 1, 2],
    calm: false,
    windSchedule: {
      initialCalm: 2,
      calmDuration: 1.5,
      warningDuration: 1.5,
      gustDuration: 2.5,
      firstDirection: 1,
    },
    guide: [
      { action: "couple", coupled: true, text: "Welcome to Cloudbreak Gear Station. Press G or the gear button to couple the reels." },
      { action: "brace", braced: true, text: "Crosswinds can divert a wrap. Press B or the brace button before winding; the forecast gives you time, and the brace blocks thread drift." },
      { action: "wind", sheave: 0, wraps: 1, text: "Wind Sheave A once. Its connected neighbor, B, will gain a wrap too. Keep the brace set through any gust." },
      { action: "wind", sheave: 2, wraps: 1, text: "Momentum travels around the train: wind Sheave C once to add a wrap to C and A." },
      { action: "couple", coupled: false, text: "A and C now match. Press G to uncouple before the finishing turn." },
      { action: "wind", sheave: 2, wraps: 2, text: "With the gears free, wind Sheave C once more to finish the seam without transferring momentum." },
      { action: "board", text: "All seam marks match. The brace stays set through the gusts. Reach the gondola and press E to clear Cloudbreak Gear Station." },
    ],
    maxMistakes: 4,
    cleanReward: 200,
    objectives: [
      { action: "couple", coupled: true, label: "Couple the gear train", reward: 100 },
      { action: "brace", braced: true, label: "Brace against the crosswind", reward: 100 },
      { action: "wind", sheave: 0, coupled: true, braced: true, expectedWraps: [1, 1, 0], label: "Wind A and transfer one wrap to B", reward: 150 },
      { action: "wind", sheave: 2, coupled: true, braced: true, expectedWraps: [2, 1, 1], label: "Wind C and transfer one wrap to A", reward: 150 },
      { action: "couple", coupled: false, label: "Uncouple the gear train", reward: 100 },
      { action: "wind", sheave: 2, coupled: false, braced: true, expectedWraps: [2, 1, 2], label: "Finish C without transferring a wrap", reward: 150 },
      { action: "board", label: "Board the gondola", reward: 250 },
    ],
  },
  {
    name: "Windly Ridge Station",
    sky: "#b9d5dc",
    far: "#91b5c5",
    near: "#587d99",
    ground: "#3d6078",
    grass: "#a9d2c8",
    cable: "#354f66",
    spool: "#eaa66d",
    seam: [1, 3, 1],
    freeBrace: true,
    windSchedule: {
      initialCalm: 1.5,
      calmDuration: 1,
      warningDuration: 1.5,
      gustDuration: 2.5,
      firstDirection: -1,
    },
    guide: [
      { action: "wind", sheave: 0, wraps: 1, text: "Welcome to Windly Ridge. Crosswinds alternate left and right, and cable sway follows the gust. Unbraced gusts can also push you sideways in midair. Wind in a calm window or brace with B to steady thread and footing." },
      { action: "wind", sheave: 1, wraps: 1, text: "Check the forecast before each turn. If a gust is active, brace with B or wait for the next calm window; an unsafe attempt will not change wraps." },
      { action: "wind", sheave: 2, wraps: 1, text: "Wind Sheave C to 1 wrap. The gust direction tells you which neighbor an unbraced turn would affect." },
      { action: "wind", sheave: 1, wraps: 2, text: "Sheave B needs two more wraps. You can brace for a steady turn or wait out the short gust cycle." },
      { action: "wind", sheave: 1, wraps: 3, text: "Finish B at 3 wraps. Check the wind state again before turning; the brace is optional and can be toggled whenever needed." },
      { action: "board", text: "The A · B · C seam is aligned. Reach the gondola and press E to leave Windly Ridge." },
    ],
    maxMistakes: 4,
    cleanReward: 200,
    objectives: [
      { action: "wind", sheave: 0, from: 0, to: 1, safeWind: true, label: "Wind A safely to 1 wrap", reward: 100 },
      { action: "wind", sheave: 1, from: 0, to: 1, safeWind: true, label: "Wind B safely to 1 wrap", reward: 100 },
      { action: "wind", sheave: 2, from: 0, to: 1, safeWind: true, label: "Wind C safely to 1 wrap", reward: 100 },
      { action: "wind", sheave: 1, from: 1, to: 2, safeWind: true, label: "Wind B safely to 2 wraps", reward: 100 },
      { action: "wind", sheave: 1, from: 2, to: 3, safeWind: true, label: "Finish B safely at 3 wraps", reward: 100 },
      { action: "board", label: "Board the gondola", reward: 250 },
    ],
  },
  {
    name: "Frostthread Gear Workshop",
    sky: "#c5deea",
    far: "#93b3c5",
    near: "#607d98",
    ground: "#40566e",
    grass: "#b3d0c7",
    cable: "#2f465c",
    spool: "#f0bd77",
    seam: [2, 3, 2],
    spoolBudget: 5,
    chargeMistimedSpool: true,
    windSchedule: {
      initialCalm: 2.5,
      calmDuration: 1.5,
      warningDuration: 1.5,
      gustDuration: 2.5,
      firstDirection: 1,
    },
    guide: [
      { action: "couple", coupled: true, text: "Welcome to Frostthread Gear Workshop. Five spools allow four planned turns and one timing slip. Couple the train, then brace before winding." },
      { action: "brace", braced: true, text: "The brace blocks thread drift through the first three coupled turns. A mistimed final turn will cost the spare spool." },
      { action: "wind", sheave: 0, wraps: 1, text: "Coupled turns add a wrap to the selected sheave and its neighbor. Wind A once: A · 1, B · 1, C · 0." },
      { action: "wind", sheave: 1, wraps: 2, text: "Route through B next. Its gear transfers a wrap to C: A · 1, B · 2, C · 1." },
      { action: "wind", sheave: 2, wraps: 2, text: "Wind C once while coupled to bring A · 2, B · 2, C · 2. Keep the brace set through gusts; one mistimed attempt is the only spare spool." },
      { action: "couple", coupled: false, text: "The A and C counts now match. Uncouple before the final B turn so the gear does not over-wind C." },
      { action: "brace", braced: false, text: "Release the brace for the final timed route. Wait through any gust; the last turn must land in the brief calm window." },
      { action: "wind", sheave: 1, wraps: 3, text: "Wind B once independently during calm. A late or early attempt wastes a spool, but one spare turn is reserved for recovery." },
      { action: "board", text: "The seam is aligned. Reach the gondola and press E to finish the frozen workshop route." },
    ],
    maxMistakes: 3,
    cleanReward: 200,
    objectives: [
      { action: "couple", coupled: true, label: "Couple the gear train", reward: 100 },
      { action: "brace", braced: true, label: "Brace for the three coupled turns", reward: 100 },
      { action: "wind", sheave: 0, coupled: true, braced: true, safeWind: true, expectedWraps: [1, 1, 0], label: "Wind A and transfer one wrap to B", reward: 100 },
      { action: "wind", sheave: 1, coupled: true, braced: true, safeWind: true, expectedWraps: [1, 2, 1], label: "Route B's wrap to C", reward: 100 },
      { action: "wind", sheave: 2, coupled: true, braced: true, safeWind: true, expectedWraps: [2, 2, 2], label: "Route C's wrap back to A", reward: 100 },
      { action: "couple", coupled: false, label: "Uncouple before the final B turn", reward: 100 },
      { action: "brace", braced: false, label: "Release the brace for the calm window", reward: 100 },
      { action: "wind", sheave: 1, coupled: false, braced: false, safeWind: true, windPhase: "calm", expectedWraps: [2, 3, 2], label: "Wind B independently during calm", reward: 150 },
      { action: "board", label: "Board the gondola", reward: 300 },
    ],
  },
  {
    name: "Grand Tramway Summit",
    sky: "#b7d9df",
    far: "#91b5c5",
    near: "#587d99",
    ground: "#3d6078",
    grass: "#a9d2c8",
    cable: "#354f66",
    spool: "#f2ae77",
    seam: [3, 2, 3],
    windStrength: 2,
    windSchedule: {
      initialCalm: 2,
      calmDuration: 2,
      warningDuration: 1.5,
      gustDuration: 2.5,
      firstDirection: -1,
    },
    spoolBudget: 5,
    chargeMistimedSpool: true,
    spoolConservationBonus: 200,
    victoryReward: 500,
    guide: [
      { action: "wind", sheave: 0, wraps: 1, text: "Welcome to the Grand Tramway. Wait for the strong gust from the left, then wind A once without bracing: the force will route two extra wraps to C." },
      { action: "couple", coupled: true, text: "Now couple the gear train. These linked transfers will fill the remaining A, B, and C counts." },
      { action: "brace", braced: true, text: "Strong gusts can push thread two wraps downstream and shove you in midair. Brace before the linked turns." },
      { action: "wind", sheave: 0, wraps: 2, text: "Wind A while coupled and braced. The train adds one wrap to B: A · 2, B · 1, C · 2." },
      { action: "wind", sheave: 1, wraps: 2, text: "Wind B while still coupled. Its linked turn brings the wraps to A · 2, B · 2, C · 3." },
      { action: "couple", coupled: false, text: "Disconnect the train so the last A turn cannot spill into B." },
      { action: "brace", braced: false, text: "Release the brace and watch the forecast. The last A turn is allowed only in calm." },
      { action: "wind", sheave: 0, wraps: 3, text: "Wind A independently in the calm window to finish A · 3, B · 2, C · 3. One spool is reserved for a mistimed attempt." },
      { action: "board", text: "The seam is aligned and the gear is uncoupled. Gusts push you while airborne: reach the gondola, then board during calm with the brace released to seal your final score." },
    ],
    maxMistakes: 3,
    cleanReward: 300,
    objectives: [
      { action: "wind", sheave: 0, braced: false, windPhase: "gust", windDirection: -1, expectedWraps: [1, 0, 2], label: "Route two wraps to C on the strong left gust", reward: 200 },
      { action: "couple", coupled: true, label: "Couple the linked gear train", reward: 100 },
      { action: "brace", braced: true, label: "Brace for the strong linked turns", reward: 100 },
      { action: "wind", sheave: 0, coupled: true, braced: true, safeWind: true, expectedWraps: [2, 1, 2], label: "Wind A and transfer one wrap to B", reward: 150 },
      { action: "wind", sheave: 1, coupled: true, braced: true, safeWind: true, expectedWraps: [2, 2, 3], label: "Wind B and transfer one wrap to C", reward: 150 },
      { action: "couple", coupled: false, label: "Uncouple before the finishing turn", reward: 100 },
      { action: "brace", braced: false, label: "Release the brace for the calm window", reward: 100 },
      { action: "wind", sheave: 0, coupled: false, braced: false, safeWind: true, windPhase: "calm", expectedWraps: [3, 2, 3], label: "Finish A independently during calm", reward: 200 },
      { action: "board", coupled: false, braced: false, windPhase: "calm", expectedWraps: [3, 2, 3], label: "Board the final tramway during calm", reward: 500 },
    ],
  },
];

const WORLD_WIDTH = 200;
const WORLD_HEIGHT = 125;
const PLAYER_WIDTH = 7;
const PLAYER_HEIGHT = 10;
const FIXED_STEP = 1 / 120;
const MAX_FRAME_DELTA = 0.1;
const MAX_PHYSICS_STEPS = 12;
const PLAYER_SPEED = 42;
const PLAYER_GUST_FORCE = 48;
const PLAYER_MAX_HORIZONTAL_SPEED = 52;
const PLAYER_AIR_DRAG = 8;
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

function rectanglesOverlap(first, second) {
  return first.x < second.x + second.width &&
    first.x + first.width > second.x &&
    first.y < second.y + second.height &&
    first.y + first.height > second.y;
}

function inflateRectangle(rectangle, horizontal, vertical) {
  return {
    x: rectangle.x - horizontal,
    y: rectangle.y - vertical,
    width: rectangle.width + horizontal * 2,
    height: rectangle.height + vertical * 2,
  };
}

function moveTowards(value, target, maximumChange) {
  if (value < target) {
    return Math.min(value + maximumChange, target);
  }
  return Math.max(value - maximumChange, target);
}

class Game {
  constructor(canvas, levels) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.scene = document.createElement("canvas");
    this.scene.width = WORLD_WIDTH;
    this.scene.height = WORLD_HEIGHT;
    this.sceneContext = this.scene.getContext("2d");
    this.backgrounds = new Array(levels.length).fill(null);
    if (!this.context || !this.sceneContext) {
      throw new Error("A 2D canvas context could not be created.");
    }
    this.context.imageSmoothingEnabled = false;

    this.levels = levels;
    this.currentLevel = 0;
    this.running = false;
    this.frameId = null;
    this.previousTime = 0;
    this.accumulator = 0;
    this.elapsed = 0;
    this.levelElapsed = 0;
    this.lastHudSecond = -1;
    this.keys = new Set();
    this.storageKey = "gondola-bobbin-progress-v1";
    this.settings = {
      showGuides: true,
      showHudWarnings: true,
      musicVolume: 55,
      effectsVolume: 75,
    };
    const savedProgress = this.loadProgress();
    this.unlockedLevels = savedProgress.unlockedLevels;
    this.completedLevels = savedProgress.completedLevels;
    this.bestScore = savedProgress.bestScore;
    this.settings = savedProgress.settings;
    this.hasStarted = false;
    this.audio = new window.GameAudioManager((message, error) => {
      const warning = document.getElementById("audio-warning");
      warning.textContent = message;
      warning.hidden = false;
      console.error(message, error);
    });
    this.audio.setMusicVolume(this.settings.musicVolume / 100);
    this.audio.setEffectsVolume(this.settings.effectsVolume / 100);
    this.particles = new window.PixelParticleSystem(WORLD_WIDTH, WORLD_HEIGHT);
    this.mechanic = null;
    this.objectives = null;
    this.mouseTarget = null;
    this.grounded = false;
    this.jumpQueued = false;
    this.player = { x: 12, y: 81, velocityX: 0, velocityY: 0 };
    this.hint = "Match the seam pattern by winding each sheave.";
    this.onFrame = this.onFrame.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);
    this.onPointerDown = this.onPointerDown.bind(this);
    this.onTouchControlDown = this.onTouchControlDown.bind(this);
    this.onTouchControlUp = this.onTouchControlUp.bind(this);
    this.onWindButton = this.onWindButton.bind(this);
    this.onGearButton = this.onGearButton.bind(this);
    this.onBraceButton = this.onBraceButton.bind(this);
    this.onRetryLevel = this.onRetryLevel.bind(this);
    this.onContinueLevel = this.onContinueLevel.bind(this);

    document.addEventListener("keydown", this.onKeyDown);
    document.addEventListener("keyup", this.onKeyUp);
    window.addEventListener("blur", () => {
      this.keys.clear();
      document.querySelectorAll("[data-control]").forEach((button) => {
        button.setAttribute("aria-pressed", "false");
      });
    });
    this.canvas.addEventListener("pointerdown", this.onPointerDown);
    document.querySelectorAll("[data-control]").forEach((button) => {
      button.addEventListener("pointerdown", this.onTouchControlDown);
      button.addEventListener("pointerup", this.onTouchControlUp);
      button.addEventListener("pointercancel", this.onTouchControlUp);
      button.addEventListener("lostpointercapture", this.onTouchControlUp);
    });
    document.querySelectorAll("[data-wind]").forEach((button) => {
      button.addEventListener("click", this.onWindButton);
    });
    document.getElementById("gear-toggle").addEventListener("click", this.onGearButton);
    document.getElementById("brace-toggle").addEventListener("click", this.onBraceButton);
    document.getElementById("retry-level").addEventListener("click", this.onRetryLevel);
    document.getElementById("continue-level").addEventListener("click", this.onContinueLevel);
    document.getElementById("result-home").addEventListener("click", () => {
      this.hasStarted = false;
      this.updateMenuUI();
      this.showScreen("home-screen");
    });
    document.getElementById("play-button").addEventListener("click", () => this.play());
    document.getElementById("open-levels").addEventListener("click", () => {
      this.updateMenuUI();
      this.showScreen("level-select-screen");
    });
    document.getElementById("open-how-to-play").addEventListener("click", () => {
      this.showScreen("how-to-play-screen");
    });
    document.getElementById("open-settings").addEventListener("click", () => {
      this.updateSettingsInputs();
      this.showScreen("settings-screen");
    });
    document.getElementById("game-menu").addEventListener("click", () => {
      this.updateMenuUI();
      this.showScreen("home-screen");
    });
    document.querySelectorAll("[data-screen]").forEach((button) => {
      button.addEventListener("click", (event) => {
        this.showScreen(event.currentTarget.dataset.screen);
      });
    });
    document.getElementById("setting-guides").addEventListener("change", (event) => {
      this.settings.showGuides = event.currentTarget.checked;
      this.saveProgress();
      this.updateGuideUI(this.guide.getState());
    });
    document.getElementById("setting-hud-warnings").addEventListener("change", (event) => {
      this.settings.showHudWarnings = event.currentTarget.checked;
      this.saveProgress();
      document.getElementById("hud-warning").hidden = !this.settings.showHudWarnings;
    });
    document.getElementById("setting-music-volume").addEventListener("input", (event) => {
      this.settings.musicVolume = Number(event.currentTarget.value);
      document.getElementById("music-volume-value").textContent =
        `${this.settings.musicVolume}%`;
      this.audio.setMusicVolume(this.settings.musicVolume / 100);
    });
    document.getElementById("setting-music-volume").addEventListener("change", () => {
      this.saveProgress();
    });
    document.getElementById("setting-effects-volume").addEventListener("input", (event) => {
      this.settings.effectsVolume = Number(event.currentTarget.value);
      document.getElementById("effects-volume-value").textContent =
        `${this.settings.effectsVolume}%`;
      this.audio.setEffectsVolume(this.settings.effectsVolume / 100);
    });
    document.getElementById("setting-effects-volume").addEventListener("change", () => {
      this.saveProgress();
    });
    this.guide = new window.LevelGuide(
      levels,
      (state) => this.updateGuideUI(state),
    );
    this.objectives = new window.LevelObjectiveTracker(
      levels,
      (state) => this.updateObjectiveUI(state),
    );
    this.mechanic = new window.SheaveMechanic(
      levels,
      (state) => this.updateMechanicUI(state),
      () => this.onSeamComplete(),
    );
    this.resetLevel();
    this.updateMenuUI();
    this.updateSettingsInputs();
    this.showScreen("home-screen");
  }

  loadProgress() {
    const defaults = {
      unlockedLevels: 1,
      completedLevels: 0,
      bestScore: 0,
      settings: {
        showGuides: true,
        showHudWarnings: true,
        musicVolume: 55,
        effectsVolume: 75,
      },
    };

    try {
      const stored = window.localStorage.getItem(this.storageKey);
      if (stored === null) {
        return defaults;
      }

      const saved = JSON.parse(stored);
      if (
        !saved ||
        (saved.version !== 1 && saved.version !== 2 && saved.version !== 3) ||
        !Number.isInteger(saved.unlockedLevels) ||
        saved.unlockedLevels < 1 ||
        saved.unlockedLevels > this.levels.length ||
        (saved.version === 3 &&
          (!Number.isInteger(saved.completedLevels) ||
            saved.completedLevels < 0 ||
            saved.completedLevels > this.levels.length ||
            saved.completedLevels > saved.unlockedLevels)) ||
        !Number.isSafeInteger(saved.bestScore) ||
        saved.bestScore < 0 ||
        !saved.settings ||
        typeof saved.settings.showGuides !== "boolean" ||
        typeof saved.settings.showHudWarnings !== "boolean" ||
        (saved.version >= 2 &&
          (!Number.isInteger(saved.settings.musicVolume) ||
            saved.settings.musicVolume < 0 || saved.settings.musicVolume > 100 ||
            !Number.isInteger(saved.settings.effectsVolume) ||
            saved.settings.effectsVolume < 0 || saved.settings.effectsVolume > 100))
      ) {
        throw new TypeError("Saved game progress has an invalid format.");
      }

      return {
        unlockedLevels: saved.unlockedLevels,
        completedLevels: saved.version === 3
          ? saved.completedLevels
          : Math.max(0, saved.unlockedLevels - 1),
        bestScore: saved.bestScore,
        settings: {
          showGuides: saved.settings.showGuides,
          showHudWarnings: saved.settings.showHudWarnings,
          musicVolume: saved.version === 1
            ? defaults.settings.musicVolume
            : saved.settings.musicVolume,
          effectsVolume: saved.version === 1
            ? defaults.settings.effectsVolume
            : saved.settings.effectsVolume,
        },
      };
    } catch (error) {
      this.showStorageWarning(
        "Saved progress could not be loaded. You can play, but progress may not persist.",
        error,
      );
      return defaults;
    }
  }

  saveProgress() {
    const saved = {
      version: 3,
      unlockedLevels: this.unlockedLevels,
      completedLevels: this.completedLevels,
      bestScore: this.bestScore,
      settings: this.settings,
    };

    try {
      window.localStorage.setItem(this.storageKey, JSON.stringify(saved));
      document.getElementById("storage-warning").hidden = true;
      return true;
    } catch (error) {
      this.showStorageWarning(
        "Progress or settings could not be saved in this browser.",
        error,
      );
      return false;
    }
  }

  showStorageWarning(message, error) {
    const warning = document.getElementById("storage-warning");
    warning.textContent = message;
    warning.hidden = false;
    console.error(message, error);
  }

  updateMenuUI() {
    document.getElementById("menu-unlocked").textContent =
      `${this.unlockedLevels} / ${this.levels.length}`;
    document.getElementById("menu-completed").textContent =
      `${this.completedLevels} / ${this.levels.length}`;
    document.getElementById("menu-best-score").textContent = String(this.bestScore);
    document.getElementById("play-button").textContent = this.hasStarted
      ? "Resume"
      : this.completedLevels === this.levels.length
        ? "Replay finale"
        : this.completedLevels > 0
          ? "Continue"
          : "Play";

    const levelList = document.getElementById("level-list");
    levelList.replaceChildren();
    this.levels.forEach((level, index) => {
      const unlocked = index < this.unlockedLevels;
      const button = document.createElement("button");
      button.className = "level-card";
      button.type = "button";
      button.disabled = !unlocked;
      button.setAttribute(
        "aria-label",
        `Level ${index + 1}: ${level.name}, ${unlocked ? "unlocked" : "locked"}`,
      );

      const title = document.createElement("strong");
      title.textContent = `${index + 1}. ${level.name}`;
      const seam = document.createElement("small");
      seam.textContent = `Target seam · ${level.seam.join(" / ")}`;
      const availability = document.createElement("span");
      availability.textContent = unlocked ? "Unlocked · Select" : "Locked";
      button.append(title, seam, availability);
      button.addEventListener("click", () => this.startLevel(index));
      levelList.appendChild(button);
    });
  }

  updateSettingsInputs() {
    document.getElementById("setting-guides").checked = this.settings.showGuides;
    document.getElementById("setting-hud-warnings").checked =
      this.settings.showHudWarnings;
    document.getElementById("setting-music-volume").value =
      String(this.settings.musicVolume);
    document.getElementById("music-volume-value").textContent =
      `${this.settings.musicVolume}%`;
    document.getElementById("setting-effects-volume").value =
      String(this.settings.effectsVolume);
    document.getElementById("effects-volume-value").textContent =
      `${this.settings.effectsVolume}%`;
    document.getElementById("hud-warning").hidden = !this.settings.showHudWarnings;
  }

  showScreen(screenId) {
    const screenIds = [
      "home-screen",
      "level-select-screen",
      "how-to-play-screen",
      "settings-screen",
      "game-screen",
    ];
    if (!screenIds.includes(screenId)) {
      throw new RangeError("The requested game screen does not exist.");
    }

    screenIds.forEach((id) => {
      document.getElementById(id).hidden = id !== screenId;
    });
    if (screenId === "game-screen") {
      this.audio.unlock();
      this.audio.startMusic(this.currentLevel);
      this.start();
      this.canvas.focus();
    } else {
      this.stop();
      this.audio.startMusic(-1);
      const screen = document.getElementById(screenId);
      const focusTarget = screen.querySelector("button:not(:disabled), input");
      if (focusTarget) {
        focusTarget.focus();
      }
    }
  }

  play() {
    if (!this.hasStarted) {
      this.setLevel(Math.min(this.unlockedLevels - 1, this.levels.length - 1), true);
      this.hasStarted = true;
    }
    this.showScreen("game-screen");
    this.updateMenuUI();
  }

  startLevel(index) {
    this.setLevel(index, true);
    this.hasStarted = true;
    this.updateMenuUI();
    this.showScreen("game-screen");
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
    this.keys.clear();
    document.querySelectorAll("[data-control]").forEach((button) => {
      button.setAttribute("aria-pressed", "false");
    });
    this.jumpQueued = false;
    this.mouseTarget = null;
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
    this.previousTime = 0;
    this.accumulator = 0;
  }

  setLevel(index, resetScore) {
    if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) {
      throw new RangeError("Level index is outside the configured levels.");
    }
    if (index >= this.unlockedLevels) {
      throw new RangeError("Level is locked until the previous route is cleared.");
    }

    this.currentLevel = index;
    this.resetLevel();
    this.particles.setTheme(index);
    this.guide.setLevel(index);
    this.objectives.setLevel(index, resetScore);
    this.mechanic.setLevel(index);
    if (this.audio.context) {
      this.audio.startMusic(index);
    }
    this.render();
  }

  resetLevel() {
    this.levelElapsed = 0;
    this.lastHudSecond = -1;
    this.player = { x: 12, y: 81, velocityX: 0, velocityY: 0 };
    this.grounded = false;
    this.jumpQueued = false;
    this.mouseTarget = null;
    this.hint = "Match the seam pattern by winding each sheave.";
  }

  onKeyDown(event) {
    if (!this.running) {
      return;
    }

    const key = event.key.toLowerCase();
    if (["arrowleft", "arrowright", "arrowup", " ", "w", "a", "d", "e", "1", "2", "3"].includes(key)) {
      event.preventDefault();
    }

    this.keys.add(key);
    if (["arrowleft", "arrowright", "arrowup", " ", "w", "a", "d"].includes(key)) {
      this.mouseTarget = null;
    }
    if (!event.repeat && ["e", "1", "2", "3", "g", "b"].includes(key)) {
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
      if (this.levels[this.currentLevel].gearLock) {
        this.hint = "Gears are paused during the calm-station lesson.";
      } else {
        this.toggleCoupling();
      }
    }
    if (!event.repeat && key === "b") {
      this.toggleBrace();
    }
  }

  onKeyUp(event) {
    this.keys.delete(event.key.toLowerCase());
  }

  onTouchControlDown(event) {
    if (event.button !== 0 || !this.running) {
      return;
    }

    event.preventDefault();
    const control = event.currentTarget.dataset.control;
    event.currentTarget.setAttribute("aria-pressed", "true");
    if (control === "jump") {
      this.jumpQueued = true;
    } else {
      this.keys.add(`touch-${control}`);
    }
    if (typeof event.currentTarget.setPointerCapture === "function") {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  }

  onTouchControlUp(event) {
    const control = event.currentTarget.dataset.control;
    this.keys.delete(`touch-${control}`);
    event.currentTarget.setAttribute("aria-pressed", "false");
  }

  onPointerDown(event) {
    if (event.button !== 0) {
      return;
    }
    this.mouseTarget = null;

    const bounds = this.canvas.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * WORLD_WIDTH;
    const y = ((event.clientY - bounds.top) / bounds.height) * WORLD_HEIGHT;
    const pointerBounds = { x, y, width: 1, height: 1 };
    const sheaveIndex = BOBBINS.findIndex(
      (_, index) => rectanglesOverlap(
        pointerBounds,
        inflateRectangle(this.getSheaveBounds(index), 4, 4),
      ),
    );

    if (sheaveIndex !== -1) {
      if (this.isNearSheave(sheaveIndex)) {
        this.windSheave(sheaveIndex, "player");
      } else {
        this.mouseTarget = {
          x: BOBBINS[sheaveIndex].x,
          y: BOBBINS[sheaveIndex].y,
          action: "wind",
          sheaveIndex,
        };
        this.hint = `Heading to sheave ${String.fromCharCode(65 + sheaveIndex)}.`;
      }
    } else if (rectanglesOverlap(pointerBounds, inflateRectangle(this.getGondolaBounds(), 2, 2))) {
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
    this.mouseTarget = null;
    this.windSheave(Number(event.currentTarget.dataset.wind));
  }

  onGearButton() {
    this.mouseTarget = null;
    this.toggleCoupling();
  }

  toggleCoupling() {
    if (this.levels[this.currentLevel].gearLock) {
      this.hint = "Gears are paused during the calm-station lesson.";
      this.render();
      return false;
    }
    if (this.objectives.active && this.objectives.status !== "active") {
      this.hint = this.objectives.status === "lost"
        ? "Lesson failed. Use Retry to restart this station."
        : "Lesson complete. Continue to the next station.";
      this.render();
      return false;
    }

    const nextCoupled = !this.mechanic.coupled;
    if (this.objectives.active && !this.objectives.tryCouple(nextCoupled)) {
      this.audio.playEffect("error");
      this.hint = this.objectives.status === "lost"
        ? "Too many incorrect actions. Retry this level."
        : `Follow the current objective. ${this.objectives.mistakes} / ${this.objectives.maxMistakes} mistakes.`;
      this.render();
      return false;
    }

    this.mechanic.toggleCoupled();
    this.audio.playEffect("gear");
    this.particles.burst(BOBBINS[1].x, BOBBINS[1].y + 10, "#f1c97e", 5);
    this.hint = this.mechanic.coupled
      ? "Gear train coupled. Each wind transfers a wrap clockwise."
      : "Gear train uncoupled. Sheaves now wind independently.";
    this.render();
    return true;
  }

  toggleBrace() {
    if (this.levels[this.currentLevel].calm) {
      this.hint = "No crosswind at the practice station; you don't need a brace.";
      this.render();
      return false;
    }
    if (this.objectives.active && this.objectives.status !== "active") {
      this.hint = this.objectives.status === "lost"
        ? "Route failed. Use Retry to restart this station."
        : "Lesson complete. Continue to the next station.";
      this.render();
      return false;
    }

    const nextBraced = !this.mechanic.braced;
    if (
      this.objectives.active &&
      !this.levels[this.currentLevel].freeBrace &&
      !this.objectives.tryBrace(nextBraced)
    ) {
      this.audio.playEffect("error");
      const objective = this.objectives.objectives[this.objectives.stepIndex];
      if (this.objectives.status === "lost") {
        this.hint = "Too many incorrect actions. Retry this level.";
      } else if (objective && objective.braced === true && !nextBraced) {
        this.hint = `Keep the brace set until the route is clear. ${this.objectives.mistakes} / ${this.objectives.maxMistakes} mistakes.`;
      } else if (objective && objective.braced === false && nextBraced) {
        const instruction = objective.windPhase === "gust"
          ? "Release the brace so the gust can route thread."
          : "Keep the brace released for the calm-window turn.";
        this.hint = `${instruction} ${this.objectives.mistakes} / ${this.objectives.maxMistakes} mistakes.`;
      } else {
        this.hint = `Follow the current objective. ${this.objectives.mistakes} / ${this.objectives.maxMistakes} mistakes.`;
      }
      this.render();
      return false;
    }

    this.mechanic.toggleBrace();
    this.audio.playEffect("brace");
    this.hint = this.mechanic.braced
      ? "Brace secured. It steadies thread and resists gusts while airborne."
      : "Brace released. Watch the wind forecast before winding or jumping.";
    this.render();
    return true;
  }

  onBraceButton() {
    this.mouseTarget = null;
    this.toggleBrace();
  }

  onFrame(time) {
    if (!this.running) {
      return;
    }

    const deltaTime = this.previousTime === 0
      ? 0
      : Math.min(Math.max((time - this.previousTime) / 1000, 0), MAX_FRAME_DELTA);
    this.previousTime = time;
    this.accumulator = Math.min(this.accumulator + deltaTime, MAX_FRAME_DELTA);
    let steps = 0;
    while (this.running && this.accumulator >= FIXED_STEP &&
      steps < MAX_PHYSICS_STEPS) {
      this.elapsed += FIXED_STEP;
      if (!this.objectives.active || this.objectives.status === "active") {
        this.levelElapsed += FIXED_STEP;
      }
      this.mechanic.update(FIXED_STEP);
      this.particles.update(
        FIXED_STEP,
        this.mechanic.sway * this.mechanic.windStrength,
      );
      this.update(FIXED_STEP);
      if (!this.running) {
        break;
      }
      this.accumulator -= FIXED_STEP;
      steps += 1;
    }
    if (!this.running) {
      this.accumulator = 0;
      this.render();
      return;
    }
    if (steps === MAX_PHYSICS_STEPS && this.accumulator >= FIXED_STEP) {
      this.accumulator %= FIXED_STEP;
    }
    this.render();
    this.frameId = requestAnimationFrame(this.onFrame);
  }

  update(deltaTime) {
    const previousBounds = this.getPlayerBounds();
    const previousBottom = previousBounds.y + previousBounds.height;
    const moveLeft = this.keys.has("arrowleft") || this.keys.has("a") ||
      this.keys.has("touch-left");
    const moveRight = this.keys.has("arrowright") || this.keys.has("d") ||
      this.keys.has("touch-right");
    const direction = Number(moveRight) - Number(moveLeft);
    const target = this.mouseTarget;
    let moveDirection = direction;
    if (moveDirection === 0 && target) {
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
        moveDirection = targetDirection;
        if (Math.abs(distanceToEdge) <= 4 && this.grounded) {
          this.jumpQueued = true;
        }

      } else {
        const distanceToTarget = target.x - (this.player.x + PLAYER_WIDTH / 2);
        moveDirection = Math.abs(distanceToTarget) > 1.5 ? Math.sign(distanceToTarget) : 0;
        if (moveDirection === 0 && target.action === "move") {
          this.mouseTarget = null;
        }
      }
    }

    const targetVelocity = moveDirection * PLAYER_SPEED;
    let horizontalAcceleration = this.grounded ? 520 : 300;
    if (moveDirection === 0) {
      horizontalAcceleration = this.grounded ? 720 : PLAYER_AIR_DRAG;
    }
    this.player.velocityX = moveTowards(
      this.player.velocityX,
      targetVelocity,
      horizontalAcceleration * deltaTime,
    );
    if (!this.grounded && this.mechanic.sway !== 0 && !this.mechanic.braced) {
      this.player.velocityX = Math.max(
        -PLAYER_MAX_HORIZONTAL_SPEED,
        Math.min(
          PLAYER_MAX_HORIZONTAL_SPEED,
          this.player.velocityX + this.mechanic.sway * PLAYER_GUST_FORCE *
            this.mechanic.windStrength * deltaTime,
        ),
      );
    }

    this.player.x += this.player.velocityX * deltaTime;
    const boundedX = Math.max(0, Math.min(WORLD_WIDTH - PLAYER_WIDTH, this.player.x));
    if (boundedX !== this.player.x) {
      this.player.x = boundedX;
      if ((boundedX === 0 && this.player.velocityX < 0) ||
        (boundedX === WORLD_WIDTH - PLAYER_WIDTH && this.player.velocityX > 0)) {
        this.player.velocityX = 0;
      }
    }

    if (this.jumpQueued) {
      if (this.grounded) {
        this.player.velocityY = -102;
        this.grounded = false;
        if (this.mechanic.sway !== 0 && !this.mechanic.braced) {
          this.hint = "The gust can push you sideways in midair. Brace with B or steer against it.";
        }
      }
      this.jumpQueued = false;
    }

    this.player.velocityY += 230 * deltaTime;
    this.player.y += this.player.velocityY * deltaTime;
    this.grounded = false;

    if (this.player.velocityY >= 0) {
      const currentBounds = this.getPlayerBounds();
      const currentBottom = currentBounds.y + currentBounds.height;
      const verticalTravel = currentBottom - previousBottom;
      for (const platform of PLATFORMS) {
        if (previousBottom > platform.y || currentBottom < platform.y || verticalTravel <= 0) {
          continue;
        }

        const crossingFraction = (platform.y - previousBottom) / verticalTravel;
        const playerXAtLanding = previousBounds.x +
          (currentBounds.x - previousBounds.x) * crossingFraction;
        if (
          playerXAtLanding < platform.x + platform.width &&
          playerXAtLanding + PLAYER_WIDTH > platform.x
        ) {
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
      this.player.velocityX = 0;
      this.player.velocityY = 0;
      this.mouseTarget = null;
      this.hint = "The valley caught you. Try that jump again!";
    }

    if (this.mouseTarget && this.mouseTarget.action === "wind" &&
      this.isNearSheave(this.mouseTarget.sheaveIndex)) {
      const sheaveIndex = this.mouseTarget.sheaveIndex;
      this.mouseTarget = null;
      this.windSheave(sheaveIndex, "player");
    } else if (this.mouseTarget && this.mouseTarget.action === "interact" &&
      this.isNearGondola()) {
      this.mouseTarget = null;
      this.interact();
    }
  }

  updateGuideUI(state) {
    const panel = document.getElementById("guide-panel");
    panel.hidden = !state.active || !this.settings.showGuides;
    if (!state.active) {
      return;
    }

    document.getElementById("guide-step").textContent =
      state.complete ? "Lesson complete" : `Guided step ${state.stepNumber} / ${state.stepCount}`;
    document.getElementById("guide-text").textContent = state.text;
    for (let index = 0; index < BOBBINS.length; index += 1) {
      const sheaveButton = document.getElementById(`sheave-${index}`);
      if (state.sheave === index) {
        sheaveButton.dataset.guide = "active";
      } else {
        delete sheaveButton.dataset.guide;
      }
    }
    const gearToggle = document.getElementById("gear-toggle");
    if (state.coupling !== null) {
      gearToggle.dataset.guide = "active";
    } else {
      delete gearToggle.dataset.guide;
    }
    const braceToggle = document.getElementById("brace-toggle");
    if (state.bracing) {
      braceToggle.dataset.guide = "active";
    } else {
      delete braceToggle.dataset.guide;
    }
    const gondolaState = document.getElementById("gondola-state");
    if (state.boarding) {
      gondolaState.dataset.guide = "active";
    } else {
      delete gondolaState.dataset.guide;
    }
  }

  updateObjectiveUI(state) {
    document.getElementById("score").textContent = String(state.score);
    if (state.score > this.bestScore) {
      this.bestScore = state.score;
      this.saveProgress();
      this.updateMenuUI();
    }
    document.getElementById("mistakes").textContent =
      `${state.mistakes} / ${state.maxMistakes}`;
    document.getElementById("objective-panel").hidden = !state.active;
    const objectiveHud = document.getElementById("objective-hud");
    objectiveHud.hidden = !state.active;
    document.getElementById("objective-progress").textContent =
      `${state.step} / ${state.stepCount}`;
    objectiveHud.setAttribute("aria-valuemax", String(Math.max(state.stepCount, 1)));
    objectiveHud.setAttribute("aria-valuenow", String(state.step));
    objectiveHud.setAttribute(
      "aria-valuetext",
      `${state.step} of ${state.stepCount} objectives complete`,
    );
    document.getElementById("objective-progress-fill").style.width =
      `${state.stepCount === 0 ? 0 : (state.step / state.stepCount) * 100}%`;
    const failureDetails = state.failureReason || `${state.mistakes} mistakes used.`;
    document.getElementById("objective-text").textContent = state.status === "active"
      ? `Objective ${state.step + 1} / ${state.stepCount}: ${state.objective}`
      : state.status === "lost"
        ? `${this.levels[this.currentLevel].name} failed. ${failureDetails} Retry this level to try again.`
        : state.status === "won"
          ? `All ${this.levels[this.currentLevel].name} objectives complete.`
          : "";

    const resultPanel = document.getElementById("result-panel");
    const resultVisible = state.status === "won" || state.status === "lost";
    resultPanel.hidden = !resultVisible;
    if (!resultVisible) {
      resultPanel.dataset.outcome = "active";
    }
    const finalVictory = state.status === "won" &&
      this.currentLevel === this.levels.length - 1;
    const outcome = finalVictory ? "complete" : state.status;
    resultPanel.dataset.outcome = outcome;
    const bonusSummary = state.bonusAwards
      .map((award) => `${award.label} +${award.points}`)
      .join(", ");
    document.getElementById("result-title").textContent =
      finalVictory
        ? "All five routes cleared!"
        : state.status === "won"
          ? `${this.levels[this.currentLevel].name} complete!`
          : "Route failed";
    document.getElementById("result-text").textContent = state.status === "won"
      ? finalVictory
        ? `Campaign complete: ${this.completedLevels} of ${this.levels.length} stations cleared. Final score ${state.score}; best score ${this.bestScore}.${bonusSummary ? ` Bonuses: ${bonusSummary}.` : ""}`
        : `${this.levels[this.currentLevel].name} cleared. Campaign progress saved: ${this.completedLevels} of ${this.levels.length} stations. Score ${state.score}.${bonusSummary ? ` Bonuses: ${bonusSummary}.` : ""}`
      : `${failureDetails} Your score was ${state.score}. Retry to start fresh.`;
    const retryButton = document.getElementById("retry-level");
    retryButton.hidden = !resultVisible;
    retryButton.textContent =
      `${state.status === "won" ? "Replay" : "Retry"} Level ${this.currentLevel + 1}`;
    const continueButton = document.getElementById("continue-level");
    const nextLevel = this.currentLevel + 1;
    const canContinue = state.status === "won" &&
      nextLevel < this.levels.length &&
      nextLevel < this.unlockedLevels;
    continueButton.hidden = !canContinue;
    if (canContinue) {
      continueButton.textContent = `Next: ${this.levels[nextLevel].name}`;
    }
    document.getElementById("result-home").hidden = !resultVisible;
    if (resultVisible) {
      this.stop();
    }
    this.updateUnlockUI();
    if (resultVisible) {
      const focusTarget = state.status === "lost"
        ? retryButton
        : canContinue
          ? continueButton
          : retryButton;
      focusTarget.focus();
    }
  }

  updateUnlockUI() {
    const unlockStatus = document.getElementById("unlock-status");
    const unlocked = this.unlockedLevels >= 2;
    const finalVictory = this.currentLevel === this.levels.length - 1 &&
      this.objectives.status === "won";
    unlockStatus.textContent = finalVictory
      ? "All routes cleared"
      : unlocked
        ? `Level ${this.unlockedLevels} unlocked`
        : "Level 2 locked";
    unlockStatus.dataset.unlocked = String(unlocked || finalVictory);
  }

  onRetryLevel() {
    if (!this.objectives.active ||
      (this.objectives.status !== "lost" && this.objectives.status !== "won")) {
      return;
    }
    this.setLevel(this.currentLevel, true);
    this.showScreen("game-screen");
  }

  onContinueLevel() {
    const nextLevel = this.currentLevel + 1;
    if (this.objectives.status !== "won" ||
      nextLevel >= this.levels.length ||
      nextLevel >= this.unlockedLevels) {
      return;
    }
    this.setLevel(nextLevel);
    this.hint = `Welcome to ${this.levels[nextLevel].name}.`;
    this.showScreen("game-screen");
    this.updateMenuUI();
    this.render();
  }

  getPlayerBounds() {
    return {
      x: this.player.x,
      y: this.player.y,
      width: PLAYER_WIDTH,
      height: PLAYER_HEIGHT,
    };
  }

  getSheaveBounds(index) {
    return {
      x: BOBBINS[index].x - 4,
      y: BOBBINS[index].y - 4,
      width: 9,
      height: 10,
    };
  }

  getGondolaBounds() {
    return { x: 166, y: 71, width: 21, height: 12 };
  }

  isNearSheave(index) {
    if (!Number.isInteger(index) || index < 0 || index >= BOBBINS.length || !this.grounded) {
      return false;
    }

    const platform = PLATFORMS.find(
      (item) => BOBBINS[index].x >= item.x && BOBBINS[index].x <= item.x + item.width,
    );
    if (!platform || Math.abs(this.player.y + PLAYER_HEIGHT - platform.y) > 1) {
      return false;
    }

    return rectanglesOverlap(
      this.getPlayerBounds(),
      inflateRectangle(this.getSheaveBounds(index), 7, 7),
    );
  }

  isNearGondola() {
    if (!this.grounded || Math.abs(this.player.y + PLAYER_HEIGHT - 83) > 1) {
      return false;
    }
    return rectanglesOverlap(
      this.getPlayerBounds(),
      inflateRectangle(this.getGondolaBounds(), 7, 4),
    );
  }

  windSheave(index, source = "remote") {
    if (!Number.isInteger(index) || index < 0 || index >= BOBBINS.length) {
      throw new RangeError("Sheave index is outside the configured sheaves.");
    }
    if (source !== "player" && source !== "remote") {
      throw new TypeError("Sheave winding source must be player or remote.");
    }

    if (source === "player" && !this.isNearSheave(index)) {
      this.hint = `Move beside sheave ${String.fromCharCode(65 + index)} to wind it.`;
      this.render();
      return false;
    }
    if (this.objectives.active && this.objectives.status !== "active") {
      this.hint = this.objectives.status === "lost"
        ? "Route failed. Use Retry to try again."
        : "Lesson complete. Continue to Level 2.";
      this.render();
      return false;
    }
    if (this.objectives.active) {
      const currentWraps = [...this.mechanic.wraps];
      const nextWraps = this.mechanic.previewWind(index);
      const objective = this.objectives.objectives[this.objectives.stepIndex];
      const mistimedAttempt = objective && objective.action === "wind" &&
        objective.sheave === index &&
        ((objective.windPhase !== undefined &&
          objective.windPhase !== this.mechanic.windPhase) ||
          (objective.windDirection !== undefined &&
            objective.windDirection !== this.mechanic.windDirection) ||
          (objective.safeWind === true && !this.mechanic.braced &&
            this.mechanic.windPhase !== "calm"));
      if (!this.objectives.tryWind(
        index,
        currentWraps,
        nextWraps,
        this.mechanic.coupled,
        this.mechanic.braced,
        this.mechanic.windPhase,
        this.mechanic.windDirection,
      )) {
        this.audio.playEffect("error");
        let spoolLost = false;
        if (mistimedAttempt && this.levels[this.currentLevel].chargeMistimedSpool) {
          spoolLost = this.mechanic.consumeSpool();
          if (spoolLost && this.mechanic.spoolsRemaining === 0) {
            this.objectives.fail("The last spool was lost on a mistimed turn.");
          }
        }

        if (this.objectives.status === "lost" &&
          this.objectives.failureReason !== "The last spool was lost on a mistimed turn.") {
          this.hint = "Too many incorrect winding actions. Retry this level to try again.";
        } else if (this.objectives.failureReason === "The last spool was lost on a mistimed turn.") {
          this.hint = "The last spool was lost on a mistimed turn. Retry this level.";
        } else if (spoolLost) {
          if (objective.windPhase === "gust") {
            const expectedDirection = objective.windDirection > 0 ? "right" : "left";
            if (this.mechanic.windPhase !== "gust") {
              this.hint = `Wait for the strong gust from the ${expectedDirection}. One spool spent; wraps stayed unchanged. ${this.mechanic.spoolsRemaining} / ${this.mechanic.spoolBudget} remain.`;
            } else {
              const actualDirection = this.mechanic.windDirection > 0 ? "right" : "left";
              this.hint = `The strong gust is from the ${actualDirection}; this route needs the ${expectedDirection}. One spool spent; wraps stayed unchanged. ${this.mechanic.spoolsRemaining} / ${this.mechanic.spoolBudget} remain.`;
            }
          } else if (objective.windPhase === "calm" && this.mechanic.sway !== 0) {
            const neighbor = (index + (this.mechanic.sway > 0 ? 1 : 2)) % this.mechanic.wraps.length;
            this.hint = `The gust would divert thread to Sheave ${String.fromCharCode(65 + neighbor)}. One spool spent; wraps stayed unchanged. Wait for calm. ${this.mechanic.spoolsRemaining} / ${this.mechanic.spoolBudget} remain.`;
          } else if (objective.windPhase === "calm") {
            const direction = this.mechanic.windDirection > 0 ? "right" : "left";
            this.hint = `Gust warning from the ${direction}; the final turn needs calm. One spool spent; wraps stayed unchanged. ${this.mechanic.spoolsRemaining} / ${this.mechanic.spoolBudget} remain.`;
          } else {
            this.hint = `Mistimed turn: one spool spent. ${this.mechanic.spoolsRemaining} / ${this.mechanic.spoolBudget} remain; wraps stayed unchanged.`;
          }
        } else if (objective && objective.action === "wind" &&
          objective.sheave === index && !this.mechanic.braced && this.mechanic.sway !== 0) {
          const neighbor = (index + (this.mechanic.sway > 0 ? 1 : 2)) % this.mechanic.wraps.length;
          const response = objective.braced
            ? "Brace with B before winding"
            : "Brace with B or wait for calm";
          this.hint = `The gust would divert thread to Sheave ${String.fromCharCode(65 + neighbor)}. ${response}; wraps stayed unchanged.`;
        } else if (objective && objective.action === "wind" &&
          objective.sheave === index && objective.windPhase === "calm" &&
          this.mechanic.windPhase !== "calm") {
          this.hint = `The final turn needs a calm window. The mistimed attempt spent a spool; wait for calm.`;
        } else if (objective && objective.action === "wind" &&
          objective.sheave === index && objective.braced && !this.mechanic.braced) {
          this.hint = "Brace the thread before this winding step. No wraps changed.";
        } else if (objective && objective.action === "wind" &&
          objective.sheave === index && objective.braced === false && this.mechanic.braced) {
          this.hint = objective.windPhase === "gust"
            ? "Release the brace so the strong gust can route two wraps to its neighbor. No wraps changed."
            : "Release the brace before the calm-window turn. No wraps changed.";
        } else if (objective && objective.action === "wind" &&
          objective.sheave === index && objective.safeWind &&
          this.mechanic.windPhase === "warning" && !this.mechanic.braced) {
          const direction = this.mechanic.windDirection > 0 ? "right" : "left";
          this.hint = `Gust warning from the ${direction}. Brace with B or wait for calm; wraps stayed unchanged.`;
        } else if (objective && objective.action === "brace" &&
          !this.mechanic.braced && this.mechanic.sway !== 0) {
          const neighbor = (index + (this.mechanic.sway > 0 ? 1 : 2)) % this.mechanic.wraps.length;
          this.hint = `The gust would divert thread to Sheave ${String.fromCharCode(65 + neighbor)}. Brace before winding; wraps stayed unchanged.`;
        } else if (objective && objective.action === "brace") {
          this.hint = "Brace against the crosswind before winding. No wraps changed.";
        } else if (objective && objective.action === "couple") {
          this.hint = "Set the gear train before winding. No wraps changed.";
        } else {
          this.hint = `Not the guided winding. ${this.objectives.mistakes} / ${this.objectives.maxMistakes} mistakes.`;
        }
        this.render();
        return false;
      }
    }

    if (!this.mechanic.wind(index)) {
      this.audio.playEffect("error");
      if (this.mechanic.spoolsRemaining === 0 && !this.mechanic.complete) {
        this.objectives.fail("No spools remain and the seam is incomplete.");
        this.hint = "No spools remain. Retry this level to route the thread again.";
      } else {
        this.hint = "That seam is already complete. Head to the gondola.";
      }
      this.render();
      return false;
    }

    this.audio.playEffect("wind");
    this.particles.burst(
      BOBBINS[index].x,
      BOBBINS[index].y,
      this.levels[this.currentLevel].spool,
      8,
    );
    if (this.mechanic.spoolsRemaining === 0 && !this.mechanic.complete) {
      this.objectives.fail("All spools were used before the seam matched.");
      this.hint = "All spools are used, but the seam is still mismatched. Retry this level.";
      this.render();
      return false;
    }

    if (!this.mechanic.complete) {
      const wrapSuffix = this.mechanic.windStrength === 1 ? "" : "s";
      const gustText = this.mechanic.sway !== 0 && !this.mechanic.braced
        ? ` The crosswind routed ${this.mechanic.windStrength} extra wrap${wrapSuffix} to its neighbor.`
        : "";
      this.hint = `Wound sheave ${String.fromCharCode(65 + index)}.${gustText}`;
      this.render();
    }
  }

  onSeamComplete() {
    this.audio.playEffect("seam");
    BOBBINS.forEach((bobbin) => {
      this.particles.burst(bobbin.x, bobbin.y, "#f1c97e", 12);
    });
    this.hint = "Seam matched! Head to the gondola and press E to ride on.";
    this.render();
  }

  updateMechanicUI(state) {
    this.guide.observe(state);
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
      this.updateSheaveState(index, state);
    });
    document.getElementById("thread-progress").textContent = `${state.matchedCount} / 3`;
    document.getElementById("matched-progress").textContent = `${state.matchedCount} / 3`;
    const spoolResource = document.getElementById("spool-resource");
    const hasSpoolLimit = state.spoolsRemaining !== null;
    spoolResource.hidden = !hasSpoolLimit;
    spoolResource.dataset.empty = String(hasSpoolLimit && state.spoolsRemaining === 0);
    if (hasSpoolLimit) {
      document.getElementById("spools-remaining").textContent =
        `${state.spoolsRemaining} / ${state.spoolBudget}`;
    }
    const warning = document.getElementById("hud-warning");
    warning.hidden = !this.settings.showHudWarnings;
    const windDirection = state.windDirection > 0 ? "right" : "left";
    const windStrength = state.windStrength > 1 ? "Strong " : "";
    if (state.spoolsRemaining === 0 && !state.complete) {
      warning.textContent = "Critical: no spools remain.";
      warning.dataset.state = "danger";
    } else if (state.windPhase === "warning") {
      warning.textContent = `${windStrength}gust warning from the ${windDirection} · brace now`;
      warning.dataset.state = "warning";
    } else if (state.windPhase === "gust" && !state.braced) {
      warning.textContent = `${windStrength}gust active from the ${windDirection} · brace or wait`;
      warning.dataset.state = "danger";
    } else if (state.windPhase === "gust") {
      warning.textContent = `${windStrength}gust from the ${windDirection} · brace holding`;
      warning.dataset.state = "warning";
    } else if (state.spoolsRemaining === 1 && !state.complete) {
      warning.textContent = "One spool remains; protect it for the route's final turn.";
      warning.dataset.state = "warning";
    } else if (state.timeUntilGust !== null) {
      warning.textContent = `Crosswind calm · next gust from the ${windDirection} in ${state.timeUntilGust}s`;
      warning.dataset.state = "calm";
    } else {
      warning.textContent = "No active warnings";
      warning.dataset.state = "calm";
    }
    const windState = document.getElementById("wind-state");
    const strengthText = windStrength;
    if (state.windPhase === "warning") {
      windState.textContent = `${strengthText}gust warning: from ${windDirection} · brace now`;
    } else if (state.windPhase === "gust") {
      windState.textContent =
        `${strengthText}crosswind gusting ${windDirection}${state.braced ? " · brace holding" : " · brace or wait"}`;
    } else if (state.timeUntilGust !== null) {
      windState.textContent =
        `${strengthText}crosswind calm · gust from ${windDirection} in ${state.timeUntilGust}s`;
    } else {
      windState.textContent = state.sway === 0
        ? "Crosswind: calm"
        : `Crosswind: ${windDirection} · gusting`;
    }
    windState.dataset.sway = String(state.sway);
    windState.dataset.phase = state.windPhase;
    document.getElementById("gear-toggle").setAttribute("aria-pressed", String(state.coupled));
    const gearToggle = document.getElementById("gear-toggle");
    const gearLocked = Boolean(this.levels[this.currentLevel].gearLock);
    gearToggle.disabled = gearLocked;
    gearToggle.textContent = gearLocked
      ? "Gear coupling: paused for lesson"
      : `Gear coupling: ${state.coupled ? "on" : "off"} · G`;
    document.getElementById("brace-toggle").setAttribute("aria-pressed", String(state.braced));
    const braceToggle = document.getElementById("brace-toggle");
    braceToggle.disabled = Boolean(this.levels[this.currentLevel].calm);
    braceToggle.textContent = this.levels[this.currentLevel].calm
      ? "Crosswind brace: not needed"
      : `Crosswind brace: ${state.braced ? "on" : "off"} · B`;
    this.updateGondolaState(state);
  }

  getSheaveState(index, state) {
    if (state.wraps[index] === state.pattern[index]) {
      return { value: "aligned", label: "Aligned" };
    }
    if (this.isNearSheave(index)) {
      return { value: "in-range", label: "In reach" };
    }
    return { value: "ready", label: "Ready" };
  }

  updateSheaveState(index, state) {
    const wraps = state.wraps[index];
    const sheaveButton = document.getElementById(`sheave-${index}`);
    const labelElement = document.getElementById(`sheave-state-${index}`);
    const sheaveState = this.getSheaveState(index, state);
    sheaveButton.setAttribute(
      "aria-label",
      `Wind sheave ${String.fromCharCode(65 + index)}. Current wraps ${wraps}; target ${state.pattern[index]}; ${sheaveState.label}.`,
    );
    this.setObjectState(sheaveButton, labelElement, sheaveState);
  }

  setObjectState(element, labelElement, state) {
    if (element.dataset.state !== state.value) {
      element.dataset.state = state.value;
    }
    if (labelElement.textContent !== state.label) {
      labelElement.textContent = state.label;
    }
  }

  updateGondolaState(state) {
    const gondolaState = document.getElementById("gondola-state");
    const nextState = state.complete
      ? this.isNearGondola()
        ? { value: "in-range", label: "Ready · press E" }
        : { value: "unlocked", label: "Seam matched" }
      : { value: "locked", label: "Locked · match seam" };
    this.setObjectState(gondolaState, gondolaState, nextState);
  }

  updateObjectStates() {
    if (!this.mechanic) {
      return;
    }
    const state = this.mechanic.getState();
    state.wraps.forEach((_, index) => {
      this.updateSheaveState(index, state);
    });
    this.updateGondolaState(state);
  }

  interact() {
    if (
      this.currentLevel === 0 &&
      this.objectives.status === "won" &&
      this.isNearGondola()
    ) {
      this.onContinueLevel();
      return;
    }

    if (this.mechanic.complete && this.isNearGondola()) {
      this.boardGondola();
      return;
    }

    const sheaveIndex = BOBBINS.findIndex((_, index) => this.isNearSheave(index));
    if (sheaveIndex !== -1) {
      this.windSheave(sheaveIndex, "player");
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

    this.boardGondola();
  }

  boardGondola() {
    if (!this.mechanic.complete || !this.isNearGondola()) {
      this.hint = this.mechanic.complete
        ? "Move into the gondola boarding area first."
        : "Match all three seam marks before boarding the gondola.";
      this.render();
      return false;
    }

    if (this.objectives.active) {
      if (this.objectives.status === "won") {
        this.hint = this.currentLevel === this.levels.length - 1
          ? "Grand Tramway victory! All five routes are cleared."
          : "Level 2 is unlocked. Continue from the result panel.";
        this.render();
        return false;
      }
      if (!this.objectives.tryBoard(
        this.mechanic.wraps,
        this.mechanic.windPhase,
        this.mechanic.coupled,
        this.mechanic.braced,
        this.mechanic.spoolsRemaining,
      )) {
        this.audio.playEffect("error");
        const objective = this.objectives.objectives[this.objectives.stepIndex];
        this.hint = this.objectives.status === "lost"
          ? "Route failed. Use Retry to try again."
          : objective && objective.windPhase &&
            objective.windPhase !== this.mechanic.windPhase
            ? `Final boarding needs calm. Wait at the gondola, then press E when calm returns. ${this.objectives.mistakes} / ${this.objectives.maxMistakes} mistakes.`
            : "Complete the current objective before boarding.";
        this.render();
        return false;
      }

      this.guide.boarded();
      this.audio.playEffect(
        this.currentLevel === this.levels.length - 1 ? "victory" : "board",
      );
      this.particles.burst(176, 76, "#f1c97e", 18);
      const previousUnlockedLevels = this.unlockedLevels;
      const previousCompletedLevels = this.completedLevels;
      this.completedLevels = Math.max(this.completedLevels, this.currentLevel + 1);
      this.unlockedLevels = Math.min(
        this.levels.length,
        Math.max(this.unlockedLevels, this.currentLevel + 2),
      );
      if (this.unlockedLevels !== previousUnlockedLevels ||
        this.completedLevels !== previousCompletedLevels) {
        this.saveProgress();
      }
      this.updateMenuUI();
      this.updateObjectiveUI(this.objectives.getState());
      if (this.currentLevel === 0) {
        this.hint = "Level 1 cleared! Use Next to continue to Level 2.";
      } else if (this.currentLevel === this.levels.length - 1) {
        this.hint = "Grand Tramway victory! All five routes cleared.";
      } else {
        this.hint =
          `${this.levels[this.currentLevel].name} cleared! Your campaign progress is saved.`;
      }
      this.render();
      return true;
    }

    if (this.currentLevel === this.levels.length - 1) {
      this.audio.playEffect("victory");
      this.particles.burst(176, 76, "#f1c97e", 18);
      this.hint = "All five routes cleared! What a lovely ride.";
      this.render();
      return true;
    }

    const nextLevel = this.currentLevel + 1;
    this.audio.playEffect("board");
    this.particles.burst(176, 76, "#f1c97e", 12);
    const previousUnlockedLevels = this.unlockedLevels;
    this.unlockedLevels = Math.min(
      this.levels.length,
      Math.max(this.unlockedLevels, nextLevel + 1),
    );
    if (this.unlockedLevels !== previousUnlockedLevels) {
      this.saveProgress();
    }
    this.updateMenuUI();
    this.updateUnlockUI();
    this.setLevel(nextLevel);
    this.hint = "New seam pattern. Wind the three sheaves.";
    return true;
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
    const aligned = wraps === this.mechanic.pattern[index];
    context.fillStyle = aligned ? "#b7d893" : this.isNearSheave(index) ? "#f4d28a" : "#283d49";
    context.fillRect(x - 5, y - 5, 11, 12);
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

  drawGear(context, x, y, coupled) {
    context.fillStyle = "#283d49";
    context.fillRect(x - 4, y - 2, 9, 5);
    context.fillRect(x - 2, y - 4, 5, 9);
    context.fillStyle = coupled ? "#f1c97e" : "#718889";
    context.fillRect(x - 2, y - 3, 5, 7);
    context.fillRect(x - 3, y - 1, 7, 3);
    context.fillStyle = "#283d49";
    context.fillRect(x - 1, y, 3, 1);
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

  drawWindHazard(context) {
    if (this.mechanic.windPhase === "calm") {
      return;
    }

    const direction = this.mechanic.windDirection;
    const color = this.mechanic.windPhase === "warning" ? "#f1c97e" : "#f0a47b";
    context.fillStyle = color;
    const laneCount = 3 + (this.mechanic.windStrength - 1) * 2;
    for (let lane = 0; lane < laneCount; lane += 1) {
      const y = 39 + lane * 5;
      const x = direction > 0 ? 53 + lane * 9 : 147 - lane * 9;
      const lineX = direction > 0 ? x : x - 12;
      context.fillRect(lineX, y, 12, 1);
      if (direction > 0) {
        context.fillRect(x + 9, y - 2, 2, 2);
        context.fillRect(x + 11, y - 1, 2, 2);
        context.fillRect(x + 9, y + 1, 2, 2);
      } else {
        context.fillRect(x + 1, y - 2, 2, 2);
        context.fillRect(x - 1, y - 1, 2, 2);
        context.fillRect(x + 1, y + 1, 2, 2);
      }
    }
  }

  drawBackground(context, level) {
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
  }

  drawScene(context, level) {
    let background = this.backgrounds[this.currentLevel];
    if (!background) {
      background = document.createElement("canvas");
      background.width = WORLD_WIDTH;
      background.height = WORLD_HEIGHT;
      const backgroundContext = background.getContext("2d");
      if (!backgroundContext) {
        throw new Error("A background canvas context could not be created.");
      }
      this.drawBackground(backgroundContext, level);
      this.backgrounds[this.currentLevel] = background;
    }
    context.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    context.drawImage(background, 0, 0);
    this.drawWindHazard(context);
    const windSway = this.mechanic.sway * this.mechanic.windStrength;
    const hangingY = 27 + Math.round(Math.sin(this.elapsed * 1.5) * 2) + windSway;
    this.drawGondola(context, 111, hangingY);
    const threadSway = this.mechanic.braced ? 0 : windSway;
    context.strokeStyle = this.mechanic.coupled ? "#f1c97e" : "#ead6a4";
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
      if (this.currentLevel > 0) {
        this.drawGear(context, bobbin.x, bobbin.y + 11, this.mechanic.coupled);
      }
    });
    this.particles.draw(context);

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
    this.context.drawImage(this.scene, 0, 0, this.canvas.width, this.canvas.height);

    document.getElementById("level-name").textContent = level.name;
    document.getElementById("level-count").textContent =
      `${this.currentLevel + 1} / ${this.levels.length}`;
    const elapsedSeconds = Math.floor(this.levelElapsed);
    if (elapsedSeconds !== this.lastHudSecond) {
      const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
      const seconds = String(elapsedSeconds % 60).padStart(2, "0");
      const timer = document.getElementById("level-timer");
      timer.textContent = `${minutes}:${seconds}`;
      timer.setAttribute("datetime", `PT${elapsedSeconds}S`);
      this.lastHudSecond = elapsedSeconds;
    }
    document.getElementById("game-hint").textContent = this.hint;
    this.updateObjectStates();
  }
}

const canvas = document.getElementById("game-canvas");
if (!(canvas instanceof HTMLCanvasElement)) {
  throw new Error("The game canvas element was not found.");
}

const game = new Game(canvas, LEVELS);
