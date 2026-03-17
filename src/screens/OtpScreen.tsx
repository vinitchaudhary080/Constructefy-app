import { zodResolver } from '@hookform/resolvers/zod';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { SafeAreaView } from 'react-native-safe-area-context';
import { z } from 'zod';

import { BrandMark } from '@/components/home/BrandMark';
import { shellColors } from '@/constants/shell';
import { authService } from '@/services/api/auth.service';
import { useAppStore } from '@/store/auth.store';
import type { OtpVerificationValues } from '@/types/auth';
import type { RootStackScreenProps } from '@/types/navigation';

const otpSchema = z.object({
  code: z.string().length(6, 'Enter the 6-digit code').regex(/^\d+$/, 'Use digits only'),
});

export const OtpScreen = ({ navigation, route }: RootStackScreenProps<'Otp'>) => {
  const { countryCode, phoneNumber } = route.params;
  const setSession = useAppStore((state) => state.setSession);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(30);
  const inputRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Pick<OtpVerificationValues, 'code'>>({
    defaultValues: {
      code: '',
    },
    resolver: zodResolver(otpSchema),
  });

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (resendCountdown <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      setResendCountdown((current) => current - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendCountdown]);

  const handleVerify = handleSubmit(async ({ code }) => {
    try {
      setIsSubmitting(true);
      const session = await authService.verifyOtp({
        code,
        countryCode,
        phoneNumber,
      });
      setSession(session);
      navigation.replace('MainTabs', { screen: 'HomeTab' });
    } catch {
      Alert.alert('Verification failed', 'Please check the code and try again.');
    } finally {
      setIsSubmitting(false);
    }
  });

  const handleResend = async () => {
    if (resendCountdown > 0) {
      return;
    }

    await authService.requestOtp({ countryCode, phoneNumber });
    setResendCountdown(30);
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <BrandMark />
        <Text style={styles.brand}>constructefy</Text>
      </View>

      <View style={styles.hero}>
        <Image
          resizeMode="contain"
          source={require('../../assets/logincricle.png')}
          style={styles.heroImage}
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Verify your account</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code we sent to your phone number {countryCode} {phoneNumber}.
        </Text>

        <Controller
          control={control}
          name="code"
          render={({ field: { onBlur, onChange, value } }) => (
            <View>
              <Pressable onPress={() => inputRef.current?.focus()} style={styles.otpRow}>
                {Array.from({ length: 6 }).map((_, index) => (
                  <View key={`otp-${index}`} style={styles.otpBox}>
                    <Text style={styles.otpDigit}>{value[index] ?? '0'}</Text>
                  </View>
                ))}
              </Pressable>

              <TextInput
                ref={inputRef}
                keyboardAppearance="dark"
                keyboardType="number-pad"
                maxLength={6}
                onBlur={onBlur}
                onChangeText={(nextValue) => onChange(nextValue.replace(/\D/g, ''))}
                style={styles.hiddenInput}
                value={value}
              />

              {errors.code?.message ? (
                <Text style={styles.errorText}>{errors.code.message}</Text>
              ) : null}
            </View>
          )}
        />

        <Pressable
          disabled={isSubmitting}
          onPress={handleVerify}
          style={({ pressed }) => [
            styles.ctaButton,
            {
              opacity: pressed || isSubmitting ? 0.9 : 1,
            },
          ]}
        >
          <Text style={styles.ctaText}>{isSubmitting ? 'Verifying...' : 'Verify'}</Text>
        </Pressable>

        <View style={styles.resendRow}>
          <Text style={styles.resendLabel}>Didn’t receive a code?</Text>
          <Pressable onPress={handleResend}>
            <Text style={styles.resendAction}>
              {resendCountdown > 0 ? `Resend in ${resendCountdown}s` : 'Resend now'}
            </Text>
          </Pressable>
        </View>
      </View>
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
  content: {
    marginTop: -14,
    paddingHorizontal: 16,
  },
  ctaButton: {
    alignItems: 'center',
    backgroundColor: shellColors.accent,
    borderRadius: 999,
    justifyContent: 'center',
    marginTop: 24,
    minHeight: 50,
    shadowColor: shellColors.accent,
    shadowOffset: {
      height: 0,
      width: 0,
    },
    shadowOpacity: 0.45,
    shadowRadius: 18,
  },
  ctaText: {
    color: shellColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  errorText: {
    color: '#FF857A',
    fontSize: 12,
    marginTop: 8,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  hero: {
    alignItems: 'center',
    height: 190,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroImage: {
    alignSelf: 'center',
    height: 290,
    marginTop: 28,
    opacity: 0.78,
    width: 340,
  },
  hiddenInput: {
    height: 0,
    opacity: 0,
    position: 'absolute',
    width: 0,
  },
  otpBox: {
    alignItems: 'center',
    backgroundColor: '#2A2A2D',
    borderRadius: 10,
    height: 48,
    justifyContent: 'center',
    width: 50,
  },
  otpDigit: {
    color: shellColors.textMuted,
    fontSize: 22,
    fontWeight: '500',
  },
  otpRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    marginBottom: 24,
  },
  resendAction: {
    color: '#2196F3',
    fontSize: 16,
  },
  resendLabel: {
    color: shellColors.textMuted,
    fontSize: 15,
  },
  resendRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 24,
  },
  safeArea: {
    backgroundColor: '#111216',
    flex: 1,
  },
  subtitle: {
    color: shellColors.textMuted,
    fontSize: 15,
    lineHeight: 24,
    marginTop: 10,
    maxWidth: 330,
  },
  title: {
    color: shellColors.text,
    fontSize: 18,
    fontWeight: '700',
  },
});
