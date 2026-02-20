import { defineConfig } from 'vite';

export default defineConfig({
  base: '/games/chicken-run/',
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts']
  }
});
