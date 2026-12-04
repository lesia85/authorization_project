// общая рамка страницы, шапка, основной блок и подвал
import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout(props: { children: ReactNode }) {
  return (
    <>
      {/* skip-link переносит фокус сразу к форме, это для клавиатуры и скринридера */}
      <a className="skip-link" href="#main">
        Перейти к форме входа
      </a>
      <div className="page" id="page">
        <Header />
        {/* tabIndex -1 дает возможность программно поставить фокус на основной блок */}
        <main className="main" id="main" tabIndex={-1}>
          {props.children}
        </main>
        <Footer />
      </div>
    </>
  );
}
