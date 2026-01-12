import { useEffect } from 'react';
import { Platform } from 'react-native';
import { useGameStore } from '../store/gameStore';

export function useKeyboardInput(): void {
  const selectedCell = useGameStore((state) => state.selectedCell);
  const setNumber = useGameStore((state) => state.setNumber);
  const toggleNote = useGameStore((state) => state.toggleNote);
  const notesMode = useGameStore((state) => state.notesMode);
  const undo = useGameStore((state) => state.undo);
  const clearCell = useGameStore((state) => state.clearCell);
  const toggleNotesMode = useGameStore((state) => state.toggleNotesMode);

  useEffect(() => {
    // Only enable keyboard input on web
    if (Platform.OS !== 'web') return;

    function handleKeyDown(e: KeyboardEvent) {
      // Don't handle if no cell is selected
      if (!selectedCell) return;

      // Numbers 1-9
      if (e.key >= '1' && e.key <= '9') {
        e.preventDefault();
        const num = parseInt(e.key, 10);
        if (notesMode) {
          toggleNote(num);
        } else {
          setNumber(num);
        }
        return;
      }

      // Delete/Backspace to clear
      if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        e.preventDefault();
        clearCell();
        return;
      }

      // Ctrl+Z for undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        undo();
        return;
      }

      // N or P for notes mode toggle
      if (e.key === 'n' || e.key === 'N' || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        toggleNotesMode();
        return;
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCell, setNumber, toggleNote, notesMode, undo, clearCell, toggleNotesMode]);
}
