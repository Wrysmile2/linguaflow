import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Language } from '../types';
import { mockUsers, currentUser } from '../data/users';

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string, nickname: string, language: Language) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  addExp: (amount: number) => void;
  updateStreak: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: currentUser,
      isAuthenticated: true,

      login: (email: string, password: string) => {
        const user = mockUsers.find((u) => u.email === email);
        if (user && password.length >= 6) {
          set({ user, isAuthenticated: true });
          return true;
        }
        return false;
      },

      register: (email: string, password: string, nickname: string, language: Language) => {
        if (email && password.length >= 6 && nickname) {
          const newUser: User = {
            id: Date.now().toString(),
            email,
            nickname,
            targetLanguage: language,
            level: 1,
            exp: 0,
            streak: 0,
            createdAt: new Date().toISOString(),
          };
          set({ user: newUser, isAuthenticated: true });
          return true;
        }
        return false;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      updateProfile: (updates: Partial<User>) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...updates } });
        }
      },

      addExp: (amount: number) => {
        const { user } = get();
        if (user) {
          const newExp = user.exp + amount;
          const newLevel = Math.floor(newExp / 500) + 1;
          set({ user: { ...user, exp: newExp, level: newLevel } });
        }
      },

      updateStreak: () => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, streak: user.streak + 1 } });
        }
      },
    }),
    {
      name: 'user-storage',
    }
  )
);
