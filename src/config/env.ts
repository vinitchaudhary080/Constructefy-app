import Constants from 'expo-constants';
import { z } from 'zod';

import type { AppConfigExtra } from '@/types/env';

const envSchema = z.object({
  appName: z.string().min(1),
  appEnv: z.enum(['development', 'staging', 'production']),
  apiBaseUrl: z.string().url(),
  useMockAuth: z.boolean(),
  requestTimeout: z.number().positive(),
});

const parsedEnv = envSchema.safeParse((Constants.expoConfig?.extra ?? {}) as AppConfigExtra);

if (!parsedEnv.success) {
  throw new Error(
    `Invalid app configuration: ${parsedEnv.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join(', ')}`,
  );
}

export const env = parsedEnv.data;
