// страница приветствия, без сессии возвращает на форму входа
import { Navigate, useNavigate } from 'react-router-dom';
import { WelcomeCard } from '../components/WelcomeCard';
import { useAuthStore } from '../store/authStore';

export function WelcomePage() {
  const session = useAuthStore((state) => state.session);
  const logout = useAuthStore((state) => state.logout);
  // useNavigate дает функцию перехода на другой адрес
  const navigate = useNavigate();

  if (!session) {
    // компонент navigate сам перенаправляет на вход, если сессии нет
    return <Navigate to="/" replace />;
  }

  return (
    <WelcomeCard
      session={session}
      onLogout={() => {
        logout();
        void navigate('/');
      }}
    />
  );
}
