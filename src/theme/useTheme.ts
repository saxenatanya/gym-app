import { useColorScheme } from 'react-native';
import { dark, light, type Palette } from '@/theme';

export function useTheme(): Palette & { isDark: boolean } {
  const scheme = useColorScheme();
  const isDark = scheme !== 'light';
  return { ...(isDark ? dark : light), isDark };
}
