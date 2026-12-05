// проверки формы входа, ошибок, сессии и кнопки пароля
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { initApp } from './app';

// vi.mock подменяет delay, чтобы тесты не ждали паузу
vi.mock('./auth', async (importOriginal) => {
  const mod = await importOriginal();
  return { ...(mod as object), delay: () => Promise.resolve() };
});

// readFileSync берет разметку из index.html для тестового документа
const html = readFileSync(resolve(import.meta.dirname, '../index.html'), 'utf8');
const bodyMatch = /<body[^>]*>([\s\S]*)<\/body>/.exec(html);
const body = (bodyMatch?.[1] ?? '').replace(/<script[\s\S]*?<\/script>/g, '');

function byId(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error('#' + id + ' не найден');
  }
  return el;
}

async function submit(): Promise<void> {
  // dispatchEvent запускает отправку формы так, будто нажали войти
  byId('login-form').dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
  await Promise.resolve();
  await Promise.resolve();
}

// beforeEach очищает хранилище и заново собирает страницу перед каждым тестом
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  document.body.innerHTML = body;
  initApp();
});

describe('форма', () => {
  it('показывает ошибки, если отправить пустую форму', async () => {
    await submit();
    expect(byId('email-error').textContent).toBe('Введите электронную почту');
    expect(byId('password-error').textContent).toBe('Введите пароль');
    expect(byId('status').textContent).toBe('Исправьте ошибки в форме');
  });

  it('пишет про неверные данные', async () => {
    (byId('email') as HTMLInputElement).value = 'email@example.com';
    (byId('password') as HTMLInputElement).value = 'WrongPass1';
    await submit();
    expect(byId('status').textContent).toBe('Неверная почта или пароль');
    expect(byId('login-card').hidden).toBe(false);
  });

  it('входит, сохраняет сессию и выходит обратно', async () => {
    (byId('email') as HTMLInputElement).value = 'email@example.com';
    (byId('password') as HTMLInputElement).value = 'L0Litspassv0rd';
    (byId('remember') as HTMLInputElement).checked = true;
    await submit();
    expect(byId('welcome-card').hidden).toBe(false);
    expect(byId('welcome-login').textContent).toBe('email@example.com');
    expect(localStorage.getItem('auth-session')).not.toBeNull();

    byId('logout').click();
    expect(byId('login-card').hidden).toBe(false);
    expect(localStorage.getItem('auth-session')).toBeNull();
    expect((byId('email') as HTMLInputElement).value).toBe('email@example.com');
  });

  it('кнопка показа пароля переключает тип поля', () => {
    byId('toggle-password').click();
    expect((byId('password') as HTMLInputElement).type).toBe('text');
    byId('toggle-password').click();
    expect((byId('password') as HTMLInputElement).type).toBe('password');
  });
});

describe('снежинки и подарок', () => {
  it('рисует снежинки на фоне', () => {
    expect(document.querySelector('.sky')).not.toBeNull();
    expect(document.querySelectorAll('.snowflake').length).toBe(20);
  });

  it('показывает подарок после нажатия на помощь', () => {
    const link = document.querySelector('a[href="#help"]');
    if (!(link instanceof HTMLAnchorElement)) {
      throw new Error('ссылка помощь не найдена');
    }
    link.click();
    expect(document.querySelector('.gift')).not.toBeNull();
  });
});
