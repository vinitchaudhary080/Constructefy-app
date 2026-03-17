import { env } from '@/config/env';
import { apiClient } from '@/services/api/client';
import type { AuthSession, LoginFormValues, OtpVerificationValues } from '@/types/auth';
import { delay } from '@/utils/delay';

const mockSession = (phoneNumber: string, countryCode: string): AuthSession => ({
  accessToken: 'mock-access-token',
  user: {
    id: 'usr_01',
    name: 'Alex Construct',
    email: `${countryCode.replace('+', '')}${phoneNumber}@constructefy.local`,
    phoneNumber: `${countryCode} ${phoneNumber}`,
  },
});

export const authService = {
  requestOtp: async (payload: LoginFormValues) => {
    if (env.useMockAuth) {
      await delay(650);
      return {
        verificationId: `mock-${payload.countryCode}-${payload.phoneNumber}`,
      };
    }

    const response = await apiClient.post<{ verificationId: string }>('/auth/request-otp', payload);
    return response.data;
  },
  verifyOtp: async (payload: OtpVerificationValues) => {
    if (env.useMockAuth) {
      await delay(900);
      return mockSession(payload.phoneNumber, payload.countryCode);
    }

    const response = await apiClient.post<AuthSession>('/auth/verify-otp', payload);
    return response.data;
  },
};
