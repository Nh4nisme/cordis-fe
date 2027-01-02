import { useColorScheme } from '@/hooks/use-color-scheme';

import { palettes } from './colors';

export function useTheme() {
  const isDark = useColorScheme() === 'dark';
  return { isDark, colors: isDark ? palettes.dark : palettes.light };
}
