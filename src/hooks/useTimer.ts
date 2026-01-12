import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useGameStore } from '../store/gameStore';

export function useTimer(): void {
  const tick = useGameStore((state) => state.tick);
  const isPaused = useGameStore((state) => state.isPaused);
  const isComplete = useGameStore((state) => state.isComplete);
  const pause = useGameStore((state) => state.pause);
  const resume = useGameStore((state) => state.resume);
  const puzzle = useGameStore((state) => state.puzzle);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Handle app state changes (background/foreground)
  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active') {
        resume();
      } else {
        pause();
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, [pause, resume]);

  // Timer interval - only run if we have a puzzle
  useEffect(() => {
    // Don't run timer if no puzzle loaded or game is paused/complete
    if (!puzzle.length || isPaused || isComplete) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(tick, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [puzzle.length, isPaused, isComplete, tick]);
}

/**
 * Format seconds to MM:SS string
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
