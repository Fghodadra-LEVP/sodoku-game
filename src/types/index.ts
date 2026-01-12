// Cell value: 0 means empty, 1-9 are valid numbers
export type CellValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

// 9x9 grid of cell values
export type Grid = CellValue[][];

// Difficulty levels
export type Difficulty = 'easy' | 'medium' | 'hard';

// Configuration for each difficulty level
export interface DifficultyConfig {
  cluesMin: number;
  cluesMax: number;
  hints: number;
  label: string;
}

// Cell metadata for UI
export interface Cell {
  value: CellValue;
  isOriginal: boolean; // Given clue (not editable)
  notes: number[]; // Pencil marks (1-9)
  isError: boolean; // Highlight conflicts
}

// History entry for undo/redo
export interface HistoryEntry {
  grid: Grid;
  cells: Cell[][];
}

// Best times for leaderboard
export interface BestTimes {
  easy: number | null;
  medium: number | null;
  hard: number | null;
}

// Theme type
export type ThemeMode = 'light' | 'dark' | 'system';

// Position on the board
export interface Position {
  row: number;
  col: number;
}
