export interface User {
  id: number;
  email: string;
  username: string;
  xp: number;
  streak: number;
  avatar_color: string;
  unlocked_modules: number[];
  completed_lesson_ids: number[];
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface Lesson {
  id: number;
  module_id: number;
  order_index: number;
  title: string;
  lesson_type: 'code' | 'quiz';
  concept_intro: string;
  mascot_tip: string;
  prompt: string;
  starter_code: string;
  choices: string[];
  xp_reward: number;
  is_completed: boolean;
}

export interface ModuleItem {
  id: number;
  order_index: number;
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  difficulty: string;
  xp_reward: number;
  badge_title: string;
  theme_color: string;
  is_locked: boolean;
  lessons: Lesson[];
}

export interface CurriculumResponse {
  modules: ModuleItem[];
  total_xp_available: number;
}

export interface LessonSubmitResponse {
  correct: boolean;
  xp_earned: number;
  total_xp: number | null;
  mascot_feedback: string;
  stdout: string;
  error: string | null;
}

export interface CodeRunResponse {
  success: boolean;
  stdout: string;
  error: string | null;
}
