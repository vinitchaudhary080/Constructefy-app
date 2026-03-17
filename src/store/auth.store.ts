import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { STORAGE_KEYS } from '@/constants/storage';
import type { AuthSession } from '@/types/auth';

type AuthState = {
  accessToken: string | null;
  hasCompletedOnboarding: boolean;
  hasHydrated: boolean;
  user: AuthSession['user'] | null;
  completeOnboarding: () => void;
  logout: () => void;
  resetOnboarding: () => void;
  setHasHydrated: (value: boolean) => void;
  setSession: (session: AuthSession) => void;
};

export const useAppStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      hasCompletedOnboarding: false,
      hasHydrated: false,
      user: null,
      completeOnboarding: () => {
        set({ hasCompletedOnboarding: true });
      },
      logout: () => {
        set({ accessToken: null, user: null });
      },
      resetOnboarding: () => {
        set({ hasCompletedOnboarding: false });
      },
      setHasHydrated: (value) => {
        set({ hasHydrated: value });
      },
      setSession: (session) => {
        set({
          accessToken: session.accessToken,
          user: session.user,
        });
      },
    }),
    {
      name: STORAGE_KEYS.auth,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        accessToken: state.accessToken,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        user: state.user,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
