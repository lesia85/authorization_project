// снежинки на фоне и подарок при нажатии на помощь

function prefersLessMotion(): boolean {
  // matchMedia проверяет, включил ли человек в системе меньше анимации
  if (typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function addSnow(): void {
  if (prefersLessMotion()) {
    return;
  }

  // createElement собирает слой со снежинками отдельно от формы, чтобы не менять разметку карточки
  const sky = document.createElement('div');
  sky.className = 'sky';
  sky.setAttribute('aria-hidden', 'true');
  document.body.appendChild(sky);

  const count = 20;
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = '❄';
    // Math.random задает разные места, размеры и скорость, чтобы снег не выглядел одинаково
    flake.style.left = String(Math.random() * 100) + '%';
    flake.style.fontSize = String(10 + Math.random() * 14) + 'px';
    flake.style.opacity = String(0.45 + Math.random() * 0.5);
    flake.style.animationDuration = String(8 + Math.random() * 10) + 's';
    // отрицательная задержка сразу ставит снежинку в середине пути, иначе сначала фон пустой
    flake.style.animationDelay = String(-(Math.random() * 10)) + 's';
    sky.appendChild(flake);
  }
}

export function dropGift(): void {
  if (prefersLessMotion()) {
    return;
  }

  const oldGift = document.querySelector('.gift');
  if (oldGift) {
    oldGift.remove();
  }

  const gift = document.createElement('div');
  gift.className = 'gift';
  gift.setAttribute('aria-hidden', 'true');
  const img = document.createElement('img');
  // BASE_URL учитывает базовый путь сборки, чтобы картинка открывалась и не из корня сайта
  img.src = import.meta.env.BASE_URL + 'gift.png';
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  gift.appendChild(img);
  // Math.random выбирает горизонталь, чтобы подарок падал не всегда в одном месте
  gift.style.left = String(15 + Math.random() * 70) + '%';
  document.body.appendChild(gift);

  // animationend срабатывает, когда подарок долетел, после этого элемент убирается
  gift.addEventListener('animationend', () => {
    gift.remove();
  });
}

export function initEffects(): void {
  addSnow();
  const helpLink = document.querySelector('a[href="#help"]');
  if (helpLink) {
    helpLink.addEventListener('click', () => {
      dropGift();
    });
  }
}
