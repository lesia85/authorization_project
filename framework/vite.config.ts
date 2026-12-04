// настройки vite, плагин react, дев-сервер, сборка и тесты vitest
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: false },
  build: { outDir: 'dist', sourcemap: true },
  // блок test говорит vitest, как запускать проверки
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
    restoreMocks: true,
  },
});
