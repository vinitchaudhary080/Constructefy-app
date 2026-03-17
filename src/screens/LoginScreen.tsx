import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { AppButton } from '@/components/common/AppButton';
import { AppInput } from '@/components/common/AppInput';
import { Screen } from '@/components/common/Screen';
import { env } from '@/config/env';
import { useAppTheme } from '@/hooks/useAppTheme';
import { authService } from '@/services/api/auth.service';
import { useAppStore } from '@/store/auth.store';
import type { LoginFormValues } from '@/types/auth';
import type { RootStackScreenProps } from '@/types/navigation';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const LoginScreen = ({ navigation }: RootStackScreenProps<'Login'>) => {
  const { theme } = useAppTheme();
  const setSession = useAppStore((state) => state.setSession);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: 'demo@constructefy.com',
      password: 'Password@123',
    },
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      setIsSubmitting(true);
      const session = await authService.signIn(values);
      setSession(session);
      navigation.replace('MainTabs', { screen: 'HomeTab' });
    } catch {
      Alert.alert('Login failed', 'Check your credentials or API configuration and try again.');
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <Screen scroll>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text
            style={[
              styles.title,
              {
                color: theme.colors.text,
                fontSize: theme.typography.fontSize.xxl,
                fontWeight: theme.typography.fontWeight.bold,
              },
            ]}
          >
            Sign in
          </Text>
          <Text
            style={[
              styles.subtitle,
              {
                color: theme.colors.textMuted,
                fontSize: theme.typography.fontSize.md,
              },
            ]}
          >
            React Hook Form + Zod are wired here. Mock auth is currently{' '}
            {env.useMockAuth ? 'enabled' : 'disabled'}.
          </Text>
        </View>

        <View
          style={[
            styles.formCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.xl,
              shadowColor: theme.colors.shadow,
            },
          ]}
        >
          <Controller
            control={control}
            name="email"
            render={({ field: { onBlur, onChange, value } }) => (
              <AppInput
                autoCapitalize="none"
                autoComplete="email"
                errorMessage={errors.email?.message}
                keyboardType="email-address"
                label="Email"
                onBlur={onBlur}
                onChangeText={onChange}
                placeholder="john@company.com"
                value={value}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onBlur, onChange, value } }) => (
              <AppInput
                autoCapitalize="none"
                errorMessage={errors.password?.message}
                label="Password"
                onBlur={onBlur}
                onChangeText={onChange}
                placeholder="Enter your password"
                secureTextEntry
                value={value}
              />
            )}
          />

          <AppButton loading={isSubmitting} onPress={onSubmit}>
            Continue
          </AppButton>

          <Text
            style={[
              styles.helperText,
              {
                color: theme.colors.textMuted,
                fontSize: theme.typography.fontSize.sm,
              },
            ]}
          >
            Demo credentials are prefilled for faster local testing.
          </Text>
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  formCard: {
    borderWidth: 1,
    marginTop: 28,
    padding: 22,
    shadowOffset: {
      height: 18,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 30,
  },
  header: {
    gap: 10,
  },
  helperText: {
    marginTop: 14,
    textAlign: 'center',
  },
  subtitle: {
    lineHeight: 24,
  },
  title: {
    letterSpacing: -0.5,
  },
});
