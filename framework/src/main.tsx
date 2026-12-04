// точка входа, здесь react монтируется в страницу
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import './styles.css';

// getElementById находит контейнер, в который будет нарисовано приложение
const root = document.getElementById('root');
if (!root) throw new Error('Не найден контейнер #root');

// createRoot и render рисуют дерево компонентов в этот контейнер
// strict mode помогает заметить проблемы в разработке
// browser router включает переходы по адресам без перезагрузки страницы
createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
