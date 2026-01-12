import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { useTheme } from '../../theme';
import { useGameStore } from '../../store/gameStore';
import { formatTime } from '../../hooks/useTimer';

export function Timer() {
  const { colors } = useTheme();
  const elapsedTime = useGameStore((state) => state.elapsedTime);

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>Time</Text>
      <Text style={[styles.time, { color: colors.text }]}>{formatTime(elapsedTime)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 2,
  },
  time: {
    fontSize: 24,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
});
