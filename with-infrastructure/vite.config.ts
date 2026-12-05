// настройки vite, дев-сервер, сборка и тесты vitest
import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  // адрес 127.0.0.1 вместо localhost, чтобы браузер точно нашел сервер, open сам открывает страницу
  server: { host: '127.0.0.1', port: 5173, open: true },
  build: { outDir: 'dist', sourcemap: true },
  // блок test говорит vitest, как запускать проверки
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.ts'],
    restoreMocks: true,
  },
});
