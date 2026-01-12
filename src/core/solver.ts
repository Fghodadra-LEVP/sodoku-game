import { Grid, CellValue } from '../types';

/**
 * Find the next empty cell (value = 0) in the grid
 * Returns [row, col] or null if no empty cells
 */
function findEmptyCell(grid: Grid): [number, number] | null {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === 0) {
        return [row, col];
      }
    }
  }
  return null;
}

/**
 * Check if placing a number at a position is valid
 * Validates row, column, and 3x3 box constraints
 */
export function isValidPlacement(
  grid: Grid,
  row: number,
  col: number,
  num: number
): boolean {
  // Check row - number must not exist in the same row
  for (let c = 0; c < 9; c++) {
    if (grid[row][c] === num) return false;
  }

  // Check column - number must not exist in the same column
  for (let r = 0; r < 9; r++) {
    if (grid[r][col] === num) return false;
  }

  // Check 3x3 box - number must not exist in the same box
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (grid[r][c] === num) return false;
    }
  }

  return true;
}

/**
 * Recursive backtracking solver
 * Modifies the grid in place, returns true if solved
 */
function solveRecursive(grid: Grid): boolean {
  const empty = findEmptyCell(grid);
  if (!empty) return true; // All cells filled = solved

  const [row, col] = empty;

  // Try numbers 1-9
  for (let num = 1; num <= 9; num++) {
    if (isValidPlacement(grid, row, col, num)) {
      grid[row][col] = num as CellValue;

      if (solveRecursive(grid)) {
        return true;
      }

      grid[row][col] = 0; // Backtrack
    }
  }

  return false;
}

/**
 * Solve a Sudoku puzzle using backtracking
 * Returns the solved grid or null if unsolvable
 */
export function solve(grid: Grid): Grid | null {
  const copy = grid.map((row) => [...row]) as Grid;

  if (solveRecursive(copy)) {
    return copy;
  }
  return null;
}

/**
 * Count the number of solutions for a puzzle
 * Stops at the limit to avoid long computation
 * Used to verify unique solution when generating puzzles
 */
export function countSolutions(grid: Grid, limit = 2): number {
  const copy = grid.map((row) => [...row]) as Grid;
  let count = 0;

  function countRecursive(): boolean {
    const empty = findEmptyCell(copy);
    if (!empty) {
      count++;
      return count >= limit; // Stop early if limit reached
    }

    const [row, col] = empty;

    for (let num = 1; num <= 9; num++) {
      if (isValidPlacement(copy, row, col, num)) {
        copy[row][col] = num as CellValue;

        if (countRecursive()) return true;

        copy[row][col] = 0;
      }
    }

    return false;
  }

  countRecursive();
  return count;
}

/**
 * Create an empty 9x9 grid
 */
export function createEmptyGrid(): Grid {
  return Array(9)
    .fill(null)
    .map(() => Array(9).fill(0)) as Grid;
}
