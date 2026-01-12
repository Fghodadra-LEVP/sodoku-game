import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Modal, Pressable } from 'react-native';
import { useTheme } from '../../theme';
import { useGameStore } from '../../store/gameStore';
import { useLeaderboardStore } from '../../store/leaderboardStore';
import { formatTime } from '../../hooks/useTimer';
import { DIFFICULTY_CONFIG } from '../../core/difficulty';

export function WinModal() {
  const { colors } = useTheme();
  const [isNewBest, setIsNewBest] = useState(false);

  const isComplete = useGameStore((state) => state.isComplete);
  const elapsedTime = useGameStore((state) => state.elapsedTime);
  const difficulty = useGameStore((state) => state.difficulty);
  const newGame = useGameStore((state) => state.newGame);

  const recordTime = useLeaderboardStore((state) => state.recordTime);
  const bestTimes = useLeaderboardStore((state) => state.bestTimes);

  // Record time when game is completed
  useEffect(() => {
    if (isComplete && elapsedTime > 0) {
      const wasNewBest = recordTime(difficulty, elapsedTime);
      setIsNewBest(wasNewBest);
    }
  }, [isComplete, elapsedTime, difficulty, recordTime]);

  const handlePlayAgain = () => {
    newGame(difficulty);
    setIsNewBest(false);
  };

  const config = DIFFICULTY_CONFIG[difficulty];
  const previousBest = bestTimes[difficulty];

  return (
    <Modal visible={isComplete} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.content, { backgroundColor: colors.background }]}>
          {/* Celebration */}
          <Text style={styles.emoji}>🎉</Text>

          <Text style={[styles.title, { color: colors.text }]}>Congratulations!</Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            You completed the {config.label.toLowerCase()} puzzle
          </Text>

          {/* Time */}
          <View style={[styles.timeContainer, { backgroundColor: colors.surface }]}>
            <Text style={[styles.timeLabel, { color: colors.textSecondary }]}>Your Time</Text>
            <Text style={[styles.time, { color: colors.text }]}>{formatTime(elapsedTime)}</Text>

            {isNewBest && (
              <View style={[styles.newBestBadge, { backgroundColor: colors.successLight }]}>
                <Text style={[styles.newBestText, { color: colors.success }]}>New Best!</Text>
              </View>
            )}
          </View>

          {/* Previous best (if exists and not new best) */}
          {!isNewBest && previousBest !== null && (
            <Text style={[styles.previousBest, { color: colors.textSecondary }]}>
              Best time: {formatTime(previousBest)}
            </Text>
          )}

          {/* Play Again Button */}
          <Pressable
            onPress={handlePlayAgain}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: pressed ? colors.primaryLight : colors.primary },
            ]}
          >
            <Text style={styles.buttonText}>Play Again</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  timeContainer: {
    width: '100%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  timeLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  time: {
    fontSize: 40,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  newBestBadge: {
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  newBestText: {
    fontSize: 14,
    fontWeight: '700',
  },
  previousBest: {
    fontSize: 14,
    marginBottom: 16,
  },
  button: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
