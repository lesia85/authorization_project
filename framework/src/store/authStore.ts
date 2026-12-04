// хранилище сессии на zustand, им пользуются форма и страницы
import { create } from 'zustand';
import { loginRequest } from '../api/authApi';
import { clearSession, loadSession, saveSession } from '../storage';
import type { Session } from '../types';

interface AuthState {
  session: Session | null;
  isLoading: boolean;
  noticeText: string;
  noticeType: string;
  login: (email: string, password: string, remember: boolean) => Promise<boolean>;
  logout: () => void;
  setNotice: (text: string, type: string) => void;
}

// create создает общее состояние, которое могут читать разные компоненты
export const useAuthStore = create<AuthState>()((set) => ({
  // loadSession подставляет уже сохраненный вход, если он есть
  session: loadSession(),
  isLoading: false,
  noticeText: '',
  noticeType: '',

  login: async (email, password, remember) => {
    set({ isLoading: true, noticeText: '', noticeType: '' });
    try {
      // await loginRequest ждет ответ фейкового api, потом сессия сохраняется
      await loginRequest(email, password);
      const session = saveSession(email, remember);
      set({ session, isLoading: false, noticeText: 'Вход выполнен!', noticeType: 'success' });
      return true;
    } catch (error) {
      let text = 'Что-то пошло не так';
      if (error instanceof Error) {
        text = error.message;
      }
      set({ isLoading: false, noticeText: text, noticeType: 'error' });
      return false;
    }
  },

  logout: () => {
    clearSession();
    set({ session: null, noticeText: '', noticeType: '' });
  },

  setNotice: (text, type) => {
    set({ noticeText: text, noticeType: type });
  },
}));
