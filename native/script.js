'use strict';

// Правильная пара для проверки (вместо сервера)
const VALID_CREDENTIALS = { email: 'student@example.com', password: 'Passw0rd' };
const STORAGE_KEY = 'auth-session';
const LAST_LOGIN_KEY = 'auth-last-login';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateEmail(value) {
  const email = value.trim();
  if (!email) return 'Введите электронную почту';
  if (!EMAIL_RE.test(email)) return 'Почта должна быть в формате name@example.com';
  return '';
}

function validatePassword(value) {
  if (!value) return 'Введите пароль';
  if (value.length < 8) return 'Пароль должен быть не короче 8 символов';
  if (!/[a-zA-Zа-яА-ЯеЕ]/.test(value)) return 'Пароль должен содержать хотя бы одну букву';
  if (!/\d/.test(value)) return 'Пароль должен содержать хотя бы одну цифру';
  return '';
}

function checkCredentials(email, password) {
  return (
    email.trim().toLowerCase() === VALID_CREDENTIALS.email && password === VALID_CREDENTIALS.password
  );
}

// Пароль никуда не сохраняется. Если галочка стоит – localStorage, иначе sessionStorage.
function saveSession(email, remember) {
  const session = {
    email: email.trim().toLowerCase(),
    loggedInAt: new Date().toISOString(),
    remember,
  };
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(STORAGE_KEY, JSON.stringify(session));
  localStorage.setItem(LAST_LOGIN_KEY, session.email);
  return session;
}

function loadSession() {
  const raw = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    return typeof data.email === 'string' ? data : null;
  } catch {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
}

const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberInput = document.getElementById('remember');
const submitBtn = document.getElementById('submit');
const statusEl = document.getElementById('status');
const loginCard = document.getElementById('login-card');
const welcomeCard = document.getElementById('welcome-card');
const welcomeLogin = document.getElementById('welcome-login');
const welcomeInfo = document.getElementById('welcome-info');
const welcomeTitle = document.getElementById('welcome-title');
const togglePasswordBtn = document.getElementById('toggle-password');

const validators = { email: validateEmail, password: validatePassword };

const setStatus = (text, type = '') => {
  statusEl.textContent = text;
  statusEl.className = `status${type ? ` status--${type}` : ''}`;
};

const shake = (el) => {
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
};

function showFieldError(input, message) {
  const errorEl = document.getElementById(`${input.id}-error`);
  errorEl.textContent = message;
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validateField(input) {
  const message = validators[input.name](input.value);
  showFieldError(input, message);
  return message === '';
}

function showWelcome(session) {
  loginCard.hidden = true;
  welcomeCard.hidden = false;
  welcomeLogin.textContent = session.email;
  const date = new Date(session.loggedInAt).toLocaleString('ru-RU');
  welcomeInfo.textContent = session.remember
    ? `Сессия сохранена (вход: ${date}). Останется после закрытия браузера.`
    : `Вход: ${date}. Сессия закончится, когда закроете вкладку.`;
  welcomeTitle.focus();
}

function showLogin() {
  welcomeCard.hidden = true;
  loginCard.hidden = false;
  form.reset();
  emailInput.value = localStorage.getItem(LAST_LOGIN_KEY) ?? '';
  [emailInput, passwordInput].forEach((input) => showFieldError(input, ''));
  setStatus('');
}

[emailInput, passwordInput].forEach((input) => {
  input.addEventListener('blur', () => input.value && validateField(input));
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') validateField(input);
  });
});

togglePasswordBtn.addEventListener('click', () => {
  const visible = passwordInput.type === 'password';
  passwordInput.type = visible ? 'text' : 'password';
  togglePasswordBtn.setAttribute('aria-pressed', String(visible));
  togglePasswordBtn.setAttribute('aria-label', visible ? 'Скрыть пароль' : 'Показать пароль');
  togglePasswordBtn.textContent = visible ? 'скрыть' : 'показать';
});

form.addEventListener('submit', function handleSubmit(event) {
  event.preventDefault();
  setStatus('');

  const results = [emailInput, passwordInput].map(validateField);
  if (results.includes(false)) {
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    shake(firstInvalid);
    firstInvalid.focus();
    setStatus('Исправьте ошибки в форме', 'error');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.classList.add('btn--loading');
  submitBtn.querySelector('.btn__text').textContent = 'Входим...';

  // Имитация запроса к серверу
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.classList.remove('btn--loading');
    submitBtn.querySelector('.btn__text').textContent = 'Войти';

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
  }, 800);
});

document.getElementById('logout').addEventListener('click', () => {
  clearSession();
  showLogin();
  emailInput.focus();
});

document.querySelectorAll('[data-provider]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setStatus(`Вход через ${btn.dataset.provider} пока не сделан`, 'error');
  });
});

const existingSession = loadSession();
if (existingSession) {
  showWelcome(existingSession);
} else {
  showLogin();
}
