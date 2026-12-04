// запись и чтение сессии в хранилище браузера
import type { Session } from './types';

const STORAGE_KEY = 'auth-session';
const LAST_LOGIN_KEY = 'auth-last-login';

// сохранение сессии без пароля. при галочке запись идет в localStorage, без нее в sessionStorage
export function saveSession(email: string, remember: boolean): Session {
  const session: Session = {
    email: email.trim().toLowerCase(),
    // new Date и toISOString запоминают момент входа в виде, удобном для хранения
    loggedInAt: new Date().toISOString(),
    remember: remember,
  };
  if (remember) {
    // setItem пишет строку в хранилище, stringify превращает объект в текст
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } else {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }
  localStorage.setItem(LAST_LOGIN_KEY, session.email);
  return session;
}

export function loadSession(): Session | null {
  // getItem читает сохраненную строку из постоянного хранилища или из сессии вкладки
  const raw = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    // json.parse собирает объект обратно из текста
    const data = JSON.parse(raw) as Session;
    if (typeof data.email === 'string') {
      return data;
    }
    return null;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  // removeItem стирает сессию из обоих хранилищ, последний логин при этом остается
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
}

export function getLastLogin(): string {
  const value = localStorage.getItem(LAST_LOGIN_KEY);
  if (value) {
    return value;
  }
  return '';
}
