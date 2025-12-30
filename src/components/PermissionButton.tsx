import { Smartphone } from 'lucide-react';

interface PermissionButtonProps {
  onRequest: () => void;
}

export function PermissionButton({ onRequest }: PermissionButtonProps) {
  return (
    <div className="fixed inset-0 bg-gray-900 flex items-center justify-center z-50">
      <div className="text-center text-white max-w-md px-6">
        <Smartphone className="w-20 h-20 mx-auto mb-6 text-blue-400" />
        <h2 className="text-2xl font-bold mb-4">Sensor Access Required</h2>
        <p className="text-gray-300 mb-8">
          This app needs access to your device sensors for orientation and motion data.
          Please grant permission when prompted.
        </p>
        <button
          onClick={onRequest}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
        >
          Enable Sensors
        </button>
      </div>
    </div>
  );
}
