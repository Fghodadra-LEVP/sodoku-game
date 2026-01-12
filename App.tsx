import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  View,
  SafeAreaView,
  ScrollView,
  Text,
  ActivityIndicator,
} from 'react-native';

// Theme and hooks
import { useTheme } from './src/theme';
import { useTimer } from './src/hooks/useTimer';
import { useKeyboardInput } from './src/hooks/useKeyboardInput';

// Store
import { useGameStore } from './src/store/gameStore';

// Components
import { Board } from './src/components/board/Board';
import { NumberPad } from './src/components/controls/NumberPad';
import { ActionBar } from './src/components/controls/ActionBar';
import { GameControls } from './src/components/controls/GameControls';
import { Timer } from './src/components/ui/Timer';
import { DifficultyBadge } from './src/components/ui/DifficultyPicker';
import { WinModal } from './src/components/ui/WinModal';
import { LeaderboardButton } from './src/components/ui/Leaderboard';
import { ThemeToggle } from './src/components/ui/ThemeToggle';

function GameScreen() {
  const { colors, isDark } = useTheme();
  const puzzle = useGameStore((state) => state.puzzle);
  const hasHydrated = useGameStore((state) => state._hasHydrated);

  // Initialize hooks
  useTimer();
  useKeyboardInput();

  // Show loading while hydrating from storage
  if (!hasHydrated) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Loading...</Text>
      </View>
    );
  }

  const hasPuzzle = puzzle.length > 0;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={[styles.title, { color: colors.text }]}>Sudoku</Text>
          </View>

          <View style={styles.headerRight}>
            <LeaderboardButton />
            <ThemeToggle />
          </View>
        </View>

        {/* Game Info Bar */}
        {hasPuzzle && (
          <View style={styles.infoBar}>
            <DifficultyBadge />
            <Timer />
            <View style={styles.placeholder} />
          </View>
        )}

        {/* Board */}
        <View style={styles.boardContainer}>
          {hasPuzzle ? (
            <Board />
          ) : (
            <View style={[styles.emptyState, { backgroundColor: colors.surface }]}>
              <Text style={styles.emptyEmoji}>🧩</Text>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                Ready to Play?
              </Text>
              <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                Start a new game to begin
              </Text>
            </View>
          )}
        </View>

        {/* Action Bar */}
        {hasPuzzle && (
          <View style={styles.section}>
            <ActionBar />
          </View>
        )}

        {/* Number Pad */}
        {hasPuzzle && (
          <View style={styles.section}>
            <NumberPad />
          </View>
        )}

        {/* Game Controls */}
        <View style={styles.section}>
          <GameControls />
        </View>
      </ScrollView>

      {/* Win Modal */}
      <WinModal />
    </SafeAreaView>
  );
}

export default function App() {
  return <GameScreen />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  infoBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  placeholder: {
    width: 60, // Match DifficultyBadge width for centering
  },
  boardContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyState: {
    width: 280,
    height: 280,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  emptyEmoji: {
    fontSize: 64,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  emptySubtitle: {
    fontSize: 14,
  },
  section: {
    marginBottom: 16,
  },
});
