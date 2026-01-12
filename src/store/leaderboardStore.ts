import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BestTimes, Difficulty } from '../types';

interface LeaderboardState {
  bestTimes: BestTimes;
}

interface LeaderboardActions {
  recordTime: (difficulty: Difficulty, time: number) => boolean; // Returns true if new best
  clearBestTime: (difficulty: Difficulty) => void;
  clearAllBestTimes: () => void;
}

type LeaderboardStore = LeaderboardState & LeaderboardActions;

export const useLeaderboardStore = create<LeaderboardStore>()(
  persist(
    (set, get) => ({
      // Initial state
      bestTimes: {
        easy: null,
        medium: null,
        hard: null,
      },

      // Actions
      recordTime: (difficulty, time) => {
        const currentBest = get().bestTimes[difficulty];
        const isNewBest = currentBest === null || time < currentBest;

        if (isNewBest) {
          set((state) => ({
            bestTimes: {
              ...state.bestTimes,
              [difficulty]: time,
            },
          }));
        }

        return isNewBest;
      },

      clearBestTime: (difficulty) => {
        set((state) => ({
          bestTimes: {
            ...state.bestTimes,
            [difficulty]: null,
          },
        }));
      },

      clearAllBestTimes: () => {
        set({
          bestTimes: {
            easy: null,
            medium: null,
            hard: null,
          },
        });
      },
    }),
    {
      name: 'sudoku-leaderboard',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
