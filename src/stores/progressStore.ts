import type { UserProgress, GradeLevel } from '../types';

const STORAGE_KEY = 'college-master-progress';

const LEVELS = [
  { name: 'Débutant', minXp: 0 },
  { name: 'Apprenti', minXp: 100 },
  { name: 'Explorateur', minXp: 500 },
  { name: 'Expert', minXp: 1500 },
  { name: 'Maître', minXp: 5000 },
];

export function getLevelInfo(xp: number) {
  let level = 0;
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXp) {
      level = i;
      break;
    }
  }
  const current = LEVELS[level];
  const next = LEVELS[level + 1];
  return {
    level: level + 1,
    name: current.name,
    currentXp: xp,
    xpForNext: next ? next.minXp : current.minXp,
    progress: next ? (xp - current.minXp) / (next.minXp - current.minXp) : 1,
  };
}

const defaultProgress: UserProgress = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: '',
  dailyXp: 0,
  dailyGoal: 50,
  completedLessons: [],
  completedQuizzes: {},
  completedExercises: [],
  unlockedBadges: [],
  selectedGrade: '5e',
  totalQuizzes: 0,
  totalLessons: 0,
};

export function getProgress(): UserProgress {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return { ...defaultProgress };
    const parsed = JSON.parse(data) as UserProgress;
    const today = new Date().toISOString().split('T')[0];
    if (parsed.lastActiveDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (parsed.lastActiveDate === yesterdayStr) {
        parsed.streak += 1;
      } else if (parsed.lastActiveDate !== today) {
        parsed.streak = parsed.dailyXp > 0 ? 1 : 0;
      }
      parsed.dailyXp = 0;
      parsed.lastActiveDate = today;
      saveProgress(parsed);
    }
    return parsed;
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(progress: UserProgress): void {
  const levelInfo = getLevelInfo(progress.xp);
  progress.level = levelInfo.level;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function addXp(amount: number): UserProgress {
  const progress = getProgress();
  progress.xp += amount;
  progress.dailyXp += amount;
  const today = new Date().toISOString().split('T')[0];
  progress.lastActiveDate = today;
  if (progress.streak === 0) progress.streak = 1;
  saveProgress(progress);
  return progress;
}

export function completeLesson(lessonId: string, xpReward: number): UserProgress {
  const progress = getProgress();
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
    progress.totalLessons += 1;
    progress.xp += xpReward;
    progress.dailyXp += xpReward;
    const today = new Date().toISOString().split('T')[0];
    progress.lastActiveDate = today;
    if (progress.streak === 0) progress.streak = 1;
    checkBadges(progress);
    saveProgress(progress);
  }
  return progress;
}

export function completeQuiz(quizId: string, score: number, xpReward: number): UserProgress {
  const progress = getProgress();
  const prevScore = progress.completedQuizzes[quizId] || 0;
  if (score > prevScore) {
    progress.completedQuizzes[quizId] = score;
  }
  if (!prevScore) {
    progress.totalQuizzes += 1;
  }
  const earned = Math.round((xpReward * score) / 100);
  progress.xp += earned;
  progress.dailyXp += earned;
  const today = new Date().toISOString().split('T')[0];
  progress.lastActiveDate = today;
  if (progress.streak === 0) progress.streak = 1;
  checkBadges(progress);
  saveProgress(progress);
  return progress;
}

export function completeExercise(exerciseId: string, xpReward: number): UserProgress {
  const progress = getProgress();
  if (!progress.completedExercises.includes(exerciseId)) {
    progress.completedExercises.push(exerciseId);
    progress.xp += xpReward;
    progress.dailyXp += xpReward;
    const today = new Date().toISOString().split('T')[0];
    progress.lastActiveDate = today;
    if (progress.streak === 0) progress.streak = 1;
    checkBadges(progress);
    saveProgress(progress);
  }
  return progress;
}

export function setGrade(grade: GradeLevel): UserProgress {
  const progress = getProgress();
  progress.selectedGrade = grade;
  saveProgress(progress);
  return progress;
}

function checkBadges(progress: UserProgress) {
  const badges: string[] = [];
  if (progress.totalQuizzes >= 1 && !progress.unlockedBadges.includes('first-quiz')) {
    badges.push('first-quiz');
  }
  if (progress.totalLessons >= 1 && !progress.unlockedBadges.includes('first-lesson')) {
    badges.push('first-lesson');
  }
  if (progress.streak >= 7 && !progress.unlockedBadges.includes('week-streak')) {
    badges.push('week-streak');
  }
  if (progress.streak >= 30 && !progress.unlockedBadges.includes('month-streak')) {
    badges.push('month-streak');
  }
  if (progress.xp >= 100 && !progress.unlockedBadges.includes('xp-100')) {
    badges.push('xp-100');
  }
  if (progress.xp >= 500 && !progress.unlockedBadges.includes('xp-500')) {
    badges.push('xp-500');
  }
  if (progress.xp >= 1000 && !progress.unlockedBadges.includes('xp-1000')) {
    badges.push('xp-1000');
  }
  if (progress.totalQuizzes >= 10 && !progress.unlockedBadges.includes('quiz-master')) {
    badges.push('quiz-master');
  }
  if (Object.values(progress.completedQuizzes).some(s => s === 100) && !progress.unlockedBadges.includes('perfect-score')) {
    badges.push('perfect-score');
  }
  progress.unlockedBadges = [...progress.unlockedBadges, ...badges];
}

export function resetProgress(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export const BADGE_LIST = [
  { id: 'first-quiz', name: 'Premier Quiz', description: 'Termine ton premier quiz', icon: '🎯' },
  { id: 'first-lesson', name: 'Première Leçon', description: 'Termine ta première leçon', icon: '📖' },
  { id: 'week-streak', name: 'Semaine en feu', description: '7 jours consécutifs', icon: '🔥' },
  { id: 'month-streak', name: 'Un mois !', description: '30 jours consécutifs', icon: '⭐' },
  { id: 'xp-100', name: 'Centurion', description: 'Atteins 100 XP', icon: '💯' },
  { id: 'xp-500', name: 'Demi-millier', description: 'Atteins 500 XP', icon: '🏅' },
  { id: 'xp-1000', name: 'Millionnaire XP', description: 'Atteins 1000 XP', icon: '🏆' },
  { id: 'quiz-master', name: 'Maître des Quiz', description: 'Complète 10 quiz', icon: '🧠' },
  { id: 'perfect-score', name: 'Score parfait', description: 'Obtiens 100% à un quiz', icon: '💎' },
];
