import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { useTheme } from '../../theme';
import { useGameStore } from '../../store/gameStore';
import { DIFFICULTY_CONFIG } from '../../core/difficulty';

export function DifficultyBadge() {
  const { colors } = useTheme();
  const difficulty = useGameStore((state) => state.difficulty);
  const puzzle = useGameStore((state) => state.puzzle);

  if (puzzle.length === 0) return null;

  const config = DIFFICULTY_CONFIG[difficulty];

  // Different colors for different difficulties
  const badgeColors = {
    easy: { bg: colors.successLight, text: colors.success },
    medium: { bg: '#FEF3C7', text: '#D97706' }, // Amber
    hard: { bg: colors.errorLight, text: colors.error },
  };

  const { bg, text } = badgeColors[difficulty];

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeText, { color: text }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
});
