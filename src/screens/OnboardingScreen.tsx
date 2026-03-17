import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/common/AppButton';
import { Screen } from '@/components/common/Screen';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useAppStore } from '@/store/auth.store';
import type { RootStackScreenProps } from '@/types/navigation';

const onboardingPoints = [
  'Structured navigation and feature boundaries.',
  'Validated forms, API layer, and persisted app state.',
  'Reusable theme tokens and scalable UI primitives.',
];

export const OnboardingScreen = ({ navigation }: RootStackScreenProps<'Onboarding'>) => {
  const { theme } = useAppTheme();
  const completeOnboarding = useAppStore((state) => state.completeOnboarding);

  const handleContinue = () => {
    completeOnboarding();
    navigation.replace('Login');
  };

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text
          style={[
            styles.eyebrow,
            {
              color: theme.colors.primary,
              fontSize: theme.typography.fontSize.sm,
              fontWeight: theme.typography.fontWeight.semiBold,
            },
          ]}
        >
          WELCOME
        </Text>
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
          A production-ready React Native baseline.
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
          This starter keeps app state, form logic, navigation, and shared UI clean from day one.
        </Text>
      </View>

      <View style={styles.cardList}>
        {onboardingPoints.map((point, index) => (
          <View
            key={point}
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radius.lg,
              },
            ]}
          >
            <Text
              style={[
                styles.cardIndex,
                {
                  color: theme.colors.primary,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.bold,
                },
              ]}
            >
              0{index + 1}
            </Text>
            <Text
              style={[
                styles.cardText,
                {
                  color: theme.colors.text,
                  fontSize: theme.typography.fontSize.md,
                  lineHeight: theme.typography.lineHeight.md,
                },
              ]}
            >
              {point}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <AppButton onPress={handleContinue}>Continue to login</AppButton>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    gap: 10,
    padding: 20,
  },
  cardIndex: {
    letterSpacing: 1,
  },
  cardList: {
    gap: 14,
    marginTop: 32,
  },
  cardText: {
    maxWidth: '92%',
  },
  eyebrow: {
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 32,
  },
  header: {
    marginTop: 12,
  },
  subtitle: {
    lineHeight: 24,
    marginTop: 12,
  },
  title: {
    letterSpacing: -0.5,
  },
});
