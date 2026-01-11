import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { TUser } from '@/types/auth';

interface AuthState {
  user: TUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: TUser | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => Promise<void>;
}

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USER_KEY = 'user';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  setUser: (user) => {
    set({ user, isAuthenticated: !!user });
    if (user) {
      AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      AsyncStorage.removeItem(USER_KEY);
    }
  },
  setLoading: (loading) => set({ isLoading: loading }),
  logout: async () => {
    await AsyncStorage.multiRemove([ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY, USER_KEY]);
    set({ user: null, isAuthenticated: false });
  },
}));

export const loadStoredUser = async (): Promise<TUser | null> => {
  try {
    const userJson = await AsyncStorage.getItem(USER_KEY);
    if (userJson) {
      return JSON.parse(userJson) as TUser;
    }
  } catch (error) {
    console.error('Error loading stored user:', error);
  }
  return null;
};
