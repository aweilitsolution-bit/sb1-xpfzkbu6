import { useState, useEffect } from 'react';

interface AccelerometerData {
  x: number;
  y: number;
  z: number;
}

export function useAccelerometer() {
  const [acceleration, setAcceleration] = useState<AccelerometerData>({
    x: 0,
    y: 0,
    z: 0,
  });
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    const handleMotion = (event: DeviceMotionEvent) => {
      if (event.accelerationIncludingGravity) {
        setAcceleration({
          x: event.accelerationIncludingGravity.x || 0,
          y: event.accelerationIncludingGravity.y || 0,
          z: event.accelerationIncludingGravity.z || 0,
        });
      }
    };

    if ('DeviceMotionEvent' in window) {
      window.addEventListener('devicemotion', handleMotion);
    } else {
      setIsSupported(false);
    }

    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, []);

  return { acceleration, isSupported };
}
