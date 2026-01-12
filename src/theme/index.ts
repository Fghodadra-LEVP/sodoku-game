import { useColorScheme } from 'react-native';
import { lightColors, darkColors, ColorScheme } from './colors';
import { useSettingsStore } from '../store/settingsStore';

export { lightColors, darkColors };
export type { ColorScheme };

export function useTheme(): { colors: ColorScheme; isDark: boolean } {
  const systemColorScheme = useColorScheme();
  const themeMode = useSettingsStore((state) => state.theme);

  const isDark =
    themeMode === 'dark' ||
    (themeMode === 'system' && systemColorScheme === 'dark');

  return {
    colors: isDark ? darkColors : lightColors,
    isDark,
  };
}
