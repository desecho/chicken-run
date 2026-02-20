import {
  FIXED_TIME_STEP,
  GAME_HEIGHT,
  GAME_WIDTH,
  GROUND_Y,
  MAX_SPEED,
  START_SPEED
} from './constants';
import { Chicken } from './entities/chicken';
import { getObstacleHitbox, renderObstacle } from './entities/obstacle';
import { InputController } from './input';
import { nextScore, nextSpeed } from './mechanics';
import { SpawnController } from './spawn';
import { getBestScore, setBestScore } from './storage';
import type { GameState, Obstacle } from './types';
import { rectsOverlap } from './types';
import { renderGameOverOverlay, renderHud, renderMenuOverlay } from './ui';

export class Game {
  private readonly ctx: CanvasRenderingContext2D;
  private readonly chicken = new Chicken();
  private readonly spawner = new SpawnController();
  private readonly input: InputController;

  private state: GameState = 'menu';
  private obstacles: Obstacle[] = [];
  private score = 0;
  private bestScore = 0;
  private speed = START_SPEED;
  private worldDistance = 0;

  private frameId = 0;
  private lastTs = 0;
  private accumulator = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Unable to initialize 2D rendering context.');
    }

    this.ctx = context;
    this.ctx.imageSmoothingEnabled = true;
    this.bestScore = getBestScore();
    this.input = new InputController(this.canvas);
    this.resetRun();
    this.state = 'menu';
  }

  start(): void {
    if (this.frameId !== 0) {
      return;
    }

    this.lastTs = performance.now();
    this.frameId = requestAnimationFrame(this.onFrame);
  }

  stop(): void {
    if (this.frameId !== 0) {
      cancelAnimationFrame(this.frameId);
      this.frameId = 0;
    }

    this.input.destroy();
  }

  private readonly onFrame = (ts: number): void => {
    const delta = Math.min((ts - this.lastTs) / 1000, 0.1);
    this.lastTs = ts;

    this.accumulator += delta;
    while (this.accumulator >= FIXED_TIME_STEP) {
      this.tick(FIXED_TIME_STEP);
      this.accumulator -= FIXED_TIME_STEP;
    }

    this.render();
    this.frameId = requestAnimationFrame(this.onFrame);
  };

  private tick(dt: number): void {
    const input = this.input.poll();

    if (this.state === 'menu') {
      if (input.jumpPressed || input.pointerPressed) {
        this.startRun();
      }
      return;
    }

    if (this.state === 'paused') {
      if (input.pausePressed || input.pointerPressed) {
        this.state = 'running';
      }
      return;
    }

    if (this.state === 'gameover') {
      if (input.jumpPressed || input.pointerPressed) {
        this.startRun();
      }
      return;
    }

    if (input.pausePressed) {
      this.state = 'paused';
      return;
    }

    this.speed = nextSpeed(this.speed, dt);
    this.speed = Math.min(this.speed, MAX_SPEED);

    this.score = nextScore(this.score, dt, this.state);
    this.worldDistance += this.speed * dt;

    this.chicken.update(dt, input.jumpPressed);

    const spawned = this.spawner.update(this.speed, dt);
    if (spawned.length > 0) {
      this.obstacles.push(...spawned);
    }

    for (const obstacle of this.obstacles) {
      obstacle.x -= this.speed * dt;
    }

    this.obstacles = this.obstacles.filter((obstacle) => obstacle.x + obstacle.w > -4);

    const chickenBox = this.chicken.getHitbox();
    for (const obstacle of this.obstacles) {
      if (rectsOverlap(chickenBox, getObstacleHitbox(obstacle))) {
        this.toGameOver();
        return;
      }
    }
  }

  private startRun(): void {
    this.resetRun();
    this.state = 'running';
  }

  private resetRun(): void {
    this.chicken.reset();
    this.obstacles = [];
    this.spawner.reset();
    this.score = 0;
    this.speed = START_SPEED;
    this.worldDistance = 0;
  }

  private toGameOver(): void {
    this.state = 'gameover';

    const runScore = Math.floor(this.score);
    if (runScore > this.bestScore) {
      this.bestScore = runScore;
      setBestScore(runScore);
    }
  }

  private render(): void {
    this.renderBackground();

    for (const obstacle of this.obstacles) {
      renderObstacle(this.ctx, obstacle);
    }

    this.chicken.render(this.ctx);
    renderHud(this.ctx, this.state, this.score, this.bestScore);

    if (this.state === 'menu') {
      renderMenuOverlay(this.ctx);
    } else if (this.state === 'gameover') {
      renderGameOverOverlay(this.ctx, this.score, this.bestScore);
    }
  }

  private renderCloud(x: number, y: number, scale: number): void {
    const puffs: Array<[number, number, number, number]> = [
      [-34, 4, 34, 19],
      [-8, -8, 31, 19],
      [22, -2, 35, 20],
      [52, 5, 25, 15]
    ];

    this.ctx.fillStyle = 'rgba(244, 252, 255, 0.82)';
    for (const [offsetX, offsetY, radiusX, radiusY] of puffs) {
      this.ctx.beginPath();
      this.ctx.ellipse(
        x + offsetX * scale,
        y + offsetY * scale,
        radiusX * scale,
        radiusY * scale,
        0,
        0,
        Math.PI * 2
      );
      this.ctx.fill();
    }

    this.ctx.fillStyle = 'rgba(218, 236, 248, 0.4)';
    this.ctx.beginPath();
    this.ctx.ellipse(x + 10 * scale, y + 10 * scale, 62 * scale, 16 * scale, 0, 0, Math.PI * 2);
    this.ctx.fill();
  }

  private renderBackground(): void {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
    gradient.addColorStop(0, '#92d6ff');
    gradient.addColorStop(1, '#e9f8ff');

    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    const cloudDrift = -(this.worldDistance * 0.04) % (GAME_WIDTH + 220);
    this.renderCloud(180 + cloudDrift, 95, 1.05);
    this.renderCloud(700 + cloudDrift, 126, 1.14);
    this.renderCloud(1040 + cloudDrift, 86, 0.88);

    const stripeOffset = -(this.worldDistance * 0.18) % 60;
    this.ctx.fillStyle = 'rgba(82, 189, 113, 0.25)';
    for (let x = stripeOffset; x < GAME_WIDTH + 60; x += 60) {
      this.ctx.fillRect(x, GROUND_Y + 22, 30, GAME_HEIGHT - GROUND_Y - 22);
    }

    this.ctx.fillStyle = '#58a95f';
    this.ctx.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);

    this.ctx.fillStyle = '#42944a';
    this.ctx.fillRect(0, GROUND_Y - 6, GAME_WIDTH, 8);
  }
}
