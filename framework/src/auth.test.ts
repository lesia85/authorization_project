// проверки сверки почты и пароля с правильной парой
import { describe, expect, it } from 'vitest';
import { checkCredentials } from './auth';

describe('checkCredentials', () => {
  it('принимает верную пару', () => {
    expect(checkCredentials(' Email@Example.COM ', 'L0Litspassv0rd')).toBe(true);
  });

  it('отклоняет неверный пароль или почту', () => {
    expect(checkCredentials('email@example.com', 'l0litspassv0rd')).toBe(false);
    expect(checkCredentials('other@example.com', 'L0Litspassv0rd')).toBe(false);
  });
});
