import React from 'react';
import { StyleSheet, View, Pressable, Text, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../theme';
import { useGameStore } from '../../store/gameStore';
import { useSettingsStore } from '../../store/settingsStore';

export function ActionBar() {
  const { colors } = useTheme();

  const undo = useGameStore((state) => state.undo);
  const canUndo = useGameStore((state) => state.canUndo);
  const useHint = useGameStore((state) => state.useHint);
  const hintsRemaining = useGameStore((state) => state.hintsRemaining);
  const notesMode = useGameStore((state) => state.notesMode);
  const toggleNotesMode = useGameStore((state) => state.toggleNotesMode);
  const selectedCell = useGameStore((state) => state.selectedCell);
  const hapticFeedback = useSettingsStore((state) => state.hapticFeedback);

  const triggerHaptic = async () => {
    if (hapticFeedback && Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleUndo = async () => {
    await triggerHaptic();
    undo();
  };

  const handleHint = async () => {
    if (hintsRemaining <= 0 || !selectedCell) return;
    await triggerHaptic();
    useHint();
  };

  const handleToggleNotes = async () => {
    await triggerHaptic();
    toggleNotesMode();
  };

  return (
    <View style={styles.container}>
      {/* Undo Button */}
      <ActionButton
        icon="↩"
        label="Undo"
        onPress={handleUndo}
        disabled={!canUndo()}
        colors={colors}
      />

      {/* Hint Button */}
      <ActionButton
        icon="💡"
        label={`Hint (${hintsRemaining})`}
        onPress={handleHint}
        disabled={hintsRemaining <= 0 || !selectedCell}
        colors={colors}
      />

      {/* Notes Toggle */}
      <ActionButton
        icon="✏️"
        label="Notes"
        onPress={handleToggleNotes}
        active={notesMode}
        colors={colors}
      />
    </View>
  );
}

interface ActionButtonProps {
  icon: string;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  active?: boolean;
  colors: ReturnType<typeof useTheme>['colors'];
}

function ActionButton({
  icon,
  label,
  onPress,
  disabled = false,
  active = false,
  colors,
}: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: active
            ? colors.primaryLight
            : pressed
            ? colors.surfaceVariant
            : colors.surface,
          opacity: disabled ? 0.5 : 1,
          borderColor: active ? colors.primary : colors.border,
        },
      ]}
    >
      <Text style={styles.icon}>{icon}</Text>
      <Text style={[styles.label, { color: active ? colors.primary : colors.textSecondary }]}>
        {label}
      </Text>
    </Pressable>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
  },
  icon: {
    fontSize: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
});
