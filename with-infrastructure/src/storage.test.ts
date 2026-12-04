// проверки записи и чтения сессии в хранилище браузера
import { beforeEach, describe, expect, it } from 'vitest';
import { clearSession, getLastLogin, loadSession, saveSession } from './storage';

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe('storage', () => {
  it('с галочкой пишет в localStorage, без нее в sessionStorage', () => {
    saveSession('A@b.ru', true);
    expect(localStorage.getItem('auth-session')).toContain('a@b.ru');
    expect(sessionStorage.getItem('auth-session')).toBeNull();

    localStorage.clear();
    saveSession('a@b.ru', false);
    expect(sessionStorage.getItem('auth-session')).not.toBeNull();
    expect(localStorage.getItem('auth-session')).toBeNull();
  });

  it('не сохраняет пароль и умеет читать и чистить сессию', () => {
    saveSession('a@b.ru', true);
    expect(JSON.stringify(Object.entries(localStorage))).not.toMatch(/pass/i);
    const session = loadSession();
    expect(session).not.toBeNull();
    if (session) {
      expect(session.email).toBe('a@b.ru');
      expect(session.remember).toBe(true);
    }
    clearSession();
    expect(loadSession()).toBeNull();
    expect(getLastLogin()).toBe('a@b.ru');
  });
});
