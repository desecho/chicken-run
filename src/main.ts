import './styles.css';
import { GAME_HEIGHT, GAME_WIDTH } from './game/constants';
import { Game } from './game/Game';

const canvasElement = document.querySelector<HTMLCanvasElement>('#game');

if (!canvasElement) {
  throw new Error('Missing canvas element #game.');
}

const canvas = canvasElement;

canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;

function resizeCanvas(): void {
  const scale = Math.min(window.innerWidth / GAME_WIDTH, window.innerHeight / GAME_HEIGHT);
  canvas.style.width = `${Math.floor(GAME_WIDTH * scale)}px`;
  canvas.style.height = `${Math.floor(GAME_HEIGHT * scale)}px`;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const game = new Game(canvas);
game.start();

window.addEventListener('beforeunload', () => {
  game.stop();
});
