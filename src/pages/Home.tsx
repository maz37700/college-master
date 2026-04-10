import { useNavigate } from 'react-router-dom';
import { getProgress, getLevelInfo, setGrade } from '../stores/progressStore';
import XPBar from '../components/XPBar';

export default function Home() {
  const navigate = useNavigate();
  const progress = getProgress();
  const levelInfo = getLevelInfo(progress.xp);

  return (
    <div className="p-4 space-y-5">
      {/* Welcome */}
      <div>
        <h2 className="text-2xl font-extrabold">Salut ! 👋</h2>
        <p className="text-text-light text-sm">Prêt à apprendre ?</p>
      </div>

      {/* Level card */}
      <div className="bg-white rounded-2xl p-4 border border-border shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-lg font-extrabold">
            {levelInfo.level}
          </div>
          <div>
            <div className="font-extrabold text-base">{levelInfo.name}</div>
            <div className="text-xs text-text-light">⚡ {progress.xp} XP</div>
          </div>
        </div>
        <XPBar
          current={progress.xp - (levelInfo.xpForNext === levelInfo.currentXp ? 0 : (levelInfo.level > 1 ? [0, 0, 100, 500, 1500, 5000][levelInfo.level - 1] : 0))}
          max={levelInfo.xpForNext - (levelInfo.level > 1 ? [0, 0, 100, 500, 1500, 5000][levelInfo.level - 1] : 0) || 100}
          color="bg-primary"
          showText={false}
        />
        <div className="text-xs text-text-light mt-1 text-right">
          {levelInfo.xpForNext > progress.xp ? `${levelInfo.xpForNext - progress.xp} XP pour le niveau suivant` : 'Niveau max atteint !'}
        </div>
      </div>

      {/* Daily goal */}
      <div className="bg-accent/10 rounded-2xl p-4 border border-accent/20">
        <div className="flex justify-between items-center mb-2">
          <span className="font-bold text-sm">Objectif du jour</span>
          <span className="text-sm font-bold text-accent">{progress.dailyXp}/{progress.dailyGoal} XP</span>
        </div>
        <XPBar
          current={progress.dailyXp}
          max={progress.dailyGoal}
          color="bg-accent"
          showText={false}
        />
      </div>

      {/* Streak */}
      {progress.streak > 0 && (
        <div className="bg-streak/10 rounded-2xl p-4 border border-streak/20 flex items-center gap-3">
          <span className="text-3xl">🔥</span>
          <div>
            <div className="font-extrabold">{progress.streak} jour{progress.streak > 1 ? 's' : ''} consécutif{progress.streak > 1 ? 's' : ''}</div>
            <div className="text-xs text-text-light">Continue comme ça !</div>
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div>
        <h3 className="font-extrabold text-base mb-3">Commencer à réviser</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/subjects')}
            className="bg-primary text-white rounded-2xl p-5 text-center font-bold text-base hover:bg-primary-dark transition-colors active:scale-95 shadow-md"
          >
            <div className="text-3xl mb-2">📚</div>
            Matières
          </button>
          <button
            onClick={() => navigate('/progress')}
            className="bg-secondary text-white rounded-2xl p-5 text-center font-bold text-base hover:bg-secondary-dark transition-colors active:scale-95 shadow-md"
          >
            <div className="text-3xl mb-2">📊</div>
            Progrès
          </button>
        </div>
      </div>

      {/* Stats */}
      <div>
        <h3 className="font-extrabold text-base mb-3">Tes statistiques</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 border border-border text-center">
            <div className="text-2xl mb-1">✅</div>
            <div className="text-xl font-extrabold">{progress.totalQuizzes}</div>
            <div className="text-xs text-text-light">Quiz</div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-border text-center">
            <div className="text-2xl mb-1">📖</div>
            <div className="text-xl font-extrabold">{progress.totalLessons}</div>
            <div className="text-xs text-text-light">Leçons</div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-border text-center">
            <div className="text-2xl mb-1">🏅</div>
            <div className="text-xl font-extrabold">{progress.unlockedBadges.length}</div>
            <div className="text-xs text-text-light">Badges</div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-border text-center">
            <div className="text-2xl mb-1">⚡</div>
            <div className="text-xl font-extrabold">{progress.xp}</div>
            <div className="text-xs text-text-light">XP total</div>
          </div>
        </div>
      </div>

      {/* Grade selector */}
      <div className="bg-white rounded-2xl p-4 border border-border">
        <h3 className="font-bold text-sm mb-3">Ton niveau</h3>
        <div className="flex gap-2">
          {(['5e', '4e', '3e'] as const).map((grade) => (
            <button
              key={grade}
              onClick={() => {
                setGrade(grade);
                window.location.reload();
              }}
              className={`flex-1 py-2 rounded-xl font-bold text-sm transition-all ${
                progress.selectedGrade === grade
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-100 text-text hover:bg-gray-200'
              }`}
            >
              {grade}
            </button>
          ))}
        </div>
      </div>

      <div className="h-20" />
    </div>
  );
}
