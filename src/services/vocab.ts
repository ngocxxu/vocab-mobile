import apiClient from '@/lib/axios';
import { API_ENDPOINTS, buildQueryString } from './api';
import type { ResponseAPI } from '@/types';
import type { TVocab, TCreateVocab, VocabQueryParams } from '@/types/vocab';

export const vocabService = {
  getAll: async (params?: VocabQueryParams): Promise<ResponseAPI<TVocab[]>> => {
    const queryString = params ? buildQueryString(params) : '';
    const endpoint = queryString
      ? `${API_ENDPOINTS.vocabs}?${queryString}`
      : API_ENDPOINTS.vocabs;
    const response = await apiClient.get<ResponseAPI<TVocab[]>>(endpoint);
    return response.data;
  },

  getById: async (id: string): Promise<TVocab> => {
    const response = await apiClient.get<TVocab>(`${API_ENDPOINTS.vocabs}/${id}`);
    return response.data;
  },

  create: async (vocabData: TCreateVocab): Promise<TVocab> => {
    const response = await apiClient.post<TVocab>(API_ENDPOINTS.vocabs, vocabData);
    return response.data;
  },

  update: async (id: string, vocabData: Partial<TCreateVocab>): Promise<TVocab> => {
    const response = await apiClient.put<TVocab>(`${API_ENDPOINTS.vocabs}/${id}`, vocabData);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`${API_ENDPOINTS.vocabs}/${id}`);
  },

  createBulk: async (vocabData: TCreateVocab[]): Promise<{ created: number; failed: number }> => {
    const response = await apiClient.post<{ created: number; failed: number }>(
      `${API_ENDPOINTS.vocabs}/bulk/create`,
      { vocabData }
    );
    return response.data;
  },

  deleteBulk: async (ids: string[]): Promise<void> => {
    await apiClient.post(`${API_ENDPOINTS.vocabs}/bulk/delete`, { ids });
  },
};
