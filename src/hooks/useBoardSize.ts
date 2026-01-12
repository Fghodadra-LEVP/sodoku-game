import { useWindowDimensions } from 'react-native';
import { useMemo } from 'react';

interface BoardSizeResult {
  boardSize: number;
  cellSize: number;
  fontSize: number;
  notesFontSize: number;
}

export function useBoardSize(): BoardSizeResult {
  const { width, height } = useWindowDimensions();

  return useMemo(() => {
    // Leave room for header, controls, and number pad
    // Board should take roughly 50-55% of screen height on mobile
    const maxWidth = width - 32; // 16px padding on each side
    const maxHeight = Math.min(height * 0.5, 500); // Cap at 500px for large screens

    // Use the smaller dimension to ensure board fits
    const availableSize = Math.min(maxWidth, maxHeight);

    // Ensure clean division by 9
    const cellSize = Math.floor(availableSize / 9);
    const boardSize = cellSize * 9;

    return {
      boardSize,
      cellSize,
      fontSize: Math.floor(cellSize * 0.55),
      notesFontSize: Math.floor(cellSize * 0.25),
    };
  }, [width, height]);
}
