import { useTheme, themeConfig } from '../context/ThemeContext';

interface PitchIndicatorProps {
  pitch: number;
  roll: number;
}

export function PitchIndicator({ pitch, roll }: PitchIndicatorProps) {
  const { theme } = useTheme();
  const config = themeConfig[theme];

  return (
    <div className={`absolute top-6 left-6 ${config.background} backdrop-blur-sm rounded-lg p-4 ${config.text} shadow-lg`}>
      <h3 className={`text-xs font-semibold mb-3 ${config.textSecondary} uppercase tracking-wider`}>
        Pitch Mode
      </h3>
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-6">
          <span className={`text-sm font-medium ${config.textTertiary}`}>X Axis:</span>
          <span className="text-2xl font-bold tabular-nums">
            {roll.toFixed(1)}°
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className={`text-sm font-medium ${config.textTertiary}`}>Y Axis:</span>
          <span className="text-2xl font-bold tabular-nums">
            {pitch.toFixed(1)}°
          </span>
        </div>
      </div>
      <div className={`mt-4 pt-3 border-t ${config.border}`}>
        <div className="relative w-24 h-24 mx-auto">
          <div className={`absolute inset-0 border-2 ${config.accentClass1} rounded-full`} />
          <div
            className={`absolute top-1/2 left-1/2 w-1 h-8 ${config.accentClass2} origin-bottom transition-transform duration-100`}
            style={{
              backgroundColor: config.accent1,
              transform: `translate(-50%, -100%) rotate(${roll}deg)`,
            }}
          />
          <div
            className={`absolute top-1/2 left-1/2 w-8 h-1 origin-left transition-transform duration-100`}
            style={{
              backgroundColor: config.accent2,
              transform: `translate(-100%, -50%) rotate(${pitch}deg)`,
            }}
          />
          <div className={`absolute top-1/2 left-1/2 w-3 h-3 ${config.text} rounded-full -translate-x-1/2 -translate-y-1/2`} />
        </div>
      </div>
    </div>
  );
}
