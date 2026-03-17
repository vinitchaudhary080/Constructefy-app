import { env } from '@/config/env';
import { apiClient } from '@/services/api/client';
import type { AuthSession, LoginFormValues } from '@/types/auth';
import { delay } from '@/utils/delay';

const mockSession = (email: string): AuthSession => ({
  accessToken: 'mock-access-token',
  user: {
    id: 'usr_01',
    name: 'Alex Construct',
    email,
  },
});

export const authService = {
  signIn: async (payload: LoginFormValues) => {
    if (env.useMockAuth) {
      await delay(900);
      return mockSession(payload.email);
    }

    const response = await apiClient.post<AuthSession>('/auth/login', payload);
    return response.data;
  },
};
