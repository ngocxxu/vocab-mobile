import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { authService } from '@/services/auth';
import { useAuthStore, loadStoredUser } from '@/store/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { TSigninData, TSignupData } from '@/types/auth';

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

export const useAuth = () => {
  const { user, isAuthenticated, setUser, setLoading, logout: storeLogout } = useAuthStore();
  const isLoading = useAuthStore((state) => state.isLoading);
  const queryClient = useQueryClient();
  const isInitialized = useRef(false);

  useEffect(() => {
    const initializeAuth = async () => {
      if (isInitialized.current) return;
      
      setLoading(true);
      try {
        const storedUser = await loadStoredUser();
        if (storedUser) {
          setUser(storedUser);
          isInitialized.current = true;
          setLoading(false);
          return;
        }

        const token = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
        if (token) {
          try {
            const verified = await authService.verify();
            if (verified) {
              setUser(verified);
            } else {
              setUser(null);
            }
          } catch (error) {
            console.error('Verify failed:', error);
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        setUser(null);
      } finally {
        setLoading(false);
        isInitialized.current = true;
      }
    };

    initializeAuth();
  }, [setUser, setLoading]);

  const signinMutation = useMutation({
    mutationFn: async (data: TSigninData) => {
      const response = await authService.signin(data);
      if (response.access_token) {
        await AsyncStorage.setItem(ACCESS_TOKEN_KEY, response.access_token);
      }
      if (response.refresh_token) {
        await AsyncStorage.setItem(REFRESH_TOKEN_KEY, response.refresh_token);
      }
      setUser(response.user);
      return response;
    },
  });

  const signupMutation = useMutation({
    mutationFn: async (data: TSignupData) => {
      const response = await authService.signup(data);
      if (response.access_token) {
        await AsyncStorage.setItem(ACCESS_TOKEN_KEY, response.access_token);
      }
      if (response.refresh_token) {
        await AsyncStorage.setItem(REFRESH_TOKEN_KEY, response.refresh_token);
      }
      setUser(response.user);
      return response;
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      try {
        await authService.signout();
      } catch (error) {
        console.error('Logout error:', error);
      }
      await AsyncStorage.multiRemove([ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY]);
      await storeLogout();
      queryClient.clear();
    },
  });

  return {
    user,
    isAuthenticated,
    isLoading: isLoading && !isInitialized.current,
    signin: signinMutation.mutateAsync,
    signup: signupMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    isSigningIn: signinMutation.isPending,
    isSigningUp: signupMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
  };
};
