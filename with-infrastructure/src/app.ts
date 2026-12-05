// логика формы входа на typescript, сбор элементов и обработчики событий
import { checkCredentials, delay } from './auth';
import { initEffects } from './effects';
import { clearSession, getLastLogin, loadSession, saveSession } from './storage';
import type { Session } from './types';
import { validateEmail, validatePassword } from './validation';

function shake(el: HTMLElement): void {
  // classList ставит класс анимации. getBoundingClientRect заставляет браузер применить стиль сразу, иначе shake может не перезапуститься
  el.classList.remove('shake');
  el.getBoundingClientRect();
  el.classList.add('shake');
}

function requireElement(id: string): HTMLElement {
  // getElementById ищет элемент по id, без него дальше нельзя вешать обработчики
  const el = document.getElementById(id);
  if (!el) {
    throw new Error('Не найден элемент #' + id);
  }
  return el;
}

// initApp собирает элементы страницы и включает обработчики
export function initApp(): void {
  const form = requireElement('login-form') as HTMLFormElement;
  const emailInput = requireElement('email') as HTMLInputElement;
  const passwordInput = requireElement('password') as HTMLInputElement;
  const rememberInput = requireElement('remember') as HTMLInputElement;
  const submitBtn = requireElement('submit') as HTMLButtonElement;
  const statusEl = requireElement('status');
  const loginCard = requireElement('login-card');
  const welcomeCard = requireElement('welcome-card');
  const welcomeLogin = requireElement('welcome-login');
  const welcomeInfo = requireElement('welcome-info');
  const welcomeTitle = requireElement('welcome-title');
  const togglePasswordBtn = requireElement('toggle-password') as HTMLButtonElement;
  const logoutBtn = requireElement('logout') as HTMLButtonElement;
  // querySelector берет вложенный элемент по классу
  const submitText = submitBtn.querySelector('.btn__text');

  function setStatus(text: string, type: string): void {
    statusEl.textContent = text;
    if (type) {
      statusEl.className = 'status status--' + type;
    } else {
      statusEl.className = 'status';
    }
  }

  function showFieldError(input: HTMLInputElement, message: string): void {
    const errorEl = document.getElementById(input.id + '-error');
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (message) {
      // setAttribute ставит aria-invalid, чтобы скринридер понял, что в поле ошибка
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.setAttribute('aria-invalid', 'false');
    }
  }

  function setLoading(loading: boolean): void {
    submitBtn.disabled = loading;
    if (loading) {
      submitBtn.classList.add('btn--loading');
      if (submitText) {
        submitText.textContent = 'Входим...';
      }
    } else {
      submitBtn.classList.remove('btn--loading');
      if (submitText) {
        submitText.textContent = 'Войти';
      }
    }
  }

  function showWelcome(session: Session): void {
    loginCard.hidden = true;
    welcomeCard.hidden = false;
    welcomeLogin.textContent = session.email;
    // toLocaleString переводит дату входа в привычный вид для ru-RU
    const date = new Date(session.loggedInAt).toLocaleString('ru-RU');
    if (session.remember) {
      welcomeInfo.textContent =
        'Сессия сохранена (вход: ' + date + '). Останется после закрытия браузера.';
    } else {
      welcomeInfo.textContent = 'Вход: ' + date + '. Сессия закончится, когда закроете вкладку.';
    }
    // focus переносит клавиатуру на заголовок, чтобы было ясно, что экран сменился
    welcomeTitle.focus();
  }

  function showLogin(): void {
    welcomeCard.hidden = true;
    loginCard.hidden = false;
    form.reset();
    emailInput.value = getLastLogin();
    showFieldError(emailInput, '');
    showFieldError(passwordInput, '');
    setStatus('', '');
  }

  // addEventListener подписывается на события поля и кнопки, дальше такие же вызовы без повтора пояснения
  emailInput.addEventListener('blur', () => {
    if (emailInput.value) {
      showFieldError(emailInput, validateEmail(emailInput.value));
    }
  });
  emailInput.addEventListener('input', () => {
    // getAttribute смотрит, помечено ли поле как ошибочное
    if (emailInput.getAttribute('aria-invalid') === 'true') {
      showFieldError(emailInput, validateEmail(emailInput.value));
    }
  });

  passwordInput.addEventListener('blur', () => {
    if (passwordInput.value) {
      showFieldError(passwordInput, validatePassword(passwordInput.value));
    }
  });
  passwordInput.addEventListener('input', () => {
    if (passwordInput.getAttribute('aria-invalid') === 'true') {
      showFieldError(passwordInput, validatePassword(passwordInput.value));
    }
  });

  // кнопка со значком глаза показывает или скрывает пароль
  const iconShow = togglePasswordBtn.querySelector('.icon-eye');
  const iconHide = togglePasswordBtn.querySelector('.icon-eye-off');

  togglePasswordBtn.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      togglePasswordBtn.setAttribute('aria-pressed', 'true');
      togglePasswordBtn.setAttribute('aria-label', 'Скрыть пароль');
      if (iconShow) {
        iconShow.setAttribute('hidden', 'hidden');
      }
      if (iconHide) {
        // removeAttribute убирает hidden, чтобы показать нужный значок
        iconHide.removeAttribute('hidden');
      }
    } else {
      passwordInput.type = 'password';
      togglePasswordBtn.setAttribute('aria-pressed', 'false');
      togglePasswordBtn.setAttribute('aria-label', 'Показать пароль');
      if (iconShow) {
        iconShow.removeAttribute('hidden');
      }
      if (iconHide) {
        iconHide.setAttribute('hidden', 'hidden');
      }
    }
  });

  async function handleSubmit(event: Event): Promise<void> {
    // preventDefault отменяет перезагрузку страницы, чтобы форма проверялась скриптом
    event.preventDefault();
    setStatus('', '');

    const emailError = validateEmail(emailInput.value);
    const passwordError = validatePassword(passwordInput.value);
    showFieldError(emailInput, emailError);
    showFieldError(passwordInput, passwordError);

    if (emailError || passwordError) {
      if (emailError) {
        shake(emailInput);
        emailInput.focus();
      } else {
        shake(passwordInput);
        passwordInput.focus();
      }
      setStatus('Исправьте ошибки в форме', 'error');
      return;
    }

    setLoading(true);
    // await delay ждет паузу, как будто идет запрос к серверу
    await delay(800);
    setLoading(false);

    if (checkCredentials(emailInput.value, passwordInput.value)) {
      const session = saveSession(emailInput.value, rememberInput.checked);
      setStatus('Вход выполнен!', 'success');
      showWelcome(session);
    } else {
      setStatus('Неверная почта или пароль', 'error');
      showFieldError(passwordInput, 'Проверьте пароль');
      shake(loginCard);
      passwordInput.focus();
    }
  }

  form.addEventListener('submit', (event) => {
    void handleSubmit(event);
  });

  logoutBtn.addEventListener('click', () => {
    clearSession();
    showLogin();
    emailInput.focus();
  });

  // querySelectorAll находит все кнопки соцсетей по data-provider
  const socialButtons = document.querySelectorAll('[data-provider]');
  socialButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = (btn as HTMLElement).dataset['provider'];
      if (name) {
        setStatus('Вход через ' + name + ' пока не сделан', 'error');
      }
    });
  });

  const existing = loadSession();
  if (existing) {
    showWelcome(existing);
  } else {
    showLogin();
  }

  initEffects();
}
