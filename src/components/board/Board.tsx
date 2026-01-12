import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Cell } from './Cell';
import { useBoardSize } from '../../hooks/useBoardSize';
import { useTheme } from '../../theme';
import { useGameStore } from '../../store/gameStore';
import { useSettingsStore } from '../../store/settingsStore';

export function Board() {
  const { boardSize } = useBoardSize();
  const { colors } = useTheme();

  const cells = useGameStore((state) => state.cells);
  const selectedCell = useGameStore((state) => state.selectedCell);
  const selectCell = useGameStore((state) => state.selectCell);
  const highlightSameNumbers = useSettingsStore((state) => state.highlightSameNumbers);

  // Get the value of the selected cell for highlighting same numbers
  const selectedValue = selectedCell ? cells[selectedCell.row]?.[selectedCell.col]?.value : 0;

  // Check if a cell is in the same row, column, or box as the selected cell
  const isHighlighted = (row: number, col: number): boolean => {
    if (!selectedCell) return false;

    const sameRow = row === selectedCell.row;
    const sameCol = col === selectedCell.col;
    const sameBox =
      Math.floor(row / 3) === Math.floor(selectedCell.row / 3) &&
      Math.floor(col / 3) === Math.floor(selectedCell.col / 3);

    return sameRow || sameCol || sameBox;
  };

  // Check if a cell has the same number as the selected cell
  const isSameNumber = (row: number, col: number): boolean => {
    if (!highlightSameNumbers || !selectedValue) return false;
    return cells[row][col].value === selectedValue;
  };

  if (cells.length === 0) {
    return (
      <View
        style={[
          styles.board,
          {
            width: boardSize,
            height: boardSize,
            borderColor: colors.borderStrong,
            backgroundColor: colors.surface,
          },
        ]}
      />
    );
  }

  return (
    <View
      style={[
        styles.board,
        {
          width: boardSize,
          height: boardSize,
          borderColor: colors.borderStrong,
        },
      ]}
    >
      {cells.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((cell, colIndex) => {
            const isSelected =
              selectedCell?.row === rowIndex && selectedCell?.col === colIndex;

            return (
              <Cell
                key={`${rowIndex}-${colIndex}`}
                value={cell.value}
                notes={cell.notes}
                isOriginal={cell.isOriginal}
                isSelected={isSelected}
                isHighlighted={isHighlighted(rowIndex, colIndex) && !isSelected}
                isSameNumber={isSameNumber(rowIndex, colIndex) && !isSelected}
                isError={cell.isError}
                row={rowIndex}
                col={colIndex}
                onPress={() => selectCell(rowIndex, colIndex)}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    borderWidth: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
  },
});
