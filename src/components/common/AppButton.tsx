import type { PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/hooks/useAppTheme';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type AppButtonProps = PropsWithChildren<{
  disabled?: boolean;
  fullWidth?: boolean;
  loading?: boolean;
  onPress: () => void;
  variant?: ButtonVariant;
}>;

export const AppButton = ({
  children,
  disabled = false,
  fullWidth = true,
  loading = false,
  onPress,
  variant = 'primary',
}: AppButtonProps) => {
  const { theme } = useAppTheme();

  const backgroundColor =
    variant === 'primary'
      ? theme.colors.primary
      : variant === 'secondary'
        ? theme.colors.surfaceMuted
        : 'transparent';

  const borderColor = variant === 'ghost' ? theme.colors.border : backgroundColor;
  const textColor = variant === 'primary' ? theme.colors.white : theme.colors.text;

  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor,
          borderColor,
          borderRadius: theme.radius.md,
          opacity: pressed || disabled ? 0.8 : 1,
          width: fullWidth ? '100%' : 'auto',
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <View style={styles.content}>
          <Text
            style={[
              styles.label,
              {
                color: textColor,
                fontSize: theme.typography.fontSize.md,
                fontWeight: theme.typography.fontWeight.semiBold,
              },
            ]}
          >
            {children}
          </Text>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 56,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  content: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
  },
});
