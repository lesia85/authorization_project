// страница входа, при уже открытой сессии сразу идет на приветствие
import { Navigate, useNavigate } from 'react-router-dom';
import { LoginForm } from '../components/LoginForm';
import { getLastLogin } from '../storage';
import { useAuthStore } from '../store/authStore';

export function LoginPage() {
  // useAuthStore читает сессию из хранилища zustand
  const session = useAuthStore((state) => state.session);
  // useNavigate дает функцию перехода на другой адрес
  const navigate = useNavigate();

  if (session) {
    // компонент navigate сам перенаправляет, если сессия уже есть
    return <Navigate to="/welcome" replace />;
  }

  return (
    <LoginForm
      initialEmail={getLastLogin()}
      onSuccess={() => {
        void navigate('/welcome');
      }}
    />
  );
}
