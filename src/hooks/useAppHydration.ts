import { useAppStore } from '@/store/auth.store';

export const useAppHydration = () => useAppStore((state) => state.hasHydrated);
