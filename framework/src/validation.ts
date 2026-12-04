// проверки почты и пароля, возвращают текст ошибки или пустую строку
export function validateEmail(value: string): string {
  const email = value.trim();
  if (email === '') {
    return 'Введите электронную почту';
  }
  // indexOf и lastIndexOf ищут @ и последнюю точку, чтобы проверить простой формат почты
  const at = email.indexOf('@');
  const dot = email.lastIndexOf('.');
  if (at < 1 || dot < at + 2 || dot === email.length - 1) {
    return 'Почта должна быть в формате name@example.com';
  }
  return '';
}

export function validatePassword(value: string): string {
  if (value === '') {
    return 'Введите пароль';
  }
  if (value.length < 8) {
    return 'Пароль должен быть не короче 8 символов';
  }

  const letters =
    'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZабвгдежзийклмнопрстуфхцчшщъыьэюяАБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
  const digits = '0123456789';
  let hasLetter = false;
  let hasDigit = false;

  for (let i = 0; i < value.length; i++) {
    const symbol = value.charAt(i);
    if (letters.includes(symbol)) {
      hasLetter = true;
    }
    if (digits.includes(symbol)) {
      hasDigit = true;
    }
  }

  if (!hasLetter) {
    return 'Пароль должен содержать хотя бы одну букву';
  }
  if (!hasDigit) {
    return 'Пароль должен содержать хотя бы одну цифру';
  }
  return '';
}
