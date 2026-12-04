// проверки фейкового запроса входа
import { describe, expect, it } from 'vitest';
import { loginRequest } from './authApi';

describe('loginRequest', () => {
  it('возвращает почту, если данные верные', async () => {
    const email = await loginRequest(' STUDENT@example.com ', 'Passw0rd');
    expect(email).toBe('student@example.com');
  });

  it('кидает ошибку, если данные неверные', async () => {
    await expect(loginRequest('a@b.ru', 'Passw0rd')).rejects.toThrow('Неверная почта или пароль');
  });
});
