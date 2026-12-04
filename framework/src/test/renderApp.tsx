// вспомогательный рендер приложения для тестов
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../App';
import { loadSession } from '../storage';
import { useAuthStore } from '../store/authStore';

export function renderApp(route = '/') {
  // setState подставляет чистое состояние хранилища перед проверкой
  useAuthStore.setState({
    session: loadSession(),
    isLoading: false,
    noticeText: '',
    noticeType: '',
  });
  // userEvent.setup готовит имитацию действий пользователя
  const user = userEvent.setup();
  // render рисует приложение, MemoryRouter задает стартовый адрес без настоящего браузера
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
  return { user };
}
