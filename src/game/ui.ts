import { GAME_HEIGHT, GAME_WIDTH } from './constants';
import type { GameState } from './types';

export function renderHud(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  score: number,
  bestScore: number
): void {
  ctx.save();
  ctx.fillStyle = '#11384d';
  ctx.font = '700 28px Trebuchet MS';
  ctx.textAlign = 'left';
  ctx.fillText(`Score: ${Math.floor(score)}`, 22, 36);
  ctx.fillText(`Best: ${Math.floor(bestScore)}`, 22, 70);

  if (state === 'paused') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.84)';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    ctx.fillStyle = '#0f3448';
    ctx.textAlign = 'center';
    ctx.font = '700 56px Trebuchet MS';
    ctx.fillText('Paused', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 16);
    ctx.font = '600 24px Trebuchet MS';
    ctx.fillText('Press P or tap to continue', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 28);
  }

  ctx.restore();
}

export function renderMenuOverlay(ctx: CanvasRenderingContext2D): void {
  ctx.save();
  ctx.fillStyle = 'rgba(12, 28, 42, 0.38)';
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  ctx.fillStyle = '#fffdf6';
  ctx.textAlign = 'center';
  ctx.font = '700 70px Trebuchet MS';
  ctx.fillText('Chicken Run', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 48);

  ctx.font = '600 26px Trebuchet MS';
  ctx.fillText('Space / ArrowUp / Tap to jump and start', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 6);

  ctx.font = '600 21px Trebuchet MS';
  ctx.fillText('Press P to pause while running', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 48);
  ctx.restore();
}

export function renderGameOverOverlay(
  ctx: CanvasRenderingContext2D,
  score: number,
  bestScore: number
): void {
  ctx.save();
  ctx.fillStyle = 'rgba(22, 16, 17, 0.58)';
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  ctx.fillStyle = '#fff8e7';
  ctx.textAlign = 'center';
  ctx.font = '700 62px Trebuchet MS';
  ctx.fillText('Game Over', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 40);

  ctx.font = '600 30px Trebuchet MS';
  ctx.fillText(`Score: ${Math.floor(score)}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 8);
  ctx.fillText(`Best: ${Math.floor(bestScore)}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 48);

  ctx.font = '600 22px Trebuchet MS';
  ctx.fillText('Space or tap to restart', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 92);
  ctx.restore();
}
