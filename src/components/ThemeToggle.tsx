import { Moon, Sun } from 'lucide-react';
import { useTheme, themeConfig, Theme } from '../context/ThemeContext';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const themes: Theme[] = ['standard', 'night-mono', 'night-minimal'];
  const currentIndex = themes.indexOf(theme);
  const nextTheme = themes[(currentIndex + 1) % themes.length];

  const isNightMode = theme !== 'standard';

  return (
    <button
      onClick={() => setTheme(nextTheme)}
      className="absolute bottom-6 right-6 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-lg p-3 transition-all duration-200 shadow-lg"
      title={`Switch to ${themeConfig[nextTheme].name}`}
    >
      {isNightMode ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
}
