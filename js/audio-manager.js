"use strict";

class GameAudioManager {
  constructor(onError) {
    this.onError = onError;
    this.context = null;
    this.musicGain = null;
    this.effectsGain = null;
    this.musicTimer = null;
    this.musicTheme = null;
    this.musicStep = 0;
    this.musicVolume = 0.55;
    this.effectsVolume = 0.75;
    this.unavailable = false;
  }

  unlock() {
    if (this.unavailable) {
      return false;
    }

    if (!this.context) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        this.reportError("This browser does not support game audio.", new Error("Web Audio is unavailable."));
        return false;
      }

      try {
        this.context = new AudioContextClass();
        this.musicGain = this.context.createGain();
        this.effectsGain = this.context.createGain();
        this.musicGain.connect(this.context.destination);
        this.effectsGain.connect(this.context.destination);
        this.musicGain.gain.value = this.musicVolume;
        this.effectsGain.gain.value = this.effectsVolume;
      } catch (error) {
        this.context = null;
        this.reportError("Game audio could not be initialized.", error);
        return false;
      }
    }

    if (this.context.state === "suspended") {
      try {
        const resumeResult = this.context.resume();
        if (resumeResult && typeof resumeResult.catch === "function") {
          resumeResult.catch((error) => {
            this.reportError("The browser could not start game audio.", error);
          });
        }
      } catch (error) {
        this.reportError("The browser could not start game audio.", error);
      }
    }
    return true;
  }

  reportError(message, error) {
    if (this.unavailable) {
      return;
    }
    this.unavailable = true;
    this.stopMusicTimer();
    this.onError(message, error);
  }

  setMusicVolume(volume) {
    this.validateVolume(volume);
    this.musicVolume = volume;
    if (this.musicGain) {
      this.musicGain.gain.setTargetAtTime(volume, this.context.currentTime, 0.04);
    }
    if (volume === 0) {
      this.stopMusicTimer();
    } else if (this.musicTheme !== null && this.context && this.musicTimer === null) {
      this.startMusic(this.musicTheme);
    }
  }

  setEffectsVolume(volume) {
    this.validateVolume(volume);
    this.effectsVolume = volume;
    if (this.effectsGain) {
      this.effectsGain.gain.setTargetAtTime(volume, this.context.currentTime, 0.04);
    }
  }

  validateVolume(volume) {
    if (typeof volume !== "number" || !Number.isFinite(volume) || volume < 0 || volume > 1) {
      throw new RangeError("Audio volume must be between zero and one.");
    }
  }

  startMusic(theme) {
    if (this.unavailable) {
      return;
    }
    if (this.musicTheme === theme && this.musicTimer !== null) {
      return;
    }
    this.musicTheme = theme;
    if (!this.context || this.musicVolume === 0) {
      return;
    }

    this.stopMusicTimer();
    this.musicStep = 0;
    this.scheduleMusicStep();
    this.musicTimer = window.setInterval(() => this.scheduleMusicStep(), 520);
  }

  stopMusicTimer() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  scheduleMusicStep() {
    if (!this.context || this.musicVolume === 0) {
      return;
    }

    const roots = [261.63, 293.66, 329.63, 220, 196, 174.61];
    const root = roots[(this.musicTheme + 1 + roots.length) % roots.length];
    const scale = [root, root * 1.122, root * 1.26, root * 1.498, root * 1.682, root * 2];
    const motif = [0, 2, 3, 5, 3, 2, 1, 2, 0, 2, 4, 5, 3, 2, 1, 0];
    const noteIndex = motif[this.musicStep % motif.length];
    const startTime = this.context.currentTime + 0.025;
    this.playTone(scale[noteIndex], 0.44, "sine", 0.075, this.musicGain, startTime);
    if (this.musicStep % 4 === 0) {
      this.playTone(root / 2, 0.72, "triangle", 0.035, this.musicGain, startTime);
    }
    this.musicStep += 1;
  }

  playEffect(name) {
    if (this.unavailable || !this.context || this.effectsVolume === 0) {
      return;
    }

    const effects = {
      wind: { type: "sine", notes: [[659.25, 0, 0.19, 0.11], [880, 0.09, 0.22, 0.07]] },
      gear: { type: "triangle", notes: [[196, 0, 0.12, 0.12], [294, 0.07, 0.14, 0.08]] },
      brace: { type: "triangle", notes: [[220, 0, 0.13, 0.1], [329.63, 0.08, 0.16, 0.06]] },
      error: { type: "triangle", notes: [[220, 0, 0.13, 0.08], [164.81, 0.1, 0.16, 0.07]] },
      seam: { type: "sine", notes: [[523.25, 0, 0.26, 0.1], [659.25, 0.11, 0.29, 0.085], [783.99, 0.22, 0.35, 0.08]] },
      board: { type: "sine", notes: [[392, 0, 0.26, 0.09], [523.25, 0.13, 0.32, 0.085], [659.25, 0.27, 0.42, 0.08]] },
      victory: { type: "sine", notes: [[392, 0, 0.35, 0.11], [523.25, 0.12, 0.4, 0.1], [659.25, 0.24, 0.48, 0.09], [783.99, 0.36, 0.58, 0.085], [1046.5, 0.5, 0.75, 0.08]] },
    };
    const effect = effects[name];
    if (!effect) {
      throw new RangeError(`Unknown sound effect: ${name}`);
    }

    const startTime = this.context.currentTime + 0.01;
    effect.notes.forEach(([frequency, offset, duration, volume]) => {
      this.playTone(
        frequency,
        duration,
        effect.type,
        volume,
        this.effectsGain,
        startTime + offset,
      );
    });
  }

  playTone(frequency, duration, type, volume, destination, startTime) {
    const oscillator = this.context.createOscillator();
    const envelope = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startTime);
    envelope.gain.setValueAtTime(0.0001, startTime);
    envelope.gain.exponentialRampToValueAtTime(volume, startTime + 0.025);
    envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    oscillator.connect(envelope);
    envelope.connect(destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.03);
  }
}

window.GameAudioManager = GameAudioManager;
