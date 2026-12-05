// падающий подарок, появляется после нажатия на помощь
import { useState } from 'react';
// import giftUrl подставляет адрес картинки после сборки, чтобы тег img мог ее показать
import giftUrl from '../assets/gift.png';

function prefersLessMotion(): boolean {
  // matchMedia проверяет, включил ли человек в системе меньше анимации
  if (typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Gift(props: { onDone: () => void }) {
  // useState запоминает горизонталь один раз, Math.random выбирает ее, чтобы подарок падал не всегда в одном месте
  const [left] = useState(() => String(15 + Math.random() * 70) + '%');

  if (prefersLessMotion()) {
    return null;
  }

  return (
    <div
      className="gift"
      aria-hidden="true"
      style={{ left }}
      // onAnimationEnd вызывается, когда подарок долетел вниз, после этого элемент убирается
      onAnimationEnd={props.onDone}
    >
      <img src={giftUrl} alt="" aria-hidden="true" />
    </div>
  );
}
