import { useTheme, themeConfig } from '../context/ThemeContext';

interface DriverBalancingProps {
  pitch: number;
  roll: number;
}

export function DriverBalancing({ pitch, roll }: DriverBalancingProps) {
  const { theme } = useTheme();
  const config = themeConfig[theme];

  const rollAngle = Math.max(-45, Math.min(45, roll));
  const pitchAngle = Math.max(-45, Math.min(45, pitch));

  const balance = Math.sqrt(rollAngle * rollAngle + pitchAngle * pitchAngle);
  const isBalanced = balance < 5;
  const isSlightlyTilted = balance < 15;

  const statusColor = isBalanced
    ? theme === 'standard'
      ? '#10b981'
      : theme === 'night-mono'
      ? '#6b7280'
      : '#4b5563'
    : isSlightlyTilted
    ? theme === 'standard'
      ? '#f59e0b'
      : theme === 'night-mono'
      ? '#9ca3af'
      : '#9ca3af'
    : theme === 'standard'
    ? '#ef4444'
    : theme === 'night-mono'
    ? '#cbd5e1'
    : '#d1d5db';

  const statusText = isBalanced ? 'LEVEL' : isSlightlyTilted ? 'SLIGHT TILT' : 'TILTED';

  return (
    <div className={`absolute inset-0 flex flex-col items-center justify-center ${config.text}`}>
      <div className="text-center">
        <h2 className={`text-5xl font-bold mb-8 ${config.textSecondary} uppercase tracking-widest`}>
          Driving Mode
        </h2>

        <div className="relative w-80 h-80 mx-auto mb-12">
          <div
            className={`absolute inset-0 border-4 rounded-full transition-all duration-100`}
            style={{
              borderColor: statusColor,
              boxShadow: `0 0 40px ${statusColor}80`,
            }}
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-72 h-72">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="95" fill="none" stroke={`${config.accent1}40`} strokeWidth="1" />

                <line x1="100" y1="20" x2="100" y2="40" stroke={config.accent1} strokeWidth="3" />
                <line x1="100" y1="160" x2="100" y2="180" stroke={config.accent1} strokeWidth="3" />
                <line x1="20" y1="100" x2="40" y2="100" stroke={config.accent1} strokeWidth="3" />
                <line x1="160" y1="100" x2="180" y2="100" stroke={config.accent1} strokeWidth="3" />

                <g transform={`translate(100, 100) rotate(${rollAngle})`}>
                  <line x1="0" y1="-70" x2="0" y2="-85" stroke={config.accent1} strokeWidth="2" />
                </g>

                <g transform={`translate(100, 100) rotate(${pitchAngle})`}>
                  <line x1="-70" y1="0" x2="-85" y2="0" stroke={config.accent2} strokeWidth="2" />
                </g>
              </svg>

              <div
                className="absolute top-1/2 left-1/2 w-16 h-16 rounded-full border-4 transition-all duration-100"
                style={{
                  borderColor: statusColor,
                  backgroundColor: `${statusColor}20`,
                  transform: `translate(-50%, -50%) translateX(${rollAngle * 1.5}px) translateY(${pitchAngle * 1.5}px)`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="text-center">
            <div
              className="inline-block px-8 py-4 rounded-full border-2 text-3xl font-bold uppercase tracking-widest transition-all duration-100"
              style={{
                borderColor: statusColor,
                color: statusColor,
              }}
            >
              {statusText}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 max-w-sm mx-auto">
            <div className={`p-6 rounded-lg ${config.background} border`} style={{ borderColor: `${config.accent1}40` }}>
              <div className={`text-sm font-semibold ${config.textTertiary} uppercase tracking-wide mb-2`}>
                Roll (X)
              </div>
              <div className="text-4xl font-bold tabular-nums">{rollAngle.toFixed(1)}°</div>
            </div>

            <div className={`p-6 rounded-lg ${config.background} border`} style={{ borderColor: `${config.accent1}40` }}>
              <div className={`text-sm font-semibold ${config.textTertiary} uppercase tracking-wide mb-2`}>
                Pitch (Y)
              </div>
              <div className="text-4xl font-bold tabular-nums">{pitchAngle.toFixed(1)}°</div>
            </div>
          </div>

          <div className={`mt-8 p-4 rounded-lg text-sm`} style={{ backgroundColor: `${statusColor}20`, borderLeft: `4px solid ${statusColor}` }}>
            <p className={config.textSecondary}>
              {isBalanced
                ? 'Vehicle is balanced. Safe driving conditions.'
                : isSlightlyTilted
                ? 'Slight tilt detected. Adjust steering for optimal balance.'
                : 'Vehicle is tilted. Adjust immediately for stability.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
