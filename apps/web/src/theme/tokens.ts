export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'cordis-theme';

export const FIGMA_PALETTE = {
  light: {
    name: 'Light',
    canvas: '#F2F0FA', // Lavender Mist
    surface: '#FFFFFF',
    selected: '#E8DFFF',
    border: '#DDD3F5',
    ink: '#1B1830', // Midnight Ink
    muted: '#655B78',
    accent: '#4D32A3',
    primary: '#5635C7',
    primaryHover: '#4D32A3',
    primaryForeground: '#FFFFFF',
    focusRing: '#7B5CFF', // Electric Violet
    pink: '#FF7EB3', // Bubblegum
    info: '#4D32A3',
    success: '#146247',
    error: '#9A245A',
  },
  dark: {
    name: 'Dark',
    canvas: '#0B0614', // Night Violet
    surface: '#1E1430', // Amethyst Shade
    selected: '#422862',
    border: '#503969',
    ink: '#FBF6FF',
    muted: '#C3B4D2',
    accent: '#C7A6FF',
    primary: '#9D4EFF', // Ultra Violet
    primaryHover: '#AE6BFF',
    primaryForeground: '#11081C',
    focusRing: '#B57AFF',
    pink: '#E07FC0', // Orchid Pink
    info: '#C7A6FF',
    success: '#5CE0B2',
    error: '#FF7EB3',
  },
} as const;

export const FIGMA_SPACING = [4, 8, 12, 16, 24, 32] as const;
export const FIGMA_RADII = {
  control: 12,
  toast: 16,
  plate: 20,
  card: 24,
  authCard: 28,
  heroCard: 31,
} as const;
