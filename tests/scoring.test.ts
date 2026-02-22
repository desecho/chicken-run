import { describe, expect, test } from 'vitest';

import { SCORE_RATE, START_SPEED } from '../src/game/constants';
import { nextScore, nextSpeed } from '../src/game/mechanics';

describe('mechanics', () => {
  test('score advances only while running', () => {
    const dt = 0.5;

    expect(nextScore(10, dt, 'menu')).toBe(10);
    expect(nextScore(10, dt, 'paused')).toBe(10);
    expect(nextScore(10, dt, 'gameover')).toBe(10);
    expect(nextScore(10, dt, 'running')).toBeCloseTo(10 + SCORE_RATE * dt);
  });

  test('speed ramps up without a cap', () => {
    const accelerated = nextSpeed(START_SPEED, 2);
    expect(accelerated).toBeGreaterThan(START_SPEED);

    const stillIncreasing = nextSpeed(accelerated, 10);
    expect(stillIncreasing).toBeGreaterThan(accelerated);
  });
});
