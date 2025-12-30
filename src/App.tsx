import { useState } from 'react';
import { CameraView } from './components/CameraView';
import { PitchIndicator } from './components/PitchIndicator';
import { Speedometer } from './components/Speedometer';
import { GravityIndicator } from './components/GravityIndicator';
import { DriverBalancing } from './components/DriverBalancing';
import { PermissionButton } from './components/PermissionButton';
import { ThemeToggle } from './components/ThemeToggle';
import { DrivingModeToggle } from './components/DrivingModeToggle';
import { useDeviceOrientation } from './hooks/useDeviceOrientation';
import { useAccelerometer } from './hooks/useAccelerometer';
import { useGeolocation } from './hooks/useGeolocation';

function AppContent() {
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [isDrivingMode, setIsDrivingMode] = useState(false);
  const { orientation } = useDeviceOrientation();
  const { acceleration } = useAccelerometer();
  const { location } = useGeolocation();

  const requestPermissions = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const permission = await (DeviceOrientationEvent as any).requestPermission();
        if (permission === 'granted') {
          setPermissionGranted(true);
        }
      } catch (error) {
        console.error('Permission denied:', error);
      }
    } else {
      setPermissionGranted(true);
    }
  };

  if (!permissionGranted && typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
    return <PermissionButton onRequest={requestPermissions} />;
  }

  if (isDrivingMode) {
    return (
      <div className="relative w-screen h-screen overflow-hidden bg-black">
        <DriverBalancing pitch={orientation.pitch} roll={orientation.roll} />
        <DrivingModeToggle isDrivingMode={isDrivingMode} onToggle={() => setIsDrivingMode(false)} />
        <ThemeToggle />
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <CameraView />

      <PitchIndicator pitch={orientation.pitch} roll={orientation.roll} />

      <Speedometer speed={location.speed} />

      <GravityIndicator
        x={acceleration.x}
        y={acceleration.y}
        z={acceleration.z}
      />

      <DrivingModeToggle isDrivingMode={isDrivingMode} onToggle={() => setIsDrivingMode(true)} />

      <ThemeToggle />
    </div>
  );
}

export default AppContent;
