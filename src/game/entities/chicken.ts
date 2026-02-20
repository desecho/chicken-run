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
    const floorY = GROUND_Y - this.h;
    const lift = Math.max(0, floorY - this.y);
    const legSwing = this.grounded ? Math.sin(performance.now() * 0.025) * 2.6 : -2;
    const shadowScale = Math.max(0.35, 1 - lift / 120);

    ctx.save();
    ctx.translate(this.x, this.y);

    ctx.fillStyle = `rgba(37, 54, 32, ${0.22 * shadowScale})`;
    ctx.beginPath();
    ctx.ellipse(
      this.w * 0.48,
      (GROUND_Y - this.y) + 7,
      this.w * 0.43 * shadowScale,
      7 * shadowScale,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    const bodyGradient = ctx.createLinearGradient(0, 0, 0, this.h);
    bodyGradient.addColorStop(0, '#ffe98a');
    bodyGradient.addColorStop(0.55, '#f9d862');
    bodyGradient.addColorStop(1, '#efbd42');
    ctx.fillStyle = bodyGradient;
    ctx.beginPath();
    ctx.roundRect(2, 7, this.w - 4, this.h - 8, 14);
    ctx.fill();

    ctx.strokeStyle = '#d19d2b';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#d39c2f';
    ctx.beginPath();
    ctx.moveTo(3, this.h * 0.54);
    ctx.quadraticCurveTo(-8, this.h * 0.62, 4, this.h * 0.74);
    ctx.quadraticCurveTo(10, this.h * 0.67, 12, this.h * 0.56);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#d84c3f';
    ctx.beginPath();
    ctx.moveTo(this.w * 0.52, 8);
    ctx.quadraticCurveTo(this.w * 0.58, -4, this.w * 0.64, 7);
    ctx.quadraticCurveTo(this.w * 0.58, 13, this.w * 0.52, 8);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(this.w * 0.62, 8);
    ctx.quadraticCurveTo(this.w * 0.68, -4, this.w * 0.74, 7);
    ctx.quadraticCurveTo(this.w * 0.68, 13, this.w * 0.62, 8);
    ctx.fill();

    ctx.fillStyle = '#f1ba3f';
    ctx.beginPath();
    ctx.ellipse(this.w * 0.48, this.h * 0.56, 15, 11 + legSwing * 0.2, -0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#dfab35';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(this.w * 0.48, this.h * 0.56, 15, 11 + legSwing * 0.2, -0.22, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ffd86f';
    ctx.beginPath();
    ctx.ellipse(this.w * 0.43, this.h * 0.52, 6.5, 4.8, -0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff9e43';
    ctx.beginPath();
    ctx.moveTo(this.w - 4, this.h * 0.32);
    ctx.lineTo(this.w + 12, this.h * 0.39);
    ctx.lineTo(this.w - 4, this.h * 0.45);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#e07f32';
    ctx.beginPath();
    ctx.moveTo(this.w - 3, this.h * 0.42);
    ctx.lineTo(this.w + 9, this.h * 0.46);
    ctx.lineTo(this.w - 3, this.h * 0.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(this.w * 0.72, this.h * 0.27, 4.8, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1f2530';
    ctx.beginPath();
    ctx.arc(this.w * 0.73, this.h * 0.27, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(this.w * 0.745, this.h * 0.245, 0.9, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#be7326';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(this.w * 0.3, this.h - 1);
    ctx.lineTo(this.w * 0.3 + legSwing, this.h + 12);
    ctx.moveTo(this.w * 0.62, this.h - 1);
    ctx.lineTo(this.w * 0.62 - legSwing, this.h + 12);
    ctx.stroke();

    ctx.strokeStyle = '#c97e2e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(this.w * 0.3 + legSwing, this.h + 12);
    ctx.lineTo(this.w * 0.24 + legSwing, this.h + 14);
    ctx.moveTo(this.w * 0.3 + legSwing, this.h + 12);
    ctx.lineTo(this.w * 0.34 + legSwing, this.h + 14);
    ctx.moveTo(this.w * 0.62 - legSwing, this.h + 12);
    ctx.lineTo(this.w * 0.56 - legSwing, this.h + 14);
    ctx.moveTo(this.w * 0.62 - legSwing, this.h + 12);
    ctx.lineTo(this.w * 0.66 - legSwing, this.h + 14);
    ctx.stroke();

    ctx.restore();
  }
}
