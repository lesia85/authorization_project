// карточка приветствия после успешного входа
import { useEffect, useRef } from 'react';
import type { Session } from '../types';
import { Button } from './Button';

export function WelcomeCard(props: { session: Session; onLogout: () => void }) {
  // useRef держит ссылку на заголовок, чтобы потом поставить на него фокус
  const titleRef = useRef<HTMLHeadingElement>(null);

  // useEffect запускается после отрисовки и переносит фокус на заголовок
  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.focus();
    }
  }, []);

  // toLocaleString переводит дату входа в привычный вид для ru-RU
  const date = new Date(props.session.loggedInAt).toLocaleString('ru-RU');
  let info = 'Вход: ' + date + '. Сессия закончится, когда закроете вкладку.';
  if (props.session.remember) {
    info = 'Сессия сохранена (вход: ' + date + '). Останется после закрытия браузера.';
  }

  return (
    <section className="card" id="welcome-card" aria-labelledby="welcome-title">
      {/* tabIndex -1 позволяет сфокусировать заголовок программно */}
      <h1 className="card__title" id="welcome-title" tabIndex={-1} ref={titleRef}>
        Добро пожаловать!
      </h1>
      <p className="card__subtitle">
        Вы вошли как <strong id="welcome-login">{props.session.email}</strong>
      </p>
      <p className="card__text" id="welcome-info">
        {info}
      </p>
      <Button variant="primary" id="logout" onClick={props.onLogout}>
        Выйти
      </Button>
    </section>
  );
}
