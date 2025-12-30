import { create } from 'zustand';
import { Role } from 'shared';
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
      if (!token || !user) throw new Error('Invalid credentials');
      try { localStorage.setItem('token', token); } catch {}
      set({ user: { username: user.username, role: (user.username === 'admin' ? 'admin' : 'manager') as Role } });
    } finally {
      set({ loading: false });
    }
  },
  logout: () => set({ user: null })
}));