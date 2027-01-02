import { createContext, useContext } from 'react';
import type { DropOrigin } from './liquid-drop-overlay';
import type { ResolvedTheme, ThemePreference } from './tokens';

export interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (next: ThemePreference, origin?: DropOrigin) => void;
  toggleTheme: (origin?: DropOrigin) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
