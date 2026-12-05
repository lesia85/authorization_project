'use strict';

// логика формы входа на чистом javascript

// тестовая пара вместо сервера и ключи для хранилища браузера
var VALID_EMAIL = 'email@example.com';
var VALID_PASSWORD = 'L0Litspassv0rd';
var STORAGE_KEY = 'auth-session';
var LAST_LOGIN_KEY = 'auth-last-login';

// проверки почты и пароля перед отправкой формы
function validateEmail(value) {
  var email = value.trim();
  if (email === '') {
    return 'Введите электронную почту';
  }
  // indexOf и lastIndexOf ищут @ и последнюю точку, чтобы проверить простой формат почты
  var at = email.indexOf('@');
  var dot = email.lastIndexOf('.');
  if (at < 1 || dot < at + 2 || dot === email.length - 1) {
    return 'Почта должна быть в формате name@example.com';
  }
  return '';
}

function validatePassword(value) {
  if (value === '') {
    return 'Введите пароль';
  }
  if (value.length < 8) {
    return 'Пароль должен быть не короче 8 символов';
  }

  var letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZабвгдежзийклмнопрстуфхцчшщъыьэюяАБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
  var digits = '0123456789';
  var hasLetter = false;
  var hasDigit = false;
  var i;

  for (i = 0; i < value.length; i++) {
    var symbol = value.charAt(i);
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

// сверка введенных данных с захардкоженной парой
function checkCredentials(email, password) {
  if (email.trim().toLowerCase() === VALID_EMAIL && password === VALID_PASSWORD) {
    return true;
  }
  return false;
}

// сохранение сессии без пароля. при галочке запись идет в localStorage, без нее в sessionStorage
function saveSession(email, remember) {
  var session = {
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

function loadSession() {
  // getItem читает сохраненную строку, сначала из постоянного хранилища, потом из сессии вкладки
  var raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    raw = sessionStorage.getItem(STORAGE_KEY);
  }
  if (!raw) {
    return null;
  }
  try {
    // json.parse собирает объект обратно из текста
    var data = JSON.parse(raw);
    if (data && data.email) {
      return data;
    }
    return null;
  } catch (error) {
    return null;
  }
}

function clearSession() {
  // removeItem стирает сессию из обоих хранилищ, последний логин при этом остается
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
}

// getElementById ищет элементы страницы по id, чтобы потом на них подписаться
var form = document.getElementById('login-form');
var emailInput = document.getElementById('email');
var passwordInput = document.getElementById('password');
var rememberInput = document.getElementById('remember');
var submitBtn = document.getElementById('submit');
var statusEl = document.getElementById('status');
var loginCard = document.getElementById('login-card');
var welcomeCard = document.getElementById('welcome-card');
var welcomeLogin = document.getElementById('welcome-login');
var welcomeInfo = document.getElementById('welcome-info');
var welcomeTitle = document.getElementById('welcome-title');
var togglePasswordBtn = document.getElementById('toggle-password');
var logoutBtn = document.getElementById('logout');
// querySelector берет вложенный элемент по классу
var submitText = submitBtn.querySelector('.btn__text');

function setStatus(text, type) {
  statusEl.textContent = text;
  if (type) {
    statusEl.className = 'status status--' + type;
  } else {
    statusEl.className = 'status';
  }
}

function shake(el) {
  // classList ставит класс анимации. getBoundingClientRect заставляет браузер применить стиль сразу, иначе shake может не перезапуститься
  el.classList.remove('shake');
  el.getBoundingClientRect();
  el.classList.add('shake');
}

function showFieldError(input, message) {
  var errorEl = document.getElementById(input.id + '-error');
  errorEl.textContent = message;
  if (message) {
    // setAttribute ставит aria-invalid, чтобы скринридер понял, что в поле ошибка
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.setAttribute('aria-invalid', 'false');
  }
}

function showWelcome(session) {
  loginCard.hidden = true;
  welcomeCard.hidden = false;
  welcomeLogin.textContent = session.email;
  // toLocaleString переводит дату входа в привычный вид для ru-RU
  var date = new Date(session.loggedInAt).toLocaleString('ru-RU');
  if (session.remember) {
    welcomeInfo.textContent =
      'Сессия сохранена (вход: ' + date + '). Останется после закрытия браузера.';
  } else {
    welcomeInfo.textContent = 'Вход: ' + date + '. Сессия закончится, когда закроете вкладку.';
  }
  // focus переносит клавиатуру на заголовок, чтобы было ясно, что экран сменился
  welcomeTitle.focus();
}

function showLogin() {
  welcomeCard.hidden = true;
  loginCard.hidden = false;
  form.reset();
  var lastLogin = localStorage.getItem(LAST_LOGIN_KEY);
  if (lastLogin) {
    emailInput.value = lastLogin;
  }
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

// пока печатают, ошибка обновляется, если поле уже красное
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
var iconShow = togglePasswordBtn.querySelector('.icon-eye');
var iconHide = togglePasswordBtn.querySelector('.icon-eye-off');

togglePasswordBtn.addEventListener('click', () => {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    togglePasswordBtn.setAttribute('aria-pressed', 'true');
    togglePasswordBtn.setAttribute('aria-label', 'Скрыть пароль');
    iconShow.setAttribute('hidden', 'hidden');
    // removeAttribute убирает hidden, чтобы показать нужный значок
    iconHide.removeAttribute('hidden');
  } else {
    passwordInput.type = 'password';
    togglePasswordBtn.setAttribute('aria-pressed', 'false');
    togglePasswordBtn.setAttribute('aria-label', 'Показать пароль');
    iconShow.removeAttribute('hidden');
    iconHide.setAttribute('hidden', 'hidden');
  }
});

// отправка формы
form.addEventListener('submit', function handleSubmit(event) {
  // preventDefault отменяет перезагрузку страницы, чтобы форма проверялась скриптом
  event.preventDefault();
  setStatus('', '');

  var emailError = validateEmail(emailInput.value);
  var passwordError = validatePassword(passwordInput.value);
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
  if (submitText) {
    submitText.textContent = 'Входим...';
  }

  // setTimeout делает паузу, как будто идет запрос к серверу
  setTimeout(function () {
    submitBtn.disabled = false;
    submitBtn.classList.remove('btn--loading');
    if (submitText) {
      submitText.textContent = 'Войти';
    }

    if (checkCredentials(emailInput.value, passwordInput.value)) {
      var session = saveSession(emailInput.value, rememberInput.checked);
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

// кнопки соцсетей пока только показывают заглушку. querySelectorAll находит все кнопки с data-provider
var socialButtons = document.querySelectorAll('[data-provider]');
for (var i = 0; i < socialButtons.length; i++) {
  socialButtons[i].addEventListener('click', function () {
    // dataset.provider берет имя соцсети из data-атрибута кнопки
    setStatus('Вход через ' + this.dataset.provider + ' пока не сделан', 'error');
  });
}

// если сессия уже есть, сразу открывается приветствие
var existingSession = loadSession();
if (existingSession) {
  showWelcome(existingSession);
} else {
  showLogin();
}

// снежинки на фоне и подарок при нажатии на помощь
function prefersLessMotion() {
  // matchMedia проверяет, включил ли человек в системе меньше анимации
  if (typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function addSnow() {
  if (prefersLessMotion()) {
    return;
  }

  // createElement собирает слой со снежинками отдельно от формы, чтобы не менять разметку карточки
  var sky = document.createElement('div');
  sky.className = 'sky';
  sky.setAttribute('aria-hidden', 'true');
  document.body.appendChild(sky);

  var count = 20;
  var i;
  for (i = 0; i < count; i++) {
    var flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = '❄';
    // Math.random задает разные места, размеры и скорость, чтобы снег не выглядел одинаково
    flake.style.left = Math.random() * 100 + '%';
    flake.style.fontSize = 10 + Math.random() * 14 + 'px';
    flake.style.opacity = String(0.45 + Math.random() * 0.5);
    flake.style.animationDuration = 8 + Math.random() * 10 + 's';
    // отрицательная задержка сразу ставит снежинку в середине пути, иначе сначала фон пустой
    flake.style.animationDelay = -(Math.random() * 10) + 's';
    sky.appendChild(flake);
  }
}

function dropGift() {
  if (prefersLessMotion()) {
    return;
  }

  var oldGift = document.querySelector('.gift');
  if (oldGift) {
    oldGift.remove();
  }

  var gift = document.createElement('div');
  gift.className = 'gift';
  gift.setAttribute('aria-hidden', 'true');
  var img = document.createElement('img');
  img.src = 'gift.png';
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  gift.appendChild(img);
  // Math.random выбирает горизонталь, чтобы подарок падал не всегда в одном месте
  gift.style.left = 15 + Math.random() * 70 + '%';
  document.body.appendChild(gift);

  // animationend срабатывает, когда подарок долетел, после этого элемент убирается
  gift.addEventListener('animationend', function () {
    gift.remove();
  });
}

addSnow();

var helpLink = document.querySelector('a[href="#help"]');
if (helpLink) {
  helpLink.addEventListener('click', function () {
    dropGift();
  });
}
