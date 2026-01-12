import React, { useState } from 'react';
import { StyleSheet, View, Text, Modal, Pressable } from 'react-native';
import { useTheme } from '../../theme';
import { useLeaderboardStore } from '../../store/leaderboardStore';
import { formatTime } from '../../hooks/useTimer';
import { Difficulty } from '../../types';
import { DIFFICULTY_CONFIG } from '../../core/difficulty';

export function LeaderboardButton() {
  const { colors } = useTheme();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Pressable
        onPress={() => setShowModal(true)}
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: pressed ? colors.surfaceVariant : colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Text style={styles.buttonIcon}>🏆</Text>
      </Pressable>

      <LeaderboardModal visible={showModal} onClose={() => setShowModal(false)} />
    </>
  );
}

interface LeaderboardModalProps {
  visible: boolean;
  onClose: () => void;
}

function LeaderboardModal({ visible, onClose }: LeaderboardModalProps) {
  const { colors } = useTheme();
  const bestTimes = useLeaderboardStore((state) => state.bestTimes);

  const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];

  // Colors for each difficulty
  const difficultyColors = {
    easy: colors.success,
    medium: '#D97706', // Amber
    hard: colors.error,
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.content, { backgroundColor: colors.background }]}>
          <Text style={styles.titleIcon}>🏆</Text>
          <Text style={[styles.title, { color: colors.text }]}>Best Times</Text>

          <View style={styles.list}>
            {difficulties.map((diff) => (
              <View
                key={diff}
                style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}
              >
                <View style={styles.rowLeft}>
                  <View
                    style={[styles.difficultyDot, { backgroundColor: difficultyColors[diff] }]}
                  />
                  <Text style={[styles.difficultyLabel, { color: colors.text }]}>
                    {DIFFICULTY_CONFIG[diff].label}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.timeValue,
                    { color: bestTimes[diff] !== null ? colors.text : colors.textMuted },
                  ]}
                >
                  {bestTimes[diff] !== null ? formatTime(bestTimes[diff]!) : '--:--'}
                </Text>
              </View>
            ))}
          </View>

          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.closeButton,
              { backgroundColor: pressed ? colors.surfaceVariant : colors.surface },
            ]}
          >
            <Text style={[styles.closeText, { color: colors.text }]}>Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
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
  buttonIcon: {
    fontSize: 20,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  titleIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 24,
  },
  list: {
    width: '100%',
    gap: 12,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  difficultyDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  difficultyLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  timeValue: {
    fontSize: 18,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  closeButton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
