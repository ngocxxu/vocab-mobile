import { useState } from 'react';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { supabase } from '@/lib/supabase';
import { authService } from '@/services/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '@/store/auth';

WebBrowser.maybeCompleteAuthSession();

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

export const useSupabaseAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const setUser = useAuthStore((state) => state.setUser);

  const handleOAuth = async (provider: 'google' | 'apple') => {
    setIsLoading(true);
    try {
      const redirectUrl = Linking.createURL('/');
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: redirectUrl,
        },
      });

      if (error) throw error;

      if (data.url) {
        const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);

        if (result.type === 'success' && result.url) {
          const url = new URL(result.url);
          const accessToken = url.searchParams.get('access_token');
          const refreshToken = url.searchParams.get('refresh_token');

          if (accessToken && refreshToken) {
            const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            });

            if (sessionError) throw sessionError;

            if (sessionData.session) {
              await AsyncStorage.setItem(ACCESS_TOKEN_KEY, sessionData.session.access_token);
              await AsyncStorage.setItem(REFRESH_TOKEN_KEY, sessionData.session.refresh_token);

              const syncResponse = await authService.oauthSync({
                accessToken: sessionData.session.access_token,
                refreshToken: sessionData.session.refresh_token,
              });

              if (syncResponse.access_token) {
                await AsyncStorage.setItem(ACCESS_TOKEN_KEY, syncResponse.access_token);
                if (syncResponse.refresh_token) {
                  await AsyncStorage.setItem(REFRESH_TOKEN_KEY, syncResponse.refresh_token);
                }
                setUser(syncResponse.user);
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('OAuth error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    handleOAuth,
    isLoading,
  };
};
