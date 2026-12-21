/**
 * Design System - Ported from Frontend
 * Color palette and typography following the existing xmkt design
 */

export const COLORS = {
  // Primary Blues (from your frontend products & store design)
  primary: '#0077B6',
  primaryDark: '#023E8A',
  primaryLight: '#00B4D8',
  primaryLighter: '#48CAE4',
  primaryLightest: '#CAF0F8',

  // Accent Colors
  accent: '#FFD700', // Gold for highlights
  accentAlt: '#0096C7',

  // Background & Neutral
  background: '#03045E',
  backgroundDark: '#1a1a1a',
  backgroundLight: '#F5F9FC',
  surfaceLight: '#f9f9f9',

  // Text Colors
  textDark: '#03045E',
  textLight: '#CAF0F8',
  textWhite: '#FFFFFF',
  textGray: '#666666',
  textGrayLight: '#999999',
  textGrayLighter: '#E5E5E5',

  // Border & Shadows
  border: 'rgba(0, 119, 182, 0.15)',
  borderDark: '#333333',
  shadowColor: 'rgba(0, 119, 182, 0.1)',

  // Status Colors
  success: '#4caf50',
  error: '#d32f2f',
  warning: '#ff9800',
};

export const GRADIENTS = {
  // Primary gradient (buttons, headers)
  primary: ['#0077B6', '#0096C7'],
  
  // Background gradient
  background: ['#03045E', '#023E8A'],
  
  // Accent gradient
  accent: ['#0077B6', '#00B4D8'],
};

export const TYPOGRAPHY = {
  // Font sizes (relative to screen scale)
  h1: 32,
  h2: 28,
  h3: 24,
  h4: 20,
  h5: 18,
  h6: 16,
  body: 14,
  bodySmall: 12,
  caption: 11,

  // Size aliases for easier access
  size: {
    xs: 11,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 24,
    xxxl: 32,
  },

  // Font weights
  thin: '100',
  light: '300',
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
  extraBold: '800',

  // Font families (system fonts, cross-platform)
  fontFamily: 'Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, System Font, sans-serif',
  fontFamilyBold: 'Segoe UI Bold, Roboto Bold, System Font Bold, sans-serif',
};

export const SPACING = {
  // Spacing scale (8px base)
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BORDER_RADIUS = {
  small: 4,
  medium: 8,
  large: 12,
  xlarge: 16,
  rounded: 999, // For pill-shaped buttons
};

export const SHADOWS = {
  // iOS/Android shadow configs
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 3,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 9.65,
    elevation: 8,
  },
};
