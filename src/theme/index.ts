import { configureFonts, MD3LightTheme } from 'react-native-paper';
import { colors } from './colors';
import { fonts } from './fonts';

const paperFonts = configureFonts({
  config: {
    fontFamily: fonts.regular,
  },
});

export const appTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    onPrimary: colors.white,
    primaryContainer: colors.primaryLight,
    onPrimaryContainer: colors.primaryDark,
    secondary: colors.secondary,
    background: colors.background,
    surface: colors.surface,
    onSurface: colors.text,
    onSurfaceVariant: colors.textSecondary,
    outline: colors.border,
    error: colors.error,
  },
  fonts: paperFonts,
  roundness: 12,
};

export { colors, typography, spacing } from './colors';
export { fonts, fontForWeight, withFont } from './fonts';
