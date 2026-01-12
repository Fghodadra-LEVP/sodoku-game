import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode } from '../types';

interface SettingsState {
  theme: ThemeMode;
  highlightSameNumbers: boolean;
  showErrors: boolean;
  hapticFeedback: boolean;
}

interface SettingsActions {
  setTheme: (theme: ThemeMode) => void;
  toggleHighlightSameNumbers: () => void;
  toggleShowErrors: () => void;
  toggleHapticFeedback: () => void;
}

type SettingsStore = SettingsState & SettingsActions;

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      // Initial state
      theme: 'system',
      highlightSameNumbers: true,
      showErrors: true,
      hapticFeedback: true,

      // Actions
      setTheme: (theme) => set({ theme }),
      toggleHighlightSameNumbers: () =>
        set((s) => ({ highlightSameNumbers: !s.highlightSameNumbers })),
      toggleShowErrors: () => set((s) => ({ showErrors: !s.showErrors })),
      toggleHapticFeedback: () =>
        set((s) => ({ hapticFeedback: !s.hapticFeedback })),
    }),
    {
      name: 'sudoku-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
