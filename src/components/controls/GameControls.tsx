import React, { useState } from 'react';
import { StyleSheet, View, Pressable, Text, Modal, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../theme';
import { useGameStore } from '../../store/gameStore';
import { useSettingsStore } from '../../store/settingsStore';
import { Difficulty } from '../../types';
import { DIFFICULTY_CONFIG } from '../../core/difficulty';

export function GameControls() {
  const { colors } = useTheme();
  const [showNewGameModal, setShowNewGameModal] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const newGame = useGameStore((state) => state.newGame);
  const resetGame = useGameStore((state) => state.resetGame);
  const puzzle = useGameStore((state) => state.puzzle);
  const hapticFeedback = useSettingsStore((state) => state.hapticFeedback);

  const triggerHaptic = async () => {
    if (hapticFeedback && Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };

  const handleNewGame = async (difficulty: Difficulty) => {
    await triggerHaptic();
    newGame(difficulty);
    setShowNewGameModal(false);
  };

  const handleReset = async () => {
    await triggerHaptic();
    resetGame();
    setShowResetConfirm(false);
  };

  const hasPuzzle = puzzle.length > 0;

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => setShowNewGameModal(true)}
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: pressed ? colors.primaryLight : colors.primary,
          },
        ]}
      >
        <Text style={styles.buttonText}>New Game</Text>
      </Pressable>

      {hasPuzzle && (
        <Pressable
          onPress={() => setShowResetConfirm(true)}
          style={({ pressed }) => [
            styles.button,
            styles.secondaryButton,
            {
              backgroundColor: pressed ? colors.surfaceVariant : colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.buttonText, { color: colors.text }]}>Reset</Text>
        </Pressable>
      )}

      {/* New Game Modal */}
      <Modal
        visible={showNewGameModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowNewGameModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Select Difficulty</Text>

            {(['easy', 'medium', 'hard'] as Difficulty[]).map((diff) => (
              <Pressable
                key={diff}
                onPress={() => handleNewGame(diff)}
                style={({ pressed }) => [
                  styles.difficultyButton,
                  {
                    backgroundColor: pressed ? colors.primaryLight : colors.surface,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={[styles.difficultyText, { color: colors.text }]}>
                  {DIFFICULTY_CONFIG[diff].label}
                </Text>
                <Text style={[styles.difficultyHint, { color: colors.textSecondary }]}>
                  {DIFFICULTY_CONFIG[diff].hints} hints
                </Text>
              </Pressable>
            ))}

            <Pressable
              onPress={() => setShowNewGameModal(false)}
              style={[styles.cancelButton]}
            >
              <Text style={[styles.cancelText, { color: colors.textSecondary }]}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Reset Confirmation Modal */}
      <Modal
        visible={showResetConfirm}
        transparent
        animationType="fade"
        onRequestClose={() => setShowResetConfirm(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Reset Puzzle?</Text>
            <Text style={[styles.modalMessage, { color: colors.textSecondary }]}>
              This will clear all your progress on the current puzzle.
            </Text>

            <View style={styles.modalButtons}>
              <Pressable
                onPress={() => setShowResetConfirm(false)}
                style={[styles.modalButton, { backgroundColor: colors.surface }]}
              >
                <Text style={[styles.modalButtonText, { color: colors.text }]}>Cancel</Text>
              </Pressable>

              <Pressable
                onPress={handleReset}
                style={[styles.modalButton, { backgroundColor: colors.error }]}
              >
                <Text style={[styles.modalButtonText, { color: '#FFFFFF' }]}>Reset</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 16,
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  secondaryButton: {
    borderWidth: 1,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 16,
    padding: 24,
    gap: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalMessage: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 8,
  },
  difficultyButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  difficultyText: {
    fontSize: 16,
    fontWeight: '600',
  },
  difficultyHint: {
    fontSize: 14,
  },
  cancelButton: {
    padding: 12,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
