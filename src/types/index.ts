export type Language = 'en' | 'ja' | 'ko';
export type Level = 'beginner' | 'intermediate' | 'advanced';
export type ModuleType = 'vocabulary' | 'grammar' | 'speaking' | 'listening';

export interface User {
  id: string;
  email: string;
  nickname: string;
  avatar?: string;
  targetLanguage: Language;
  level: number;
  exp: number;
  streak: number;
  createdAt: string;
}

export interface Course {
  id: string;
  language: Language;
  title: string;
  description: string;
  level: Level;
  chapters: Chapter[];
  totalDuration: number;
  enrolledCount: number;
  imageUrl: string;
  progress?: number;
}

export interface Chapter {
  id: string;
  title: string;
  modules: Module[];
}

export interface Module {
  id: string;
  type: ModuleType;
  title: string;
  duration: number;
  completed: boolean;
}

export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  pronunciation: string;
  example: string;
  exampleTranslation: string;
  mastery: number;
}

export interface GrammarRule {
  id: string;
  title: string;
  pattern: string;
  explanation: string;
  examples: { text: string; translation: string }[];
}

export interface ListeningItem {
  id: string;
  title: string;
  audioUrl: string;
  transcript: string;
  translation: string;
  duration: number;
}

export interface SpeakingItem {
  id: string;
  prompt: string;
  translation: string;
  sampleAudioUrl?: string;
}

export interface LearningProgress {
  userId: string;
  courseId: string;
  moduleId: string;
  score: number;
  completedAt?: string;
  timeSpent: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'streak' | 'progress' | 'social' | 'mastery';
  unlockedAt?: string;
  progress?: number;
  target?: number;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userNickname: string;
  userAvatar?: string;
  language: Language;
  title: string;
  content: string;
  likes: number;
  comments: number;
  tags: string[];
  createdAt: string;
  liked?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userNickname: string;
  userAvatar?: string;
  content: string;
  createdAt: string;
}

export interface DailyProgress {
  date: string;
  minutes: number;
  wordsLearned: number;
  exercisesCompleted: number;
}
