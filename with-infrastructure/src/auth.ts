// проверка пары почта-пароль и искусственная пауза вместо сервера

// тестовая пара вместо настоящего сервера
export const VALID_EMAIL = 'email@example.com';
export const VALID_PASSWORD = 'L0Litspassv0rd';

// сравнение введенных данных с правильной парой
export function checkCredentials(email: string, password: string): boolean {
  if (email.trim().toLowerCase() === VALID_EMAIL && password === VALID_PASSWORD) {
    return true;
  }
  return false;
}

export function delay(ms: number): Promise<void> {
  // promise и setTimeout имитируют ожидание ответа сервера
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
