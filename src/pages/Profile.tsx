import { getProgress, getLevelInfo, resetProgress, setGrade, saveProgress, BADGE_LIST } from '../stores/progressStore';
import { useState } from 'react';

export default function Profile() {
  const progress = getProgress();
  const levelInfo = getLevelInfo(progress.xp);
  const [showReset, setShowReset] = useState(false);

  const handleReset = () => {
    resetProgress();
    window.location.reload();
  };

  return (
    <div className="p-4 space-y-5">
      <h2 className="text-xl font-extrabold">Mon profil</h2>

      {/* Avatar & Level */}
      <div className="bg-white rounded-2xl p-6 border border-border text-center">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-4xl mx-auto mb-3">
          🎓
        </div>
        <div className="text-lg font-extrabold">{levelInfo.name}</div>
        <div className="text-sm text-text-light">Niveau {levelInfo.level}</div>
        <div className="text-sm text-xp font-bold mt-1">⚡ {progress.xp} XP</div>
      </div>

      {/* Stats */}
      <div className="bg-white rounded-2xl p-4 border border-border">
        <h3 className="font-bold text-sm mb-3">Statistiques</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm">🔥 Série actuelle</span>
            <span className="font-bold text-sm">{progress.streak} jour{progress.streak > 1 ? 's' : ''}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">📖 Leçons terminées</span>
            <span className="font-bold text-sm">{progress.totalLessons}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">✅ Quiz complétés</span>
            <span className="font-bold text-sm">{progress.totalQuizzes}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">✏️ Exercices faits</span>
            <span className="font-bold text-sm">{progress.completedExercises.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">🏅 Badges</span>
            <span className="font-bold text-sm">{progress.unlockedBadges.length}/{BADGE_LIST.length}</span>
          </div>
        </div>
      </div>

      {/* Grade */}
      <div className="bg-white rounded-2xl p-4 border border-border">
        <h3 className="font-bold text-sm mb-3">Classe sélectionnée</h3>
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

      {/* Daily goal */}
      <div className="bg-white rounded-2xl p-4 border border-border">
        <h3 className="font-bold text-sm mb-3">Objectif quotidien : {progress.dailyGoal} XP</h3>
        <div className="flex gap-2">
          {[30, 50, 100].map((goal) => (
            <button
              key={goal}
              onClick={() => {
                const p = { ...progress, dailyGoal: goal };
                saveProgress(p);
                window.location.reload();
              }}
              className={`flex-1 py-2 rounded-xl font-bold text-sm transition-all ${
                progress.dailyGoal === goal
                  ? 'bg-accent text-white shadow-md'
                  : 'bg-gray-100 text-text hover:bg-gray-200'
              }`}
            >
              {goal} XP
            </button>
          ))}
        </div>
      </div>

      {/* Reset */}
      <div className="bg-white rounded-2xl p-4 border border-border">
        {!showReset ? (
          <button
            onClick={() => setShowReset(true)}
            className="w-full text-danger font-bold text-sm py-2"
          >
            Réinitialiser ma progression
          </button>
        ) : (
          <div className="text-center">
            <p className="text-sm mb-3 text-danger font-bold">Es-tu sûr ? Toute ta progression sera perdue.</p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowReset(false)}
                className="flex-1 py-2 rounded-xl bg-gray-100 font-bold text-sm"
              >
                Annuler
              </button>
              <button
                onClick={handleReset}
                className="flex-1 py-2 rounded-xl bg-danger text-white font-bold text-sm"
              >
                Confirmer
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="h-20" />
    </div>
  );
}
