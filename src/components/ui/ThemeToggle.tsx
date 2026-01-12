import React from 'react';
import { StyleSheet, Pressable, Text } from 'react-native';
import { useTheme } from '../../theme';
import { useSettingsStore } from '../../store/settingsStore';

export function ThemeToggle() {
  const { colors, isDark } = useTheme();
  const setTheme = useSettingsStore((state) => state.setTheme);

  const handleToggle = () => {
    // Toggle between light and dark (skip system for simplicity)
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <Pressable
      onPress={handleToggle}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: pressed ? colors.surfaceVariant : colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Text style={styles.icon}>{isDark ? '☀️' : '🌙'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  icon: {
    fontSize: 20,
  },
});
