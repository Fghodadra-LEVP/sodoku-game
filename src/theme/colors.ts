export const lightColors = {
  // Backgrounds
  background: '#FFFFFF',
  surface: '#F5F5F5',
  surfaceVariant: '#E8E8E8',

  // Text
  text: '#1A1A1A',
  textSecondary: '#666666',
  textMuted: '#999999',

  // Primary (blue)
  primary: '#2563EB',
  primaryLight: '#DBEAFE',

  // Error (red)
  error: '#DC2626',
  errorLight: '#FEE2E2',

  // Success (green)
  success: '#16A34A',
  successLight: '#DCFCE7',

  // Borders
  border: '#E5E5E5',
  borderStrong: '#CCCCCC',

  // Cell states
  cellOriginal: '#E2E8F0', // Given clues background
  cellHighlight: '#FEF3C7', // Same row/col/box
  cellSelected: '#BFDBFE', // Currently selected
  cellSameNumber: '#E0E7FF', // Same number highlight
};

export const darkColors = {
  // Backgrounds
  background: '#121212',
  surface: '#1E1E1E',
  surfaceVariant: '#2A2A2A',

  // Text
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  textMuted: '#666666',

  // Primary (blue)
  primary: '#3B82F6',
  primaryLight: '#1E3A5F',

  // Error (red)
  error: '#EF4444',
  errorLight: '#450A0A',

  // Success (green)
  success: '#22C55E',
  successLight: '#14532D',

  // Borders
  border: '#333333',
  borderStrong: '#555555',

  // Cell states
  cellOriginal: '#2D3748', // Given clues background
  cellHighlight: '#78350F', // Same row/col/box
  cellSelected: '#1E40AF', // Currently selected
  cellSameNumber: '#312E81', // Same number highlight
};

export type ColorScheme = typeof lightColors;
