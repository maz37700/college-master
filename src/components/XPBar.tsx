interface XPBarProps {
  current: number;
  max: number;
  label?: string;
  color?: string;
  showText?: boolean;
}

export default function XPBar({ current, max, label, color = 'bg-primary', showText = true }: XPBarProps) {
  const pct = Math.min((current / max) * 100, 100);

  return (
    <div className="w-full">
      {label && <div className="text-xs font-bold text-text-light mb-1">{label}</div>}
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showText && (
        <div className="text-xs text-text-light mt-0.5 text-right">
          {current}/{max}
        </div>
      )}
    </div>
  );
}
