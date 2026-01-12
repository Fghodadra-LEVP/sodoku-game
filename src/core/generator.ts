import { Grid, CellValue, Difficulty } from '../types';
import { isValidPlacement, countSolutions, createEmptyGrid } from './solver';
import { DIFFICULTY_CONFIG } from './difficulty';

/**
 * Shuffle an array in place using Fisher-Yates algorithm
 */
function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Get a random integer between min and max (inclusive)
 */
function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Fill a 3x3 box with numbers 1-9 in random order
 */
function fillBox(grid: Grid, startRow: number, startCol: number): void {
  const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  let idx = 0;
  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      grid[r][c] = numbers[idx++] as CellValue;
    }
  }
}

/**
 * Recursive solver that tries numbers in random order
 * Used for generating complete grids
 */
function solveRandomized(grid: Grid): boolean {
  // Find empty cell
  let emptyCell: [number, number] | null = null;
  for (let row = 0; row < 9 && !emptyCell; row++) {
    for (let col = 0; col < 9 && !emptyCell; col++) {
      if (grid[row][col] === 0) {
        emptyCell = [row, col];
      }
    }
  }

  if (!emptyCell) return true; // Solved

  const [row, col] = emptyCell;
  const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);

  for (const num of numbers) {
    if (isValidPlacement(grid, row, col, num)) {
      grid[row][col] = num as CellValue;

      if (solveRandomized(grid)) {
        return true;
      }

      grid[row][col] = 0;
    }
  }

  return false;
}

/**
 * Generate a complete valid Sudoku grid
 */
export function generateFullGrid(): Grid {
  const grid = createEmptyGrid();

  // Fill the three diagonal 3x3 boxes first (they don't affect each other)
  // This speeds up the solver
  fillBox(grid, 0, 0);
  fillBox(grid, 3, 3);
  fillBox(grid, 6, 6);

  // Solve the rest using randomized backtracking
  solveRandomized(grid);

  return grid;
}

/**
 * Create a puzzle by removing numbers from a complete grid
 * Ensures the puzzle has a unique solution
 */
export function generatePuzzle(difficulty: Difficulty): {
  puzzle: Grid;
  solution: Grid;
} {
  const solution = generateFullGrid();
  const puzzle = solution.map((row) => [...row]) as Grid;

  const config = DIFFICULTY_CONFIG[difficulty];
  const targetClues = randomBetween(config.cluesMin, config.cluesMax);
  const totalCells = 81;
  const toRemove = totalCells - targetClues;

  // Get all cell positions and shuffle them
  const positions: [number, number][] = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      positions.push([r, c]);
    }
  }
  shuffleArray(positions);

  let removed = 0;

  for (const [row, col] of positions) {
    if (removed >= toRemove) break;

    const backup = puzzle[row][col];
    puzzle[row][col] = 0;

    // Verify puzzle still has unique solution
    if (countSolutions(puzzle) !== 1) {
      puzzle[row][col] = backup; // Restore if not unique
    } else {
      removed++;
    }
  }

  return { puzzle, solution };
}

/**
 * Count the number of clues (non-zero cells) in a grid
 */
export function countClues(grid: Grid): number {
  let count = 0;
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (grid[r][c] !== 0) count++;
    }
  }
  return count;
}
