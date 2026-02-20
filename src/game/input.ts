import type { InputSnapshot } from './types';

export class InputController {
  private jumpQueued = false;
  private pauseQueued = false;
  private pointerQueued = false;

  constructor(private readonly canvas: HTMLCanvasElement) {
    window.addEventListener('keydown', this.onKeyDown);
    this.canvas.addEventListener('pointerdown', this.onPointerDown, { passive: false });
  }

  destroy(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
  }

  poll(): InputSnapshot {
    const snapshot: InputSnapshot = {
      jumpPressed: this.jumpQueued,
      pausePressed: this.pauseQueued,
      pointerPressed: this.pointerQueued
    };

    this.jumpQueued = false;
    this.pauseQueued = false;
    this.pointerQueued = false;

    return snapshot;
  }

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (event.repeat) {
      return;
    }

    if (event.code === 'Space' || event.code === 'ArrowUp') {
      this.jumpQueued = true;
      event.preventDefault();
      return;
    }

    if (event.code === 'KeyP') {
      this.pauseQueued = true;
      event.preventDefault();
    }
  };

  private readonly onPointerDown = (event: PointerEvent): void => {
    event.preventDefault();
    this.jumpQueued = true;
    this.pointerQueued = true;
  };
}
