import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandMark } from '@/components/home/BrandMark';
import { shellColors } from '@/constants/shell';
import { useAppHydration } from '@/hooks/useAppHydration';
import type { RootStackScreenProps } from '@/types/navigation';

export const SplashRoute = ({ navigation }: RootStackScreenProps<'Splash'>) => {
  const hasHydrated = useAppHydration();

  const handleContinue = () => {
    if (!hasHydrated) {
      return;
    }

    navigation.replace('Login');
  };

  const buttonLabel = hasHydrated ? 'Continue' : 'Loading...';

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <BrandMark />
        <Text style={styles.brand}>constructefy</Text>
      </View>

      <View style={styles.heroFrame}>
        <Image
          resizeMode="contain"
          source={require('../../assets/splashimage.png')}
          style={styles.heroImage}
        />
      </View>

      <View style={styles.copyBlock}>
        <Text style={styles.title}>Welcome to Constructefy</Text>
        <Text style={styles.subtitle}>
          One stop solution to get all the details effortlessly on-site.
        </Text>
      </View>

      <Pressable
        disabled={!hasHydrated}
        onPress={handleContinue}
        style={({ pressed }) => [
          styles.ctaButton,
          {
            opacity: pressed || !hasHydrated ? 0.88 : 1,
          },
        ]}
      >
        <Text style={styles.ctaText}>{buttonLabel}</Text>
      </Pressable>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  brand: {
    color: shellColors.text,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  copyBlock: {
    marginTop: 34,
    paddingHorizontal: 16,
  },
  ctaButton: {
    alignItems: 'center',
    backgroundColor: shellColors.accent,
    borderRadius: 999,
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 26,
    minHeight: 56,
  },
  ctaText: {
    color: shellColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  heroFrame: {
    alignItems: 'center',
    backgroundColor: '#131418',
    height: 420,
    justifyContent: 'center',
    marginTop: 12,
    overflow: 'hidden',
    width: '100%',
  },
  heroImage: {
    height: 390,
    width: '100%',
  },
  safeArea: {
    backgroundColor: '#111216',
    flex: 1,
    paddingBottom: 22,
  },
  subtitle: {
    color: shellColors.textMuted,
    fontSize: 16,
    lineHeight: 28,
    marginTop: 10,
    maxWidth: 310,
  },
  title: {
    color: shellColors.text,
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
});
