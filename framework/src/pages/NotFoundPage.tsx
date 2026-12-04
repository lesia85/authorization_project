// страница 404, если адрес неизвестен
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="card" aria-labelledby="nf-title">
      <h1 className="card__title" id="nf-title">
        Страница не найдена
      </h1>
      <p className="card__subtitle">Такой страницы нет. Можно вернуться на форму входа.</p>
      <Link className="btn btn--primary" to="/">
        На главную
      </Link>
    </section>
  );
}
