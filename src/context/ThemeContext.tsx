import { createContext, useContext, useState, ReactNode } from 'react';

export type Theme = 'standard' | 'night-mono' | 'night-minimal';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('standard');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

export const themeConfig = {
  standard: {
    name: 'Standard',
    background: 'bg-black/60',
    border: 'border-gray-600',
    text: 'text-white',
    textSecondary: 'text-gray-300',
    textTertiary: 'text-gray-400',
    accent1: '#3b82f6',
    accent2: '#10b981',
    accent3: '#ef4444',
    accentClass1: 'border-blue-500',
    accentClass2: 'bg-blue-500',
    accentClass3: 'from-blue-400 to-blue-600',
  },
  'night-mono': {
    name: 'Night Mode',
    background: 'bg-slate-900/70',
    border: 'border-slate-700',
    text: 'text-slate-100',
    textSecondary: 'text-slate-400',
    textTertiary: 'text-slate-500',
    accent1: '#94a3b8',
    accent2: '#94a3b8',
    accent3: '#64748b',
    accentClass1: 'border-slate-500',
    accentClass2: 'bg-slate-500',
    accentClass3: 'from-slate-400 to-slate-600',
  },
  'night-minimal': {
    name: 'Minimal Night',
    background: 'bg-neutral-950/75',
    border: 'border-neutral-800',
    text: 'text-neutral-200',
    textSecondary: 'text-neutral-500',
    textTertiary: 'text-neutral-600',
    accent1: '#737373',
    accent2: '#737373',
    accent3: '#525252',
    accentClass1: 'border-neutral-700',
    accentClass2: 'bg-neutral-700',
    accentClass3: 'from-neutral-600 to-neutral-800',
  },
};
