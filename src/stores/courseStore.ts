import { create } from 'zustand';
import type { Course, Language, Level } from '../types';
import { mockCourses } from '../data/courses';

interface CourseState {
  courses: Course[];
  selectedCourse: Course | null;
  selectedLanguage: Language | null;
  selectedLevel: Level | null;
  filterCourses: (language?: Language, level?: Level) => Course[];
  selectCourse: (courseId: string) => void;
  clearSelection: () => void;
  enrollCourse: (courseId: string) => void;
  updateProgress: (courseId: string, progress: number) => void;
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: mockCourses,
  selectedCourse: null,
  selectedLanguage: null,
  selectedLevel: null,

  filterCourses: (language?: Language, level?: Level) => {
    const { courses } = get();
    return courses.filter((course) => {
      if (language && course.language !== language) return false;
      if (level && course.level !== level) return false;
      return true;
    });
  },

  selectCourse: (courseId: string) => {
    const { courses } = get();
    const course = courses.find((c) => c.id === courseId);
    set({ selectedCourse: course || null });
  },

  clearSelection: () => {
    set({ selectedCourse: null });
  },

  enrollCourse: (courseId: string) => {
    const { courses } = get();
    set({
      courses: courses.map((c) =>
        c.id === courseId ? { ...c, progress: 0 } : c
      ),
    });
  },

  updateProgress: (courseId: string, progress: number) => {
    const { courses } = get();
    set({
      courses: courses.map((c) =>
        c.id === courseId ? { ...c, progress } : c
      ),
    });
  },
}));
