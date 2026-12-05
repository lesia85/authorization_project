// проверки экранов входа, ошибок, успешного входа и адресов
import { screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from './test/renderApp';

describe('форма авторизации', () => {
  it('рисует шапку, подвал, поля и кнопку входа', () => {
    // renderApp рисует приложение, screen ищет элементы так, как их видит человек
    renderApp();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByLabelText('Электронная почта')).toBeInTheDocument();
    expect(screen.getByLabelText('Пароль')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument();
  });

  it('показывает ошибки на пустой отправке', async () => {
    const { user } = renderApp();
    // user.click имитирует нажатие кнопки, как будто это делает человек
    await user.click(screen.getByRole('button', { name: 'Войти' }));
    expect(screen.getByText('Введите электронную почту')).toBeInTheDocument();
    expect(screen.getByText('Введите пароль')).toBeInTheDocument();
  });

  it('сообщает о неверных данных', async () => {
    const { user } = renderApp();
    await user.type(screen.getByLabelText('Электронная почта'), 'email@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'WrongPass1');
    await user.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByText('Неверная почта или пароль')).toBeInTheDocument();
  });

  it('входит с верными данными и выходит обратно', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('checkbox', { name: 'Сохранять сессию' }));
    await user.type(screen.getByLabelText('Электронная почта'), 'email@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'L0Litspassv0rd');
    await user.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByRole('heading', { name: 'Добро пожаловать!' })).toBeInTheDocument();
    expect(localStorage.getItem('auth-session')).not.toBeNull();
    await user.click(screen.getByRole('button', { name: 'Выйти' }));
    expect(await screen.findByRole('heading', { name: 'Вход в аккаунт' })).toBeInTheDocument();
    expect(localStorage.getItem('auth-session')).toBeNull();
  });
});

describe('роутинг', () => {
  it('без сессии /welcome ведет на вход, неизвестный адрес дает 404', async () => {
    renderApp('/welcome');
    expect(await screen.findByRole('heading', { name: 'Вход в аккаунт' })).toBeInTheDocument();

    renderApp('/nope');
    expect(screen.getByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument();
  });

  it('с сессией открывает приветствие', async () => {
    // setItem подставляет готовую сессию, чтобы проверить экран приветствия
    sessionStorage.setItem(
      'auth-session',
      JSON.stringify({ email: 'a@b.ru', loggedInAt: new Date().toISOString(), remember: false }),
    );
    renderApp('/');
    // waitFor ждет, пока на экране появится нужный заголовок после перехода
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Добро пожаловать!' })).toBeInTheDocument();
    });
  });
});

describe('снежинки и подарок', () => {
  it('рисует снежинки на фоне', () => {
    renderApp();
    expect(document.querySelector('.sky')).not.toBeNull();
    expect(document.querySelectorAll('.snowflake').length).toBe(20);
  });

  it('показывает подарок после нажатия на помощь', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('link', { name: 'Помощь' }));
    expect(document.querySelector('.gift')).not.toBeNull();
  });
});
