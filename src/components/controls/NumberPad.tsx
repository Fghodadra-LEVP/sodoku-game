import React from 'react';
import { StyleSheet, View, Pressable, Text, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../theme';
import { useGameStore } from '../../store/gameStore';
import { useSettingsStore } from '../../store/settingsStore';

export function NumberPad() {
  const { colors } = useTheme();
  const setNumber = useGameStore((state) => state.setNumber);
  const toggleNote = useGameStore((state) => state.toggleNote);
  const clearCell = useGameStore((state) => state.clearCell);
  const notesMode = useGameStore((state) => state.notesMode);
  const selectedCell = useGameStore((state) => state.selectedCell);
  const hapticFeedback = useSettingsStore((state) => state.hapticFeedback);

  const handleNumberPress = async (num: number) => {
    if (!selectedCell) return;

    // Haptic feedback on mobile
    if (hapticFeedback && Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    if (notesMode) {
      toggleNote(num);
    } else {
      setNumber(num);
    }
  };

  const handleErase = async () => {
    if (!selectedCell) return;

    if (hapticFeedback && Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    clearCell();
  };

  const isDisabled = !selectedCell;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map((num) => (
          <NumberButton
            key={num}
            num={num}
            onPress={() => handleNumberPress(num)}
            disabled={isDisabled}
            colors={colors}
          />
        ))}
      </View>
      <View style={styles.row}>
        {[6, 7, 8, 9].map((num) => (
          <NumberButton
            key={num}
            num={num}
            onPress={() => handleNumberPress(num)}
            disabled={isDisabled}
            colors={colors}
          />
        ))}
        <Pressable
          onPress={handleErase}
          disabled={isDisabled}
          style={({ pressed }) => [
            styles.button,
            styles.eraseButton,
            {
              backgroundColor: pressed ? colors.errorLight : colors.surface,
              opacity: isDisabled ? 0.5 : 1,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.eraseText, { color: colors.error }]}>✕</Text>
        </Pressable>
      </View>
    </View>
  );
}

interface NumberButtonProps {
  num: number;
  onPress: () => void;
  disabled: boolean;
  colors: ReturnType<typeof useTheme>['colors'];
}

function NumberButton({ num, onPress, disabled, colors }: NumberButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: pressed ? colors.primaryLight : colors.surface,
          opacity: disabled ? 0.5 : 1,
          borderColor: colors.border,
        },
      ]}
    >
      <Text style={[styles.buttonText, { color: colors.text }]}>{num}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 16,
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: '600',
  },
  eraseButton: {
    backgroundColor: 'transparent',
  },
  eraseText: {
    fontSize: 24,
    fontWeight: '600',
  },
});
