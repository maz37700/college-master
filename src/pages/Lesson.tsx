import { useParams, useNavigate } from 'react-router-dom';
import { getChapter } from '../data';
import { completeLesson, getProgress } from '../stores/progressStore';
import { useState } from 'react';

export default function Lesson() {
  const { chapterId, lessonId } = useParams<{ chapterId: string; lessonId: string }>();
  const navigate = useNavigate();
  const chapter = chapterId ? getChapter(chapterId) : undefined;
  const lesson = chapter?.lessons.find(l => l.id === lessonId);
  const progress = getProgress();
  const [completed, setCompleted] = useState(lessonId ? progress.completedLessons.includes(lessonId) : false);
  const [showComplete, setShowComplete] = useState(false);

  if (!chapter || !lesson) {
    return <div className="p-4 text-center text-text-light">Leçon non trouvée</div>;
  }

  const handleComplete = () => {
    if (!completed && lessonId) {
      completeLesson(lessonId, lesson.xpReward);
      setCompleted(true);
      setShowComplete(true);
    }
  };

  const sectionStyle = (type: string) => {
    switch (type) {
      case 'definition': return 'bg-secondary/10 border-l-4 border-secondary';
      case 'keypoint': return 'bg-primary/10 border-l-4 border-primary';
      case 'example': return 'bg-accent/10 border-l-4 border-accent';
      case 'warning': return 'bg-danger/10 border-l-4 border-danger';
      default: return 'bg-white';
    }
  };

  const sectionIcon = (type: string) => {
    switch (type) {
      case 'definition': return '📘';
      case 'keypoint': return '💡';
      case 'example': return '✏️';
      case 'warning': return '⚠️';
      default: return '';
    }
  };

  if (showComplete) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-extrabold mb-2">Leçon terminée !</h2>
        <p className="text-xp font-bold text-lg mb-6">+{lesson.xpReward} XP</p>
        <button
          onClick={() => navigate(-1)}
          className="bg-primary text-white font-bold py-3 px-8 rounded-2xl hover:bg-primary-dark transition-colors active:scale-95"
        >
          Continuer
        </button>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-lg font-extrabold mb-4">{lesson.title}</h2>

      <div className="space-y-4">
        {lesson.content.map((section, idx) => (
          <div key={idx} className={`rounded-xl p-4 ${sectionStyle(section.type)}`}>
            {section.title && (
              <div className="font-bold text-sm mb-2 flex items-center gap-2">
                <span>{sectionIcon(section.type)}</span>
                {section.title}
              </div>
            )}
            <div className="text-sm whitespace-pre-line leading-relaxed">
              {section.content}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 mb-24">
        <button
          onClick={handleComplete}
          disabled={completed}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all active:scale-95 ${
            completed
              ? 'bg-gray-200 text-text-light'
              : 'bg-primary text-white hover:bg-primary-dark shadow-lg'
          }`}
        >
          {completed ? '✅ Déjà terminée' : `Terminer la leçon (+${lesson.xpReward} XP)`}
        </button>
      </div>
    </div>
  );
}
