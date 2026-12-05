// шапка с ссылками вход и помощь
export function Header(props: { onHelpClick: () => void }) {
  return (
    <header className="header">
      <nav aria-label="Навигация">
        <ul className="nav">
          <li>
            <a className="nav__link" href="#main" aria-current="page">
              Вход
            </a>
          </li>
          <li>
            <a
              className="nav__link"
              href="#help"
              onClick={() => {
                props.onHelpClick();
              }}
            >
              Помощь
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
