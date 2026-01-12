import React, { memo } from 'react';
import { StyleSheet, Pressable, Text, View } from 'react-native';
import { useBoardSize } from '../../hooks/useBoardSize';
import { useTheme } from '../../theme';
import { useSettingsStore } from '../../store/settingsStore';

interface CellProps {
  value: number;
  notes: number[];
  isOriginal: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
  isSameNumber: boolean;
  isError: boolean;
  row: number;
  col: number;
  onPress: () => void;
}

function CellComponent({
  value,
  notes,
  isOriginal,
  isSelected,
  isHighlighted,
  isSameNumber,
  isError,
  row,
  col,
  onPress,
}: CellProps) {
  const { cellSize, fontSize, notesFontSize } = useBoardSize();
  const { colors } = useTheme();
  const showErrors = useSettingsStore((state) => state.showErrors);

  // Determine border styling for 3x3 box edges
  const isRightEdge = (col + 1) % 3 === 0 && col < 8;
  const isBottomEdge = (row + 1) % 3 === 0 && row < 8;

  // Determine background color based on state
  const getBackgroundColor = () => {
    if (isSelected) return colors.cellSelected;
    if (isSameNumber && value !== 0) return colors.cellSameNumber;
    if (isHighlighted) return colors.cellHighlight;
    if (isOriginal) return colors.cellOriginal;
    return colors.background;
  };

  // Determine text color
  const getTextColor = () => {
    if (showErrors && isError) return colors.error;
    if (isOriginal) return colors.text;
    return colors.primary;
  };

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.cell,
        {
          width: cellSize,
          height: cellSize,
          backgroundColor: getBackgroundColor(),
          borderRightWidth: isRightEdge ? 2 : 1,
          borderBottomWidth: isBottomEdge ? 2 : 1,
          borderColor: colors.border,
          borderRightColor: isRightEdge ? colors.borderStrong : colors.border,
          borderBottomColor: isBottomEdge ? colors.borderStrong : colors.border,
        },
      ]}
    >
      {value !== 0 ? (
        <Text
          style={[
            styles.value,
            {
              fontSize,
              color: getTextColor(),
              fontWeight: isOriginal ? '700' : '500',
            },
          ]}
        >
          {value}
        </Text>
      ) : notes.length > 0 ? (
        <NotesGrid notes={notes} fontSize={notesFontSize} color={colors.textSecondary} />
      ) : null}
    </Pressable>
  );
}

interface NotesGridProps {
  notes: number[];
  fontSize: number;
  color: string;
}

function NotesGrid({ notes, fontSize, color }: NotesGridProps) {
  return (
    <View style={styles.notesContainer}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
        <Text
          key={num}
          style={[
            styles.note,
            {
              fontSize,
              color: notes.includes(num) ? color : 'transparent',
            },
          ]}
        >
          {num}
        </Text>
      ))}
    </View>
  );
}

// Memoize to prevent unnecessary re-renders
export const Cell = memo(CellComponent, (prev, next) => {
  return (
    prev.value === next.value &&
    prev.isSelected === next.isSelected &&
    prev.isHighlighted === next.isHighlighted &&
    prev.isSameNumber === next.isSameNumber &&
    prev.isError === next.isError &&
    prev.isOriginal === next.isOriginal &&
    prev.notes.length === next.notes.length &&
    prev.notes.every((n, i) => n === next.notes[i])
  );
});

const styles = StyleSheet.create({
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
  },
  value: {
    textAlign: 'center',
  },
  notesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    height: '100%',
    padding: 1,
  },
  note: {
    width: '33.33%',
    height: '33.33%',
    textAlign: 'center',
    lineHeight: undefined,
  },
});
