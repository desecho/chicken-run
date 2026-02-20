import { HIGH_SCORE_KEY } from './constants';

let memoryBestScore = 0;

function canUseLocalStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function getBestScore(): number {
  if (!canUseLocalStorage()) {
    return memoryBestScore;
  }

  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_KEY);
    const parsed = raw === null ? 0 : Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return memoryBestScore;
  }
}

export function setBestScore(score: number): void {
  const safeScore = Math.max(0, Math.floor(score));
  memoryBestScore = Math.max(memoryBestScore, safeScore);

  if (!canUseLocalStorage()) {
    return;
  }

  try {
    window.localStorage.setItem(HIGH_SCORE_KEY, String(safeScore));
  } catch {
    // Intentionally no-op for restricted storage modes.
  }
}
