import { useState, useEffect } from 'react';

interface OrientationData {
  pitch: number;
  roll: number;
  alpha: number;
}

export function useDeviceOrientation() {
  const [orientation, setOrientation] = useState<OrientationData>({
    pitch: 0,
    roll: 0,
    alpha: 0,
  });
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    const handleOrientation = (event: DeviceOrientationEvent) => {
      const beta = event.beta || 0;
      const gamma = event.gamma || 0;
      const alpha = event.alpha || 0;

      setOrientation({
        pitch: beta,
        roll: gamma,
        alpha: alpha,
      });
    };

    if ('DeviceOrientationEvent' in window) {
      window.addEventListener('deviceorientation', handleOrientation);
    } else {
      setIsSupported(false);
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  return { orientation, isSupported };
}
