import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { SafeAreaView } from 'react-native-safe-area-context';
import { z } from 'zod';

import { BrandMark } from '@/components/home/BrandMark';
import { shellColors } from '@/constants/shell';
import { authService } from '@/services/api/auth.service';
import type { LoginFormValues } from '@/types/auth';
import type { RootStackScreenProps } from '@/types/navigation';

const loginSchema = z.object({
  countryCode: z.string().min(1),
  phoneNumber: z
    .string()
    .min(8, 'Enter a valid phone number')
    .max(15, 'Phone number is too long')
    .regex(/^\d+$/, 'Use digits only'),
});

const socialProviders = [
  { id: 'google', label: 'Google', kind: 'google' },
  { id: 'apple', label: 'Apple', kind: 'apple' },
  { id: 'microsoft', label: 'Microsoft', kind: 'microsoft' },
  { id: 'constructefy', label: 'Constructefy', kind: 'constructefy' },
  { id: 'azure', label: 'Azure', kind: 'azure' },
] as const;

const SocialIcon = ({ kind }: { kind: (typeof socialProviders)[number]['kind'] }) => {
  switch (kind) {
    case 'google':
      return <Text style={[styles.socialLetter, { color: '#EA4335' }]}>G</Text>;
    case 'apple':
      return <Ionicons color={shellColors.text} name="logo-apple" size={22} />;
    case 'microsoft':
      return <MaterialCommunityIcons color="#FBBF24" name="microsoft-windows" size={22} />;
    case 'constructefy':
      return <MaterialCommunityIcons color={shellColors.text} name="cube-outline" size={22} />;
    case 'azure':
      return <MaterialCommunityIcons color="#0A66FF" name="alpha-a-box-outline" size={22} />;
    default:
      return null;
  }
};

export const LoginScreen = ({ navigation }: RootStackScreenProps<'Login'>) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      countryCode: '+1',
      phoneNumber: '4155550147',
    },
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      setIsSubmitting(true);
      await authService.requestOtp(values);
      navigation.navigate('Otp', values);
    } catch {
      Alert.alert('Login failed', 'Check your phone number or API configuration and try again.');
    } finally {
      setIsSubmitting(false);
    }
  });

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
        <Text style={styles.title}>Login or Sign Up</Text>
        <Text style={styles.subtitle}>
          Enter your phone number to receive an OTP for verification purposes.
        </Text>

        <Controller
          control={control}
          name="phoneNumber"
          render={({ field: { onBlur, onChange, value } }) => (
            <View>
              <View style={styles.inputRow}>
                <Controller
                  control={control}
                  name="countryCode"
                  render={({ field: { value: codeValue } }) => (
                    <View style={styles.countryBox}>
                      <Text style={styles.flag}>🇺🇸</Text>
                      <Text style={styles.countryCode}>{codeValue}</Text>
                      <Ionicons color={shellColors.textMuted} name="chevron-down" size={16} />
                    </View>
                  )}
                />

                <View style={styles.phoneBox}>
                  <TextInput
                    keyboardAppearance="dark"
                    keyboardType="number-pad"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    placeholder="Phone Number"
                    placeholderTextColor={shellColors.textMuted}
                    style={styles.phoneInput}
                    value={value}
                  />
                </View>
              </View>

              {errors.phoneNumber?.message ? (
                <Text style={styles.errorText}>{errors.phoneNumber.message}</Text>
              ) : null}
            </View>
          )}
        />

        <Pressable
          disabled={isSubmitting}
          onPress={onSubmit}
          style={({ pressed }) => [
            styles.ctaButton,
            {
              opacity: pressed || isSubmitting ? 0.9 : 1,
            },
          ]}
        >
          <Text style={styles.ctaText}>{isSubmitting ? 'Please wait...' : 'Continue'}</Text>
        </Pressable>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialRow}>
          {socialProviders.map((provider) => (
            <Pressable key={provider.id} style={styles.socialButton}>
              <SocialIcon kind={provider.kind} />
            </Pressable>
          ))}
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
  countryBox: {
    alignItems: 'center',
    backgroundColor: '#2A2A2D',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 8,
    minHeight: 48,
    paddingHorizontal: 14,
  },
  countryCode: {
    color: shellColors.textMuted,
    fontSize: 18,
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
  dividerLine: {
    backgroundColor: '#585B62',
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
  dividerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    marginTop: 28,
  },
  dividerText: {
    color: shellColors.textMuted,
    fontSize: 15,
  },
  errorText: {
    color: '#FF857A',
    fontSize: 12,
    marginTop: 8,
  },
  flag: {
    fontSize: 22,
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
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 24,
  },
  phoneBox: {
    backgroundColor: '#2A2A2D',
    borderRadius: 12,
    flex: 1,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  phoneInput: {
    color: shellColors.text,
    fontSize: 16,
    paddingVertical: 0,
  },
  safeArea: {
    backgroundColor: '#111216',
    flex: 1,
  },
  socialButton: {
    alignItems: 'center',
    backgroundColor: '#27282C',
    borderRadius: 16,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  socialLetter: {
    fontSize: 24,
    fontWeight: '700',
  },
  socialRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 38,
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
