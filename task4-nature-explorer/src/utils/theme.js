/**
 * Theme Constants
 * Centralized design tokens for the Nature Explorer app
 */

export const COLORS = {
  // Primary palette
  primary: '#4CAF50',
  primaryDark: '#2E7D32',
  primaryLight: '#81C784',

  // Accent colors
  accent: '#FF9800',
  accentDark: '#F57C00',
  gold: '#FFD700',
  coral: '#FF6B6B',

  // Background
  bgDark: '#1a1a2e',
  bgMedium: '#16213e',
  bgLight: '#0f3460',
  bgCard: 'rgba(255, 255, 255, 0.08)',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  textMuted: 'rgba(255, 255, 255, 0.4)',

  // Functional
  success: '#2ED573',
  warning: '#FFA502',
  error: '#FF6B6B',
  info: '#45AAF2',

  // Gradients (as arrays for LinearGradient)
  gradientPrimary: ['#4CAF50', '#2E7D32'],
  gradientAccent: ['#FF9800', '#F57C00'],
  gradientDark: ['#1a1a2e', '#16213e'],
  gradientMagic: ['#667eea', '#764ba2'],
  gradientSunrise: ['#f093fb', '#f5576c'],
  gradientOcean: ['#4facfe', '#00f2fe'],
};

export const FONTS = {
  regular: { fontSize: 16, color: COLORS.textPrimary },
  title: { fontSize: 32, fontWeight: '800', color: COLORS.textPrimary },
  subtitle: { fontSize: 20, fontWeight: '600', color: COLORS.textPrimary },
  caption: { fontSize: 14, color: COLORS.textSecondary },
  button: { fontSize: 20, fontWeight: '700', color: COLORS.textPrimary },
  emoji: { fontSize: 48 },
  emojiLarge: { fontSize: 80 },
  score: { fontSize: 28, fontWeight: '800', color: COLORS.gold },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  full: 999,
};

export const SHADOWS = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  button: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
};
