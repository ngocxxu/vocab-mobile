import apiClient from '@/lib/axios';
import { API_ENDPOINTS } from './api';
import type {
  TSigninData,
  TSignupData,
  TAuthResponse,
  TUser,
  TOAuthSyncInput,
  TOAuthSyncResponse,
} from '@/types/auth';

export const authService = {
  signin: async (data: TSigninData): Promise<TAuthResponse> => {
    const response = await apiClient.post<TAuthResponse>(API_ENDPOINTS.auth.signin, data);
    return response.data;
  },

  signup: async (data: TSignupData): Promise<TAuthResponse> => {
    const response = await apiClient.post<TAuthResponse>(API_ENDPOINTS.auth.signup, data);
    return response.data;
  },

  signout: async (): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>(API_ENDPOINTS.auth.signout, {});
    return response.data;
  },

  verify: async (): Promise<TUser> => {
    const response = await apiClient.get<TUser>(API_ENDPOINTS.auth.verify);
    return response.data;
  },

  oauthSync: async (data: TOAuthSyncInput): Promise<TOAuthSyncResponse> => {
    const response = await apiClient.post<TOAuthSyncResponse>(API_ENDPOINTS.auth.oauthSync, data);
    return response.data;
  },

  resetPassword: async (email: string): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>(API_ENDPOINTS.auth.resetPassword, {
      email,
    });
    return response.data;
  },
};
