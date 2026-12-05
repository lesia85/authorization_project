// проверки функций валидации почты и пароля
import { describe, expect, it } from 'vitest';
import { validateEmail, validatePassword } from './validation';

describe('validateEmail', () => {
  it('не пропускает пустое значение и кривой формат', () => {
    expect(validateEmail('')).toBe('Введите электронную почту');
    expect(validateEmail('abc')).toMatch(/формате/);
  });

  it('принимает нормальную почту', () => {
    expect(validateEmail('  email@example.com ')).toBe('');
  });
});

describe('validatePassword', () => {
  it('проверяет длину, букву и цифру', () => {
    expect(validatePassword('')).toBe('Введите пароль');
    expect(validatePassword('Abc1234')).toMatch(/не короче 8/);
    expect(validatePassword('12345678')).toMatch(/букву/);
    expect(validatePassword('abcdefgh')).toMatch(/цифру/);
    expect(validatePassword('L0Litspassv0rd')).toBe('');
  });
});
