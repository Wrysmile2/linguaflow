import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Achievement } from '../types';
import { mockAchievements } from '../data/achievements';

interface AchievementState {
  achievements: Achievement[];
  unlockedCount: number;
  unlockAchievement: (achievementId: string) => void;
  updateProgress: (achievementId: string, progress: number) => void;
  getAchievementByCategory: (category: Achievement['category']) => Achievement[];
}

export const useAchievementStore = create<AchievementState>()(
  persist(
    (set, get) => ({
      achievements: mockAchievements,
      unlockedCount: mockAchievements.filter((a) => a.unlockedAt).length,

      unlockAchievement: (achievementId: string) => {
        const { achievements } = get();
        set({
          achievements: achievements.map((a) =>
            a.id === achievementId
              ? { ...a, unlockedAt: new Date().toISOString(), progress: a.target }
              : a
          ),
          unlockedCount: achievements.filter((a) => a.unlockedAt).length + 1,
        });
      },

      updateProgress: (achievementId: string, progress: number) => {
        const { achievements } = get();
        set({
          achievements: achievements.map((a) =>
            a.id === achievementId ? { ...a, progress } : a
          ),
        });
      },

      getAchievementByCategory: (category) => {
        return get().achievements.filter((a) => a.category === category);
      },
    }),
    {
      name: 'achievement-storage',
    }
  )
);
