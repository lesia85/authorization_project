// проверки фейкового запроса входа
import { describe, expect, it } from 'vitest';
import { loginRequest } from './authApi';

describe('loginRequest', () => {
  it('возвращает почту, если данные верные', async () => {
    const email = await loginRequest(' EMAIL@example.com ', 'L0Litspassv0rd');
    expect(email).toBe('email@example.com');
  });

  it('кидает ошибку, если данные неверные', async () => {
    await expect(loginRequest('a@b.ru', 'L0Litspassv0rd')).rejects.toThrow(
      'Неверная почта или пароль',
    );
  });
});
