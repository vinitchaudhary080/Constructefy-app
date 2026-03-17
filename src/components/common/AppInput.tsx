import { forwardRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';

import { useAppTheme } from '@/hooks/useAppTheme';

type AppInputProps = TextInputProps & {
  errorMessage?: string;
  label: string;
};

export const AppInput = forwardRef<TextInput, AppInputProps>(
  ({ errorMessage, label, secureTextEntry, ...props }, ref) => {
    const { theme } = useAppTheme();
    const [isSecureVisible, setIsSecureVisible] = useState(false);

    return (
      <View style={styles.wrapper}>
        <Text
          style={[
            styles.label,
            {
              color: theme.colors.text,
              fontSize: theme.typography.fontSize.sm,
              fontWeight: theme.typography.fontWeight.medium,
            },
          ]}
        >
          {label}
        </Text>

        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: theme.colors.surface,
              borderColor: errorMessage ? theme.colors.danger : theme.colors.border,
              borderRadius: theme.radius.md,
            },
          ]}
        >
          <TextInput
            ref={ref}
            placeholderTextColor={theme.colors.textMuted}
            secureTextEntry={secureTextEntry && !isSecureVisible}
            style={[
              styles.input,
              {
                color: theme.colors.text,
                fontSize: theme.typography.fontSize.md,
              },
            ]}
            {...props}
          />

          {secureTextEntry ? (
            <Pressable onPress={() => setIsSecureVisible((value) => !value)}>
              <Text
                style={{
                  color: theme.colors.primary,
                  fontWeight: theme.typography.fontWeight.medium,
                }}
              >
                {isSecureVisible ? 'Hide' : 'Show'}
              </Text>
            </Pressable>
          ) : null}
        </View>

        {errorMessage ? (
          <Text
            style={[
              styles.error,
              {
                color: theme.colors.danger,
                fontSize: theme.typography.fontSize.xs,
              },
            ]}
          >
            {errorMessage}
          </Text>
        ) : null}
      </View>
    );
  },
);

AppInput.displayName = 'AppInput';

const styles = StyleSheet.create({
  error: {
    marginTop: 6,
  },
  input: {
    flex: 1,
    minHeight: 54,
  },
  inputContainer: {
    alignItems: 'center',
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
  },
  label: {
    marginBottom: 8,
  },
  wrapper: {
    marginBottom: 16,
  },
});
