import { Gauge, Camera } from 'lucide-react';

interface DrivingModeToggleProps {
  isDrivingMode: boolean;
  onToggle: () => void;
}

export function DrivingModeToggle({ isDrivingMode, onToggle }: DrivingModeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="absolute top-6 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-lg px-4 py-3 transition-all duration-200 shadow-lg flex items-center gap-2 font-semibold uppercase tracking-wide"
      title={isDrivingMode ? 'Switch to Camera' : 'Switch to Driving Mode'}
    >
      {isDrivingMode ? (
        <>
          <Camera className="w-5 h-5" />
          Camera
        </>
      ) : (
        <>
          <Gauge className="w-5 h-5" />
          Driving
        </>
      )}
    </button>
  );
}
