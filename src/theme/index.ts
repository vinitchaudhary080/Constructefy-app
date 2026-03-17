import { darkColors, lightColors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

export type ThemeColors = {
  [Key in keyof typeof lightColors]: string;
};

export type AppTheme = {
  colors: ThemeColors;
  spacing: typeof spacing;
  typography: typeof typography;
  radius: typeof radius;
};

export const lightTheme: AppTheme = {
  colors: lightColors,
  spacing,
  typography,
  radius,
};

export const darkTheme: AppTheme = {
  colors: darkColors,
  spacing,
  typography,
  radius,
};
