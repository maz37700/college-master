import { useParams, useNavigate } from 'react-router-dom';
import { getChapters, subjects } from '../data';
import { getProgress } from '../stores/progressStore';

export default function SubjectDetail() {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
  const progress = getProgress();
  const subject = subjects.find(s => s.id === subjectId);
  const chapters = subjectId ? getChapters(subjectId, progress.selectedGrade) : [];

  if (!subject) {
    return (
      <div className="p-4 text-center">
        <p className="text-text-light">Matière non trouvée</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Subject header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl"
          style={{ backgroundColor: `${subject.color}20` }}
        >
          {subject.icon}
        </div>
        <div>
          <h2 className="text-xl font-extrabold">{subject.name}</h2>
          <p className="text-sm text-text-light">Classe de {progress.selectedGrade}</p>
        </div>
      </div>

      {chapters.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 border border-border text-center">
          <div className="text-4xl mb-3">🚧</div>
          <p className="font-bold mb-1">Contenu en préparation</p>
          <p className="text-sm text-text-light">
            Les cours de {subject.name} en {progress.selectedGrade} arrivent bientôt !
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {chapters.map((chapter, idx) => {
            const lessonsComplete = chapter.lessons.filter(l => progress.completedLessons.includes(l.id)).length;
            const quizzesComplete = chapter.quizzes.filter(q => q.id in progress.completedQuizzes).length;
            const totalItems = chapter.lessons.length + chapter.quizzes.length + chapter.exercises.length;
            const completedItems = lessonsComplete + quizzesComplete +
              chapter.exercises.filter(e => progress.completedExercises.includes(e.id)).length;
            const pct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            return (
              <div
                key={chapter.id}
                className="bg-white rounded-2xl border border-border overflow-hidden"
              >
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: subject.color }}
                    >
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-sm">{chapter.title}</div>
                      <div className="text-xs text-text-light">{chapter.description}</div>
                    </div>
                    {pct === 100 && <span className="text-xl">✅</span>}
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: subject.color }}
                    />
                  </div>

                  {/* Activities */}
                  <div className="space-y-2">
                    {chapter.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => navigate(`/lesson/${chapter.id}/${lesson.id}`)}
                        className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors text-left"
                      >
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${
                          progress.completedLessons.includes(lesson.id)
                            ? 'bg-success text-white'
                            : 'bg-gray-100 text-text-light'
                        }`}>
                          {progress.completedLessons.includes(lesson.id) ? '✓' : '📖'}
                        </div>
                        <div className="flex-1 text-sm font-medium">{lesson.title}</div>
                        <div className="text-xs text-xp font-bold">+{lesson.xpReward} XP</div>
                      </button>
                    ))}
                    {chapter.quizzes.map((quiz) => (
                      <button
                        key={quiz.id}
                        onClick={() => navigate(`/quiz/${chapter.id}/${quiz.id}`)}
                        className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors text-left"
                      >
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${
                          quiz.id in progress.completedQuizzes
                            ? 'bg-success text-white'
                            : 'bg-gray-100 text-text-light'
                        }`}>
                          {quiz.id in progress.completedQuizzes ? '✓' : '🎯'}
                        </div>
                        <div className="flex-1 text-sm font-medium">{quiz.title}</div>
                        <div className="text-xs text-xp font-bold">+{quiz.xpReward} XP</div>
                      </button>
                    ))}
                    {chapter.exercises.map((exercise) => (
                      <button
                        key={exercise.id}
                        onClick={() => navigate(`/exercise/${chapter.id}/${exercise.id}`)}
                        className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors text-left"
                      >
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${
                          progress.completedExercises.includes(exercise.id)
                            ? 'bg-success text-white'
                            : 'bg-gray-100 text-text-light'
                        }`}>
                          {progress.completedExercises.includes(exercise.id) ? '✓' : '✏️'}
                        </div>
                        <div className="flex-1 text-sm font-medium">{exercise.title}</div>
                        <div className="text-xs text-xp font-bold">+{exercise.xpReward} XP</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="h-20" />
    </div>
  );
}
