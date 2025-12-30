import { useState, useEffect } from 'react';

interface GeolocationData {
  speed: number;
  latitude: number;
  longitude: number;
}

export function useGeolocation() {
  const [location, setLocation] = useState<GeolocationData>({
    speed: 0,
    latitude: 0,
    longitude: 0,
  });
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setIsSupported(false);
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          speed: position.coords.speed || 0,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        console.error('Geolocation error:', error);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  return { location, isSupported };
}
