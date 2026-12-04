// общая подготовка тестов, очистка после каждого случая
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// afterEach убирает отрисованный интерфейс и чистит хранилище, чтобы тесты не мешали друг другу
afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
});

// vi.mock подменяет delay, чтобы тесты не ждали 800 мс
vi.mock('../auth', async (importOriginal) => {
  const mod = await importOriginal();
  return { ...(mod as object), delay: () => Promise.resolve() };
});
