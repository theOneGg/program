import { create } from 'zustand';
import { Role } from 'shared';
import { AuthError } from '../utils/errors';
import { authApi } from '@/services/modules/auth';

interface User {
  username: string;
  role: Role;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  login: async (username, password) => {
    set({ loading: true });
    try {
      const resp = await authApi.login({ username, password });
      const data = resp;
      const token = data.token;
      const user = data.user;
      if (!token || !user) {
        throw new AuthError('用户名或密码错误');
      }
      // store token and set cookie
      try {
        localStorage.setItem('token', token);
      } catch {}
      document.cookie = 'auth=true; path=/';
      const role: Role = user.username === 'admin' ? 'admin' : 'manager';
      set({ user: { username: user.username, role } });
    } catch (error) {
      // 记录错误
      console.error('Login error:', error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  logout: () => {
    document.cookie = 'auth=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
    set({ user: null });
  }
})); 