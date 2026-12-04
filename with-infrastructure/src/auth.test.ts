// проверки сверки почты и пароля с правильной парой
import { describe, expect, it } from 'vitest';
import { checkCredentials } from './auth';

describe('checkCredentials', () => {
  it('принимает верную пару', () => {
    expect(checkCredentials(' Student@Example.COM ', 'Passw0rd')).toBe(true);
  });

  it('отклоняет неверный пароль или почту', () => {
    expect(checkCredentials('student@example.com', 'passw0rd')).toBe(false);
    expect(checkCredentials('other@example.com', 'Passw0rd')).toBe(false);
  });
});
