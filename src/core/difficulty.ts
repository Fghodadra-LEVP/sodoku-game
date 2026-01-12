import { Difficulty, DifficultyConfig } from '../types';

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyConfig> = {
  easy: {
    cluesMin: 36,
    cluesMax: 45,
    hints: 5,
    label: 'Easy',
  },
  medium: {
    cluesMin: 28,
    cluesMax: 35,
    hints: 3,
    label: 'Medium',
  },
  hard: {
    cluesMin: 22,
    cluesMax: 27,
    hints: 1,
    label: 'Hard',
  },
};
