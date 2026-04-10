import { useNavigate } from 'react-router-dom';
import { subjects } from '../data';
import { getProgress } from '../stores/progressStore';

export default function Subjects() {
  const navigate = useNavigate();
  const progress = getProgress();

  return (
    <div className="p-4">
      <h2 className="text-xl font-extrabold mb-1">Matières</h2>
      <p className="text-sm text-text-light mb-4">Classe de {progress.selectedGrade}</p>

      <div className="space-y-3">
        {subjects.map((subject) => (
          <button
            key={subject.id}
            onClick={() => navigate(`/subject/${subject.id}`)}
            className="w-full bg-white rounded-2xl p-4 border border-border flex items-center gap-4 hover:shadow-md transition-all active:scale-[0.98] text-left"
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: `${subject.color}20` }}
            >
              {subject.icon}
            </div>
            <div className="flex-1">
              <div className="font-bold text-base">{subject.name}</div>
              <div className="text-xs text-text-light">{subject.description}</div>
            </div>
            <div className="text-text-light text-lg">→</div>
          </button>
        ))}
      </div>

      <div className="h-20" />
    </div>
  );
}
