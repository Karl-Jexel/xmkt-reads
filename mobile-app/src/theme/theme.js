/**
 * Global Theme Utilities
 * Provides reusable styled components and theme helpers
 */

import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from './colors';

export const createThemeStyles = () => ({
  // Container styles
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  
  containerLight: {
    flex: 1,
    backgroundColor: COLORS.backgroundLight,
  },

  // Common patterns
  flexCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  spaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Header styles
  headerContainer: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    ...SHADOWS.medium,
  },

  headerText: {
    fontSize: TYPOGRAPHY.h2,
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textWhite,
    marginBottom: SPACING.md,
  },

  // Button base styles
  buttonBase: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },

  buttonPrimary: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },

  buttonText: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: TYPOGRAPHY.semiBold,
    color: COLORS.textWhite,
  },

  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonSecondaryText: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: TYPOGRAPHY.semiBold,
    color: COLORS.primary,
  },

  // Card styles
  card: {
    backgroundColor: COLORS.textWhite,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...SHADOWS.medium,
  },

  cardDark: {
    backgroundColor: COLORS.backgroundDark,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  // Input/Form styles
  input: {
    backgroundColor: COLORS.backgroundLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.medium,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textDark,
    marginBottom: SPACING.md,
  },

  inputFocused: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.textWhite,
  },

  // Text styles
  title: {
    fontSize: TYPOGRAPHY.h2,
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textDark,
  },

  subtitle: {
    fontSize: TYPOGRAPHY.h5,
    fontWeight: TYPOGRAPHY.semiBold,
    color: COLORS.textGray,
    marginBottom: SPACING.sm,
  },

  body: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: TYPOGRAPHY.regular,
    color: COLORS.textDark,
    lineHeight: 21,
  },

  bodySmall: {
    fontSize: TYPOGRAPHY.bodySmall,
    fontWeight: TYPOGRAPHY.regular,
    color: COLORS.textGrayLight,
  },

  caption: {
    fontSize: TYPOGRAPHY.caption,
    fontWeight: TYPOGRAPHY.regular,
    color: COLORS.textGrayLight,
  },

  // Badge styles
  badge: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.rounded,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    marginRight: SPACING.sm,
  },

  badgeText: {
    fontSize: TYPOGRAPHY.bodySmall,
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textWhite,
  },

  // List item
  listItem: {
    backgroundColor: COLORS.textWhite,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },

  // Error/Success states
  errorText: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.error,
    marginTop: SPACING.xs,
  },

  successText: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.success,
  },
});

export { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS };
