import { getProgress, getLevelInfo, BADGE_LIST } from '../stores/progressStore';
import { subjects, getChapters } from '../data';
import XPBar from '../components/XPBar';

export default function Progress() {
  const progress = getProgress();
  const levelInfo = getLevelInfo(progress.xp);

  return (
    <div className="p-4 space-y-5">
      <h2 className="text-xl font-extrabold">Ma progression</h2>

      {/* Overall stats */}
      <div className="bg-white rounded-2xl p-4 border border-border">
        <div className="grid grid-cols-4 gap-2 text-center">
          <div>
            <div className="text-xl font-extrabold text-primary">{levelInfo.level}</div>
            <div className="text-[10px] text-text-light">Niveau</div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-xp">{progress.xp}</div>
            <div className="text-[10px] text-text-light">XP</div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-streak">{progress.streak}</div>
            <div className="text-[10px] text-text-light">Streak</div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-secondary">{progress.unlockedBadges.length}</div>
            <div className="text-[10px] text-text-light">Badges</div>
          </div>
        </div>
      </div>

      {/* Level progress */}
      <div className="bg-white rounded-2xl p-4 border border-border">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
            {levelInfo.level}
          </div>
          <div className="font-bold text-sm">{levelInfo.name}</div>
        </div>
        <XPBar
          current={Math.round(levelInfo.progress * 100)}
          max={100}
          label={`${progress.xp} / ${levelInfo.xpForNext} XP`}
          color="bg-primary"
          showText={false}
        />
      </div>

      {/* Per-subject progress */}
      <div>
        <h3 className="font-extrabold text-base mb-3">Par matière</h3>
        <div className="space-y-2">
          {subjects.map((subject) => {
            const chapters = getChapters(subject.id, progress.selectedGrade);
            const totalItems = chapters.reduce((acc, ch) =>
              acc + ch.lessons.length + ch.quizzes.length + ch.exercises.length, 0);
            const completedItems = chapters.reduce((acc, ch) => {
              const l = ch.lessons.filter(l => progress.completedLessons.includes(l.id)).length;
              const q = ch.quizzes.filter(q => q.id in progress.completedQuizzes).length;
              const e = ch.exercises.filter(e => progress.completedExercises.includes(e.id)).length;
              return acc + l + q + e;
            }, 0);
            const pct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            return (
              <div key={subject.id} className="bg-white rounded-xl p-3 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{subject.icon}</span>
                  <span className="font-bold text-sm flex-1">{subject.name}</span>
                  <span className="text-xs text-text-light">{pct}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, backgroundColor: subject.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges */}
      <div>
        <h3 className="font-extrabold text-base mb-3">Badges</h3>
        <div className="grid grid-cols-3 gap-2">
          {BADGE_LIST.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`bg-white rounded-xl p-3 border text-center transition-all ${
                  unlocked ? 'border-xp shadow-sm' : 'border-border opacity-50'
                }`}
              >
                <div className="text-2xl mb-1">{unlocked ? badge.icon : '🔒'}</div>
                <div className="text-[10px] font-bold leading-tight">{badge.name}</div>
                <div className="text-[9px] text-text-light mt-0.5">{badge.description}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="h-20" />
    </div>
  );
}
