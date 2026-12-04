'use strict';

const VALID_EMAIL = 'student@example.com';
const VALID_PASSWORD = 'Passw0rd';
const STORAGE_KEY = 'auth-session';
const LAST_LOGIN_KEY = 'auth-last-login';

function validateEmail(value) {
  const email = value.trim();
  if (!email) {
    return 'Введите электронную почту';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return 'Почта должна быть в формате name@example.com';
  }
  return '';
}

function validatePassword(value) {
  if (!value) {
    return 'Введите пароль';
  }
  if (value.length < 8) {
    return 'Пароль должен быть не короче 8 символов';
  }
  if (!/[a-zA-Zа-яА-Я]/.test(value)) {
    return 'Пароль должен содержать хотя бы одну букву';
  }
  if (!/\d/.test(value)) {
    return 'Пароль должен содержать хотя бы одну цифру';
  }
  return '';
}

function checkCredentials(email, password) {
  if (email.trim().toLowerCase() === VALID_EMAIL && password === VALID_PASSWORD) {
    return true;
  }
  return false;
}

// Пароль не сохраняется. Галочка – localStorage, без нее – sessionStorage.
function saveSession(email, remember) {
  const session = {
    email: email.trim().toLowerCase(),
    loggedInAt: new Date().toISOString(),
    remember: remember,
  };
  if (remember) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } else {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }
  localStorage.setItem(LAST_LOGIN_KEY, session.email);
  return session;
}

function loadSession() {
  let raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    raw = sessionStorage.getItem(STORAGE_KEY);
  }
  if (!raw) {
    return null;
  }
  try {
    const data = JSON.parse(raw);
    if (data && data.email) {
      return data;
    }
    return null;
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
const logoutBtn = document.getElementById('logout');

function setStatus(text, type) {
  statusEl.textContent = text;
  if (type) {
    statusEl.className = 'status status--' + type;
  } else {
    statusEl.className = 'status';
  }
}

function shake(el) {
  el.classList.remove('shake');
  el.getBoundingClientRect();
  el.classList.add('shake');
}

function showFieldError(input, message) {
  const errorEl = document.getElementById(input.id + '-error');
  errorEl.textContent = message;
  if (message) {
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.setAttribute('aria-invalid', 'false');
  }
}

function showWelcome(session) {
  loginCard.hidden = true;
  welcomeCard.hidden = false;
  welcomeLogin.textContent = session.email;
  const date = new Date(session.loggedInAt).toLocaleString('ru-RU');
  if (session.remember) {
    welcomeInfo.textContent =
      'Сессия сохранена (вход: ' + date + '). Останется после закрытия браузера.';
  } else {
    welcomeInfo.textContent = 'Вход: ' + date + '. Сессия закончится, когда закроете вкладку.';
  }
  welcomeTitle.focus();
}

function showLogin() {
  welcomeCard.hidden = true;
  loginCard.hidden = false;
  form.reset();
  const lastLogin = localStorage.getItem(LAST_LOGIN_KEY);
  if (lastLogin) {
    emailInput.value = lastLogin;
  }
  showFieldError(emailInput, '');
  showFieldError(passwordInput, '');
  setStatus('', '');
}

emailInput.addEventListener('blur', () => {
  if (emailInput.value) {
    showFieldError(emailInput, validateEmail(emailInput.value));
  }
});
emailInput.addEventListener('input', () => {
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

togglePasswordBtn.addEventListener('click', () => {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    togglePasswordBtn.setAttribute('aria-pressed', 'true');
    togglePasswordBtn.setAttribute('aria-label', 'Скрыть пароль');
    togglePasswordBtn.textContent = 'скрыть';
  } else {
    passwordInput.type = 'password';
    togglePasswordBtn.setAttribute('aria-pressed', 'false');
    togglePasswordBtn.setAttribute('aria-label', 'Показать пароль');
    togglePasswordBtn.textContent = 'показать';
  }
});

form.addEventListener('submit', function handleSubmit(event) {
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

  submitBtn.disabled = true;
  submitBtn.classList.add('btn--loading');
  submitBtn.querySelector('.btn__text').textContent = 'Входим...';

  // Имитация запроса к серверу
  setTimeout(function () {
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

logoutBtn.addEventListener('click', () => {
  clearSession();
  showLogin();
  emailInput.focus();
});

const socialButtons = document.querySelectorAll('[data-provider]');
for (let i = 0; i < socialButtons.length; i++) {
  socialButtons[i].addEventListener('click', () => {
    setStatus('Вход через ' + socialButtons[i].dataset.provider + ' пока не сделан', 'error');
  });
}

const existingSession = loadSession();
if (existingSession) {
  showWelcome(existingSession);
} else {
  showLogin();
}
