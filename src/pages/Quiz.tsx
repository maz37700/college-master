import { useParams, useNavigate } from 'react-router-dom';
import { getChapter } from '../data';
import { completeQuiz } from '../stores/progressStore';
import { useState } from 'react';

export default function Quiz() {
  const { chapterId, quizId } = useParams<{ chapterId: string; quizId: string }>();
  const navigate = useNavigate();
  const chapter = chapterId ? getChapter(chapterId) : undefined;
  const quiz = chapter?.quizzes.find(q => q.id === quizId);

  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!chapter || !quiz) {
    return <div className="p-4 text-center text-text-light">Quiz non trouvé</div>;
  }

  const question = quiz.questions[currentQ];
  const totalQ = quiz.questions.length;
  const progress = ((currentQ + (finished ? 1 : 0)) / totalQ) * 100;

  const handleSelect = (idx: number) => {
    if (showExplanation) return;
    setSelected(idx);
    setShowExplanation(true);
    if (idx === question.correctAnswer) {
      setCorrectCount(c => c + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < totalQ - 1) {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      const finalCorrect = selected === question.correctAnswer ? correctCount : correctCount;
      const score = Math.round((finalCorrect / totalQ) * 100);
      if (quizId) {
        completeQuiz(quizId, score, quiz.xpReward);
      }
      setFinished(true);
    }
  };

  if (finished) {
    const score = Math.round((correctCount / totalQ) * 100);
    const earnedXp = Math.round((quiz.xpReward * score) / 100);
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="text-6xl mb-4">{score >= 80 ? '🏆' : score >= 50 ? '👍' : '💪'}</div>
        <h2 className="text-2xl font-extrabold mb-2">Quiz terminé !</h2>
        <p className="text-lg mb-1">
          {correctCount}/{totalQ} bonnes réponses
        </p>
        <p className="text-3xl font-extrabold mb-2" style={{ color: score >= 80 ? '#58cc02' : score >= 50 ? '#ff9600' : '#ff4b4b' }}>
          {score}%
        </p>
        <p className="text-xp font-bold text-lg mb-6">+{earnedXp} XP</p>
        <div className="flex gap-3">
          <button
            onClick={() => {
              setCurrentQ(0);
              setSelected(null);
              setShowExplanation(false);
              setCorrectCount(0);
              setFinished(false);
            }}
            className="bg-gray-100 text-text font-bold py-3 px-6 rounded-2xl hover:bg-gray-200 transition-colors"
          >
            Recommencer
          </button>
          <button
            onClick={() => navigate(-1)}
            className="bg-primary text-white font-bold py-3 px-6 rounded-2xl hover:bg-primary-dark transition-colors"
          >
            Continuer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-text-light mb-1">
          <span>Question {currentQ + 1}/{totalQ}</span>
          <span>{quiz.title}</span>
        </div>
        <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl p-5 border border-border mb-4">
        <h3 className="font-bold text-base leading-snug">{question.question}</h3>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, idx) => {
          let btnClass = 'bg-white border-border hover:border-primary hover:bg-primary/5';
          if (showExplanation) {
            if (idx === question.correctAnswer) {
              btnClass = 'bg-success/10 border-success text-success';
            } else if (idx === selected && idx !== question.correctAnswer) {
              btnClass = 'bg-danger/10 border-danger text-danger';
            } else {
              btnClass = 'bg-gray-50 border-gray-200 text-text-light';
            }
          } else if (idx === selected) {
            btnClass = 'bg-primary/10 border-primary';
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={showExplanation}
              className={`w-full p-4 rounded-2xl border-2 text-left font-medium text-sm transition-all ${btnClass}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  showExplanation && idx === question.correctAnswer
                    ? 'bg-success text-white'
                    : showExplanation && idx === selected && idx !== question.correctAnswer
                      ? 'bg-danger text-white'
                      : 'bg-gray-100 text-text'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span>{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div className={`mt-4 p-4 rounded-2xl ${
          selected === question.correctAnswer ? 'bg-success/10 border border-success/30' : 'bg-danger/10 border border-danger/30'
        }`}>
          <div className="font-bold text-sm mb-1">
            {selected === question.correctAnswer ? '✅ Bonne réponse !' : '❌ Mauvaise réponse'}
          </div>
          <p className="text-sm">{question.explanation}</p>
        </div>
      )}

      {/* Next button */}
      {showExplanation && (
        <button
          onClick={handleNext}
          className="w-full mt-4 mb-24 bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary-dark transition-colors active:scale-95 shadow-lg"
        >
          {currentQ < totalQ - 1 ? 'Question suivante' : 'Voir les résultats'}
        </button>
      )}

      <div className="h-20" />
    </div>
  );
}
