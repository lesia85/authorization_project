// настройки vite, дев-сервер, сборка и тесты vitest
import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  server: { port: 5173, open: false },
  build: { outDir: 'dist', sourcemap: true },
  // блок test говорит vitest, как запускать проверки
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.ts'],
    restoreMocks: true,
  },
});
