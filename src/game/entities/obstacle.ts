import {
  FENCE_HITBOX_INSET_X,
  FENCE_HITBOX_INSET_Y,
  GAME_WIDTH,
  GROUND_Y
} from '../constants';
import type { Obstacle, Rect } from '../types';

export function createObstacle(id: number, width: number, height: number, offsetX = 0): Obstacle {
  return {
    id,
    x: GAME_WIDTH + offsetX,
    y: GROUND_Y - height,
    w: width,
    h: height,
    passed: false
  };
}

export function getObstacleHitbox(obstacle: Obstacle): Rect {
  const insetX = obstacle.w * FENCE_HITBOX_INSET_X;
  const insetY = obstacle.h * FENCE_HITBOX_INSET_Y;

  return {
    x: obstacle.x + insetX,
    y: obstacle.y + insetY,
    w: obstacle.w - insetX * 2,
    h: obstacle.h - insetY * 2
  };
}

export function renderObstacle(ctx: CanvasRenderingContext2D, obstacle: Obstacle): void {
  ctx.save();
  ctx.translate(obstacle.x, obstacle.y);

  ctx.fillStyle = '#6f4e37';
  ctx.fillRect(0, 0, obstacle.w, obstacle.h);

  ctx.fillStyle = '#8a6241';
  const slatHeight = 6;
  for (let y = 5; y < obstacle.h; y += 12) {
    ctx.fillRect(1, y, obstacle.w - 2, slatHeight);
  }

  ctx.fillStyle = '#5e3f29';
  ctx.fillRect(3, 0, 5, obstacle.h);
  ctx.fillRect(obstacle.w - 8, 0, 5, obstacle.h);

  ctx.restore();
}
