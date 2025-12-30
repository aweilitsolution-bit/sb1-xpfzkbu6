import { useTheme, themeConfig } from '../context/ThemeContext';

interface SpeedometerProps {
  speed: number;
}

export function Speedometer({ speed }: SpeedometerProps) {
  const { theme } = useTheme();
  const config = themeConfig[theme];
  const speedKmh = speed * 3.6;
  const maxSpeed = 200;
  const percentage = Math.min((speedKmh / maxSpeed) * 100, 100);
  const angle = (percentage / 100) * 180 - 90;

  const backgroundStroke = theme === 'standard' ? '#374151' : theme === 'night-mono' ? '#475569' : '#404040';
  const needleColor = theme === 'standard' ? 'white' : theme === 'night-mono' ? '#cbd5e1' : '#d5d5d5';

  return (
    <div className={`absolute top-6 right-6 ${config.background} backdrop-blur-sm rounded-lg p-4 ${config.text} shadow-lg`}>
      <h3 className={`text-xs font-semibold mb-3 ${config.textSecondary} uppercase tracking-wider text-center`}>
        Speed
      </h3>
      <div className="relative w-32 h-20">
        <svg className="w-full h-full" viewBox="0 0 100 60">
          <path
            d="M 10 55 A 40 40 0 0 1 90 55"
            fill="none"
            stroke={backgroundStroke}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 10 55 A 40 40 0 0 1 90 55"
            fill="none"
            stroke="url(#speedGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 1.26} 126`}
          />
          <defs>
            <linearGradient id="speedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={theme === 'standard' ? '#10b981' : '#6b7280'} />
              <stop offset="50%" stopColor={theme === 'standard' ? '#f59e0b' : '#9ca3af'} />
              <stop offset="100%" stopColor={theme === 'standard' ? '#ef4444' : '#d1d5db'} />
            </linearGradient>
          </defs>
          <line
            x1="50"
            y1="55"
            x2="50"
            y2="25"
            stroke={needleColor}
            strokeWidth="2"
            strokeLinecap="round"
            transform={`rotate(${angle} 50 55)`}
          />
          <circle cx="50" cy="55" r="4" fill={needleColor} />
        </svg>
      </div>
      <div className="text-center mt-2">
        <div className="text-3xl font-bold tabular-nums">
          {speedKmh.toFixed(0)}
        </div>
        <div className={`text-xs ${config.textTertiary} uppercase tracking-wide`}>km/h</div>
      </div>
    </div>
  );
}
