import { useTheme, themeConfig } from '../context/ThemeContext';

interface GravityIndicatorProps {
  x: number;
  y: number;
  z: number;
}

export function GravityIndicator({ x, y, z }: GravityIndicatorProps) {
  const { theme } = useTheme();
  const config = themeConfig[theme];
  const magnitude = Math.sqrt(x * x + y * y + z * z);
  const normalizedX = (x / 10) * 40;
  const normalizedY = (y / 10) * 40;

  const dotColor = theme === 'standard'
    ? 'from-blue-400 to-blue-600'
    : theme === 'night-mono'
    ? 'from-slate-400 to-slate-600'
    : 'from-neutral-600 to-neutral-800';

  return (
    <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 ${config.background} backdrop-blur-sm rounded-lg p-4 ${config.text} shadow-lg`}>
      <h3 className={`text-xs font-semibold mb-3 ${config.textSecondary} uppercase tracking-wider text-center`}>
        Gravity Indicator
      </h3>
      <div className="relative w-28 h-28 mx-auto mb-3">
        <div className={`absolute inset-0 border-2 ${config.border} rounded-full`} />
        <div className={`absolute top-1/2 left-0 right-0 h-px`} style={{ backgroundColor: config.accent1 }} />
        <div className={`absolute left-1/2 top-0 bottom-0 w-px`} style={{ backgroundColor: config.accent1 }} />

        <div
          className={`absolute top-1/2 left-1/2 w-4 h-4 bg-gradient-to-br ${dotColor} rounded-full shadow-lg transition-all duration-100`}
          style={{
            transform: `translate(calc(-50% + ${normalizedX}px), calc(-50% + ${normalizedY}px))`,
          }}
        />

        <div className={`absolute -top-6 left-1/2 -translate-x-1/2 text-xs ${config.textTertiary}`}>
          Y
        </div>
        <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs ${config.textTertiary}`}>
          -Y
        </div>
        <div className={`absolute top-1/2 -left-6 -translate-y-1/2 text-xs ${config.textTertiary}`}>
          -X
        </div>
        <div className={`absolute top-1/2 -right-6 -translate-y-1/2 text-xs ${config.textTertiary}`}>
          X
        </div>
      </div>

      <div className={`flex justify-between text-xs mt-4 pt-3 border-t ${config.border}`}>
        <div>
          <span className={config.textTertiary}>G:</span>
          <span className="ml-1 font-mono">{magnitude.toFixed(2)}</span>
        </div>
        <div>
          <span className={config.textTertiary}>Z:</span>
          <span className="ml-1 font-mono">{z.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
