"use strict";

class PixelParticleSystem {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.seed = 72613;
    this.effects = [];
    this.palette = ["#f3d996", "#f4c778", "#dcecf2", "#d6eff2", "#f2e7c9"];
    this.ambient = Array.from({ length: 22 }, (_, index) => ({
      x: (index * 79 + 23) % width,
      y: (index * 47 + 13) % height,
      speedX: (this.random() - 0.5) * 4,
      speedY: 2 + this.random() * 5,
      size: this.random() > 0.78 ? 2 : 1,
      alpha: 0.18 + this.random() * 0.25,
    }));
    this.color = this.palette[0];
  }

  random() {
    this.seed = (this.seed * 16807) % 2147483647;
    return (this.seed - 1) / 2147483646;
  }

  setTheme(levelIndex) {
    this.color = this.palette[levelIndex] || this.palette[0];
  }

  update(deltaTime, windSway) {
    this.ambient.forEach((particle) => {
      particle.x += (particle.speedX + windSway * 5) * deltaTime;
      particle.y += particle.speedY * deltaTime;
      if (particle.x < -2) {
        particle.x = this.width + 1;
      } else if (particle.x > this.width + 2) {
        particle.x = -1;
      }
      if (particle.y > this.height + 2) {
        particle.y = -1;
        particle.x = this.random() * this.width;
      }
    });

    this.effects = this.effects.filter((particle) => particle.age < particle.lifetime);
    this.effects.forEach((particle) => {
      particle.age += deltaTime;
      particle.x += particle.velocityX * deltaTime;
      particle.y += particle.velocityY * deltaTime;
      particle.velocityY += 18 * deltaTime;
    });
  }

  burst(x, y, color, count) {
    for (let index = 0; index < count; index += 1) {
      const angle = this.random() * Math.PI * 2;
      const speed = 9 + this.random() * 22;
      this.effects.push({
        x,
        y,
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed - 4,
        age: 0,
        lifetime: 0.35 + this.random() * 0.4,
        size: this.random() > 0.72 ? 2 : 1,
        color,
      });
    }
  }

  draw(context) {
    this.ambient.forEach((particle) => {
      context.globalAlpha = particle.alpha;
      context.fillStyle = this.color;
      context.fillRect(Math.round(particle.x), Math.round(particle.y), particle.size, particle.size);
    });

    this.effects.forEach((particle) => {
      context.globalAlpha = Math.max(0, 1 - particle.age / particle.lifetime);
      context.fillStyle = particle.color;
      context.fillRect(Math.round(particle.x), Math.round(particle.y), particle.size, particle.size);
    });
    context.globalAlpha = 1;
  }
}

window.PixelParticleSystem = PixelParticleSystem;
