import { useNavigate, useLocation } from 'react-router-dom';
import { getProgress, getLevelInfo } from '../stores/progressStore';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const progress = getProgress();
  const levelInfo = getLevelInfo(progress.xp);
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 bg-white border-b border-border z-40 px-4 py-3">
      <div className="max-w-lg mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          {!isHome && (
            <button
              onClick={() => navigate(-1)}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-lg"
            >
              ←
            </button>
          )}
          <h1
            className="text-lg font-extrabold text-primary cursor-pointer"
            onClick={() => navigate('/')}
          >
            College Master
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-streak font-bold text-sm">
            🔥 {progress.streak}
          </div>
          <div className="flex items-center gap-1 text-xp font-bold text-sm">
            ⚡ {progress.xp} XP
          </div>
          <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
            {levelInfo.level}
          </div>
        </div>
      </div>
    </header>
  );
}
