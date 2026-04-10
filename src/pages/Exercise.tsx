import { useParams, useNavigate } from 'react-router-dom';
import { getChapter } from '../data';
import { completeExercise, getProgress } from '../stores/progressStore';
import { useState } from 'react';
import type { FillBlankItem, TrueFalseItem } from '../types';

export default function Exercise() {
  const { chapterId, exerciseId } = useParams<{ chapterId: string; exerciseId: string }>();
  const navigate = useNavigate();
  const chapter = chapterId ? getChapter(chapterId) : undefined;
  const exercise = chapter?.exercises.find(e => e.id === exerciseId);
  const progress = getProgress();

  const [currentItem, setCurrentItem] = useState(0);
  const [answers, setAnswers] = useState<(string | boolean | null)[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [itemResult, setItemResult] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  if (!chapter || !exercise) {
    return <div className="p-4 text-center text-text-light">Exercice non trouvé</div>;
  }

  const item = exercise.items[currentItem];
  const totalItems = exercise.items.length;

  const handleTrueFalse = (answer: boolean) => {
    if (showResult) return;
    const tf = item as TrueFalseItem;
    const correct = answer === tf.isTrue;
    setAnswers([...answers, answer]);
    setItemResult(correct);
    setShowResult(true);
    if (correct) setCorrectCount(c => c + 1);
  };

  const handleFillBlank = () => {
    if (showResult) return;
    const fb = item as FillBlankItem;
    const correct = inputValue.trim().toLowerCase() === fb.answer.toLowerCase();
    setAnswers([...answers, inputValue]);
    setItemResult(correct);
    setShowResult(true);
    if (correct) setCorrectCount(c => c + 1);
  };

  const handleNext = () => {
    if (currentItem < totalItems - 1) {
      setCurrentItem(c => c + 1);
      setShowResult(false);
      setItemResult(null);
      setInputValue('');
    } else {
      if (exerciseId) {
        completeExercise(exerciseId, exercise.xpReward);
      }
      setFinished(true);
    }
  };

  if (finished) {
    const alreadyDone = exerciseId ? progress.completedExercises.includes(exerciseId) : false;
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-extrabold mb-2">Exercice terminé !</h2>
        <p className="text-lg mb-1">{correctCount}/{totalItems} correct{correctCount > 1 ? 's' : ''}</p>
        {!alreadyDone && <p className="text-xp font-bold text-lg mb-6">+{exercise.xpReward} XP</p>}
        <button
          onClick={() => navigate(-1)}
          className="bg-primary text-white font-bold py-3 px-8 rounded-2xl hover:bg-primary-dark transition-colors"
        >
          Continuer
        </button>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-text-light mb-1">
          <span>{currentItem + 1}/{totalItems}</span>
          <span>{exercise.title}</span>
        </div>
        <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-all duration-300"
            style={{ width: `${((currentItem + (showResult ? 1 : 0)) / totalItems) * 100}%` }}
          />
        </div>
      </div>

      {/* True/False */}
      {item.type === 'true-false' && (
        <div>
          <div className="bg-white rounded-2xl p-5 border border-border mb-4">
            <h3 className="font-bold text-base leading-snug">{(item as TrueFalseItem).statement}</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleTrueFalse(true)}
              disabled={showResult}
              className={`p-4 rounded-2xl border-2 font-bold text-lg transition-all ${
                showResult && (item as TrueFalseItem).isTrue
                  ? 'bg-success/10 border-success text-success'
                  : showResult
                    ? 'bg-gray-50 border-gray-200 text-text-light'
                    : 'bg-white border-border hover:border-success hover:bg-success/5'
              }`}
            >
              ✅ Vrai
            </button>
            <button
              onClick={() => handleTrueFalse(false)}
              disabled={showResult}
              className={`p-4 rounded-2xl border-2 font-bold text-lg transition-all ${
                showResult && !(item as TrueFalseItem).isTrue
                  ? 'bg-success/10 border-success text-success'
                  : showResult
                    ? 'bg-gray-50 border-gray-200 text-text-light'
                    : 'bg-white border-border hover:border-danger hover:bg-danger/5'
              }`}
            >
              ❌ Faux
            </button>
          </div>
          {showResult && (
            <div className={`mt-4 p-4 rounded-2xl ${itemResult ? 'bg-success/10 border border-success/30' : 'bg-danger/10 border border-danger/30'}`}>
              <div className="font-bold text-sm mb-1">
                {itemResult ? '✅ Correct !' : '❌ Incorrect'}
              </div>
              <p className="text-sm">{(item as TrueFalseItem).explanation}</p>
            </div>
          )}
        </div>
      )}

      {/* Fill in the blank */}
      {item.type === 'fill-blank' && (
        <div>
          <div className="bg-white rounded-2xl p-5 border border-border mb-4">
            <h3 className="font-bold text-base leading-snug">
              {(item as FillBlankItem).sentence.replace('{{blank}}', '______')}
            </h3>
          </div>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !showResult && handleFillBlank()}
              disabled={showResult}
              placeholder="Ta réponse..."
              className="flex-1 p-4 rounded-2xl border-2 border-border font-medium text-sm focus:outline-none focus:border-primary"
            />
            {!showResult && (
              <button
                onClick={handleFillBlank}
                disabled={!inputValue.trim()}
                className="bg-primary text-white font-bold px-6 rounded-2xl hover:bg-primary-dark transition-colors disabled:opacity-50"
              >
                OK
              </button>
            )}
          </div>
          {showResult && (
            <div className={`p-4 rounded-2xl ${itemResult ? 'bg-success/10 border border-success/30' : 'bg-danger/10 border border-danger/30'}`}>
              <div className="font-bold text-sm mb-1">
                {itemResult ? '✅ Correct !' : `❌ La bonne réponse était : ${(item as FillBlankItem).answer}`}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Next button */}
      {showResult && (
        <button
          onClick={handleNext}
          className="w-full mt-4 bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary-dark transition-colors active:scale-95 shadow-lg"
        >
          {currentItem < totalItems - 1 ? 'Suivant' : 'Terminer'}
        </button>
      )}

      <div className="h-20" />
    </div>
  );
}
