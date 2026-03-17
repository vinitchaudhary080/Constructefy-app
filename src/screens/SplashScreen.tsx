import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/common/Screen';
import { useAppHydration } from '@/hooks/useAppHydration';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useAppStore } from '@/store/auth.store';
import type { RootStackScreenProps } from '@/types/navigation';

export const SplashRoute = ({ navigation }: RootStackScreenProps<'Splash'>) => {
  const { theme } = useAppTheme();
  const hasHydrated = useAppHydration();
  const accessToken = useAppStore((state) => state.accessToken);
  const hasCompletedOnboarding = useAppStore((state) => state.hasCompletedOnboarding);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    const timer = setTimeout(() => {
      if (!hasCompletedOnboarding) {
        navigation.replace('Onboarding');
        return;
      }

      if (!accessToken) {
        navigation.replace('Login');
        return;
      }

      navigation.replace('MainTabs', { screen: 'HomeTab' });
    }, 800);

    return () => clearTimeout(timer);
  }, [accessToken, hasCompletedOnboarding, hasHydrated, navigation]);

  return (
    <Screen>
      <View style={styles.container}>
        <View
          style={[
            styles.brandCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.xl,
              shadowColor: theme.colors.shadow,
            },
          ]}
        >
          <Text
            style={[
              styles.brandEyebrow,
              {
                color: theme.colors.primary,
                fontSize: theme.typography.fontSize.sm,
                fontWeight: theme.typography.fontWeight.semiBold,
              },
            ]}
          >
            FIELD OPS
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
            Constructefy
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
            Project-ready Expo starter for scalable mobile products.
          </Text>
          <ActivityIndicator color={theme.colors.primary} size="large" />
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  brandCard: {
    borderWidth: 1,
    gap: 14,
    padding: 28,
    shadowOffset: {
      height: 18,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 28,
  },
  brandEyebrow: {
    letterSpacing: 2,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  subtitle: {
    lineHeight: 24,
    marginBottom: 8,
  },
  title: {
    letterSpacing: -0.5,
  },
});
