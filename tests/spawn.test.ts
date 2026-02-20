import { describe, expect, test } from 'vitest';

import { START_SPEED } from '../src/game/constants';
import { createSeededRng, getGapRange, SpawnController } from '../src/game/spawn';

describe('SpawnController', () => {
  test('sampled gaps remain inside configured range', () => {
    const spawnController = new SpawnController(createSeededRng(42));
    const speeds = [280, 400, 760];

    for (const speed of speeds) {
      const range = getGapRange(speed);
      for (let i = 0; i < 400; i += 1) {
        const gap = spawnController.sampleGap(speed);
        expect(gap).toBeGreaterThanOrEqual(range.min);
        expect(gap).toBeLessThanOrEqual(range.max);
      }
    }
  });

  test('gap range increases as speed increases', () => {
    const low = getGapRange(START_SPEED);
    const high = getGapRange(760);

    expect(high.min).toBeGreaterThan(low.min);
    expect(high.max).toBeGreaterThan(low.max);
  });

  test('update spawns obstacles over time', () => {
    const spawnController = new SpawnController(createSeededRng(7));
    const spawned = [];

    for (let i = 0; i < 800; i += 1) {
      spawned.push(...spawnController.update(START_SPEED, 1 / 60));
    }

    expect(spawned.length).toBeGreaterThan(0);
  });
});
