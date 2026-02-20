# Chicken Run

A simple 2D endless runner built with **TypeScript + Canvas**.

The chicken runs automatically, jumps over procedurally generated fences, gains score over time, and gets faster as the run continues.

## Features

- Endless runner gameplay loop
- Chicken jump physics (single jump)
- Procedural fence generation with speed-scaled spacing
- Gradual speed increase with max-speed cap
- Score increases while running
- Best score persisted via `localStorage`
- Game states: Menu, Running, Paused, Game Over
- Keyboard + touch input support
- Fixed internal canvas resolution with responsive scaling

## Controls

- `Space` or `ArrowUp`: Jump / Start / Restart
- `P`: Pause / Resume
- `Tap` / click canvas: Jump / Start / Restart (and resume from pause)

## Tech Stack

- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- Canvas 2D API
- [Vitest](https://vitest.dev/)

## Project Structure

- `src/main.ts`: bootstrap and canvas scaling
- `src/game/Game.ts`: main loop, state machine, orchestration
- `src/game/entities/chicken.ts`: player physics and rendering
- `src/game/entities/obstacle.ts`: fence creation and rendering
- `src/game/spawn.ts`: procedural spawn controller
- `src/game/mechanics.ts`: speed and score progression
- `src/game/input.ts`: keyboard/touch input queue
- `src/game/ui.ts`: HUD and overlays
- `src/game/storage.ts`: best-score persistence
- `tests/`: gameplay logic unit tests

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

## Testing

```bash
npm test
```

## Deployment Note

This project is configured with Vite base path:

- `/games/chicken-run/`

That means production assets are emitted with URLs that expect the app to be served at:

- `https://<your-domain>/games/chicken-run/`

If you deploy at a different path, update `base` in `vite.config.ts`.

## Gameplay Tuning

Key balancing constants live in `src/game/constants.ts`:

- Gravity / jump velocity
- Start speed / acceleration / max speed
- Obstacle size options and spawn spacing behavior

Adjust these values to tune difficulty and pacing.
