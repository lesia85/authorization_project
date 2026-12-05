// проверки входа и выхода через хранилище zustand
import { beforeEach, describe, expect, it } from 'vitest';
import { useAuthStore } from './authStore';

beforeEach(() => {
  useAuthStore.setState({
    session: null,
    isLoading: false,
    noticeText: '',
    noticeType: '',
  });
});

describe('authStore', () => {
  it('login создает сессию, logout ее чистит', async () => {
    const ok = await useAuthStore.getState().login('Email@example.com', 'L0Litspassv0rd', true);
    expect(ok).toBe(true);
    const session = useAuthStore.getState().session;
    expect(session).not.toBeNull();
    if (session) {
      expect(session.email).toBe('email@example.com');
      expect(session.remember).toBe(true);
    }
    useAuthStore.getState().logout();
    expect(useAuthStore.getState().session).toBeNull();
  });

  it('неверные данные не создают сессию', async () => {
    const ok = await useAuthStore.getState().login('x@y.ru', 'L0Litspassv0rd', false);
    expect(ok).toBe(false);
    expect(useAuthStore.getState().session).toBeNull();
    expect(useAuthStore.getState().noticeType).toBe('error');
  });
});
