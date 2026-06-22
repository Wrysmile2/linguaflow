import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LearningProgress, DailyProgress } from '../types';
import { mockDailyProgress } from '../data/community';

interface ProgressState {
  progress: LearningProgress[];
  dailyProgress: DailyProgress[];
  totalWordsLearned: number;
  totalExercisesCompleted: number;
  totalMinutesLearned: number;
  addProgress: (progress: Omit<LearningProgress, 'userId'>) => void;
  getModuleProgress: (moduleId: string) => LearningProgress | undefined;
  getCourseProgress: (courseId: string) => number;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: [],
      dailyProgress: mockDailyProgress,
      totalWordsLearned: 67,
      totalExercisesCompleted: 234,
      totalMinutesLearned: 1890,

      addProgress: (progressData) => {
        const { progress } = get();
        const existingIndex = progress.findIndex(
          (p) => p.moduleId === progressData.moduleId
        );

        if (existingIndex >= 0) {
          const updated = [...progress];
          updated[existingIndex] = {
            ...progressData,
            userId: '1',
          };
          set({ progress: updated });
        } else {
          set({
            progress: [
              ...progress,
              { ...progressData, userId: '1' },
            ],
          });
        }

        const today = new Date().toISOString().split('T')[0];
        set((state) => ({
          dailyProgress: state.dailyProgress.map((d) =>
            d.date === today
              ? {
                  ...d,
                  minutes: d.minutes + Math.floor(progressData.timeSpent / 60),
                  exercisesCompleted: d.exercisesCompleted + 1,
                }
              : d
          ),
          totalWordsLearned: state.totalWordsLearned + 3,
          totalExercisesCompleted: state.totalExercisesCompleted + 1,
          totalMinutesLearned: state.totalMinutesLearned + progressData.timeSpent,
        }));
      },

      getModuleProgress: (moduleId: string) => {
        return get().progress.find((p) => p.moduleId === moduleId);
      },

      getCourseProgress: (courseId: string) => {
        const { progress } = get();
        const courseProgress = progress.filter((p) => p.courseId === courseId);
        if (courseProgress.length === 0) return 0;
        const total = courseProgress.reduce((sum, p) => sum + p.score, 0);
        return Math.round(total / courseProgress.length);
      },
    }),
    {
      name: 'progress-storage',
    }
  )
);
