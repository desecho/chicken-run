export type GameState = 'menu' | 'running' | 'paused' | 'gameover';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Obstacle {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  passed: boolean;
}

export interface InputSnapshot {
  jumpPressed: boolean;
  pausePressed: boolean;
  pointerPressed: boolean;
}

export function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
