export type TabType = 'beranda' | 'materi' | 'soal' | 'ar' | 'video';

export interface SubjectModule {
  id: string;
  title: string;
  duration: string;
  summary: string;
  content: string;
}

export interface Subject {
  id: string;
  title: string;
  icon: string;
  description: string;
  level: string;
  modulesCount: number;
  modules: SubjectModule[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  colorClass: string;
  badgeColorClass: string;
  questions: QuizQuestion[];
}

export interface ARModel {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string;
  imageSrc: string;
  badge: string;
  cols: 'large' | 'small' | 'medium';
  annotations: { label: string; x: number; y: number; desc: string }[];
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  instructor: string;
  duration: string;
  views: string;
  imageSrc: string;
  videoUrl: string;
  isFeatured?: boolean;
  description: string;
  transcript?: { time: string; text: string }[];
}

export interface UserProfile {
  isLoggedIn: boolean;
  name: string;
  email: string;
  points: number;
  completedQuizzes: string[];
  savedItems: string[];
}
