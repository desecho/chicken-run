import { MAX_SPEED, SCORE_RATE, SPEED_ACCEL } from './constants';
import type { GameState } from './types';

export function nextSpeed(currentSpeed: number, dt: number): number {
  return Math.min(MAX_SPEED, currentSpeed + SPEED_ACCEL * dt);
}

export function nextScore(currentScore: number, dt: number, state: GameState): number {
  if (state !== 'running') {
    return currentScore;
  }

  return currentScore + SCORE_RATE * dt;
}
