import {
  FENCE_HEIGHT_OPTIONS,
  FENCE_WIDTH_OPTIONS,
  INITIAL_SPAWN_DISTANCE
} from './constants';
import { createObstacle } from './entities/obstacle';
import type { Obstacle } from './types';

function sampleFrom<T>(values: readonly T[], random: () => number): T {
  const index = Math.floor(random() * values.length);
  return values[index] ?? values[values.length - 1];
}

export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  if (state === 0) {
    state = 1;
  }

  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x1_0000_0000;
  };
}

export function getGapRange(speed: number): { min: number; max: number } {
  const min = 220 + speed * 0.45;
  return {
    min,
    max: min * 1.75
  };
}

export class SpawnController {
  private random: () => number;
  private distanceUntilNext = INITIAL_SPAWN_DISTANCE;
  private nextObstacleId = 1;

  constructor(random: () => number = Math.random) {
    this.random = random;
  }

  reset(seed?: number): void {
    if (typeof seed === 'number') {
      this.random = createSeededRng(seed);
    }

    this.distanceUntilNext = INITIAL_SPAWN_DISTANCE;
    this.nextObstacleId = 1;
  }

  sampleGap(speed: number): number {
    const { min, max } = getGapRange(speed);
    return min + (max - min) * this.random();
  }

  update(speed: number, dt: number): Obstacle[] {
    this.distanceUntilNext -= speed * dt;

    const spawned: Obstacle[] = [];
    while (this.distanceUntilNext <= 0) {
      const width = sampleFrom(FENCE_WIDTH_OPTIONS, this.random);
      const height = sampleFrom(FENCE_HEIGHT_OPTIONS, this.random);

      spawned.push(createObstacle(this.nextObstacleId, width, height, Math.max(0, this.distanceUntilNext)));
      this.nextObstacleId += 1;
      this.distanceUntilNext += this.sampleGap(speed);
    }

    return spawned;
  }
}
