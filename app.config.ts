import type { ConfigContext, ExpoConfig } from 'expo/config';

import type { AppConfigExtra, AppEnv } from './src/types/env';

const APP_SLUG = 'constructefy-app';

const getString = (value: string | undefined, fallback: string) => value ?? fallback;

const getBoolean = (value: string | undefined, fallback: boolean) => {
  if (value === undefined) {
    return fallback;
  }

  return value.toLowerCase() === 'true';
};

const getNumber = (value: string | undefined, fallback: number) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export default ({ config }: ConfigContext): ExpoConfig => {
  const appEnv = getString(process.env.EXPO_PUBLIC_APP_ENV, 'development') as AppEnv;
  const appName = getString(process.env.EXPO_PUBLIC_APP_NAME, 'Constructefy');
  const extra: AppConfigExtra = {
    appName,
    appEnv,
    apiBaseUrl: getString(
      process.env.EXPO_PUBLIC_API_BASE_URL,
      'https://api.constructefy.example.com',
    ),
    useMockAuth: getBoolean(process.env.EXPO_PUBLIC_USE_MOCK_AUTH, true),
    requestTimeout: getNumber(process.env.EXPO_PUBLIC_REQUEST_TIMEOUT, 10000),
  };

  return {
    ...config,
    name: appEnv === 'production' ? appName : `${appName} (${appEnv})`,
    slug: APP_SLUG,
    version: '1.0.0',
    orientation: 'portrait',
    scheme: 'constructefy',
    userInterfaceStyle: 'automatic',
    icon: './assets/icon.png',
    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#F4F7FB',
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.constructefy.app',
    },
    android: {
      package: 'com.constructefy.app',
      adaptiveIcon: {
        backgroundColor: '#F4F7FB',
        foregroundImage: './assets/android-icon-foreground.png',
        backgroundImage: './assets/android-icon-background.png',
        monochromeImage: './assets/android-icon-monochrome.png',
      },
      predictiveBackGestureEnabled: false,
    },
    web: {
      favicon: './assets/favicon.png',
    },
    extra,
  };
};
