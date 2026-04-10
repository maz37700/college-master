export type GradeLevel = '5e' | '4e' | '3e';

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Chapter {
  id: string;
  subjectId: string;
  grade: GradeLevel;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  quizzes: Quiz[];
  exercises: Exercise[];
}

export interface Lesson {
  id: string;
  title: string;
  content: LessonSection[];
  xpReward: number;
}

export interface LessonSection {
  type: 'text' | 'keypoint' | 'example' | 'definition' | 'warning';
  title?: string;
  content: string;
}

export interface Quiz {
  id: string;
  title: string;
  questions: QuizQuestion[];
  xpReward: number;
  timeLimit?: number; // in seconds, for evaluations
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Exercise {
  id: string;
  title: string;
  type: 'fill-blank' | 'true-false' | 'matching' | 'ordering';
  xpReward: number;
  items: ExerciseItem[];
}

export interface FillBlankItem {
  type: 'fill-blank';
  sentence: string; // use {{blank}} for blanks
  answer: string;
}

export interface TrueFalseItem {
  type: 'true-false';
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface MatchingItem {
  type: 'matching';
  pairs: { left: string; right: string }[];
}

export interface OrderingItem {
  type: 'ordering';
  items: string[];
  correctOrder: number[];
}

export type ExerciseItem = FillBlankItem | TrueFalseItem | MatchingItem | OrderingItem;

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: string;
}

export interface UserProgress {
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  dailyXp: number;
  dailyGoal: number;
  completedLessons: string[];
  completedQuizzes: Record<string, number>; // quizId -> best score %
  completedExercises: string[];
  unlockedBadges: string[];
  selectedGrade: GradeLevel;
  totalQuizzes: number;
  totalLessons: number;
}
