// общая рамка страницы, шапка, основной блок и подвал
import { useState, type ReactNode } from 'react';
import { Footer } from './Footer';
import { Gift } from './Gift';
import { Header } from './Header';
import { Snow } from './Snow';

export function Layout(props: { children: ReactNode }) {
  // giftId отмечает, что нужно показать подарок, новый номер заново запускает падение
  const [giftId, setGiftId] = useState(0);

  return (
    <>
      <Snow />
      {giftId > 0 ? (
        <Gift
          key={giftId}
          onDone={() => {
            setGiftId(0);
          }}
        />
      ) : null}
      <div className="page" id="page">
        <Header
          onHelpClick={() => {
            setGiftId((n) => n + 1);
          }}
        />
        <main className="main" id="main">
          {props.children}
        </main>
        <Footer />
      </div>
    </>
  );
}
