import {
  CHICKEN_HEIGHT,
  CHICKEN_HITBOX_INSET_X,
  CHICKEN_HITBOX_INSET_Y,
  CHICKEN_WIDTH,
  CHICKEN_X,
  GRAVITY,
  GROUND_Y,
  JUMP_VELOCITY
} from '../constants';
import type { Rect } from '../types';

export class Chicken {
  x = CHICKEN_X;
  y = GROUND_Y - CHICKEN_HEIGHT;
  readonly w = CHICKEN_WIDTH;
  readonly h = CHICKEN_HEIGHT;
  vy = 0;
  grounded = true;

  reset(): void {
    this.x = CHICKEN_X;
    this.y = GROUND_Y - this.h;
    this.vy = 0;
    this.grounded = true;
  }

  update(dt: number, jumpRequested: boolean): void {
    if (jumpRequested && this.grounded) {
      this.vy = JUMP_VELOCITY;
      this.grounded = false;
    }

    this.vy += GRAVITY * dt;
    this.y += this.vy * dt;

    const floorY = GROUND_Y - this.h;
    if (this.y >= floorY) {
      this.y = floorY;
      this.vy = 0;
      this.grounded = true;
    }
  }

  getHitbox(): Rect {
    const insetX = this.w * CHICKEN_HITBOX_INSET_X;
    const insetY = this.h * CHICKEN_HITBOX_INSET_Y;

    return {
      x: this.x + insetX,
      y: this.y + insetY,
      w: this.w - insetX * 2,
      h: this.h - insetY * 2
    };
  }

  render(ctx: CanvasRenderingContext2D): void {
    const legLength = 13;

    ctx.save();
    ctx.translate(this.x, this.y);

    ctx.fillStyle = '#f9dc5c';
    ctx.beginPath();
    ctx.roundRect(0, 6, this.w, this.h - 6, 13);
    ctx.fill();

    ctx.fillStyle = '#f4c542';
    ctx.beginPath();
    ctx.ellipse(this.w * 0.62, this.h * 0.34, 12, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff8f3f';
    ctx.beginPath();
    ctx.moveTo(this.w - 2, this.h * 0.36);
    ctx.lineTo(this.w + 12, this.h * 0.42);
    ctx.lineTo(this.w - 2, this.h * 0.48);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(this.w * 0.7, this.h * 0.28, 2.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#b86f2e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(this.w * 0.3, this.h);
    ctx.lineTo(this.w * 0.3, this.h + legLength);
    ctx.moveTo(this.w * 0.65, this.h);
    ctx.lineTo(this.w * 0.65, this.h + legLength);
    ctx.stroke();

    ctx.restore();
  }
}
