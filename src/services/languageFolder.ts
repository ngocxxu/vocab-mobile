import apiClient from '@/lib/axios';
import { API_ENDPOINTS, buildQueryString } from './api';
import type { ResponseAPI } from '@/types';
import type {
  TLanguageFolder,
  TCreateLanguageFolder,
  TUpdateLanguageFolder,
  LanguageFolderQueryParams,
} from '@/types/language-folder';

export const languageFolderService = {
  getMy: async (params?: LanguageFolderQueryParams): Promise<ResponseAPI<TLanguageFolder[]>> => {
    const queryString = params ? buildQueryString(params) : '';
    const endpoint = queryString
      ? `${API_ENDPOINTS.languageFolders}/my?${queryString}`
      : `${API_ENDPOINTS.languageFolders}/my`;
    const response = await apiClient.get<ResponseAPI<TLanguageFolder[]>>(endpoint);
    return response.data;
  },

  getById: async (id: string): Promise<TLanguageFolder> => {
    const response = await apiClient.get<TLanguageFolder>(`${API_ENDPOINTS.languageFolders}/${id}`);
    return response.data;
  },

  create: async (folderData: TCreateLanguageFolder): Promise<TLanguageFolder> => {
    const response = await apiClient.post<TLanguageFolder>(API_ENDPOINTS.languageFolders, folderData);
    return response.data;
  },

  update: async (id: string, folderData: TUpdateLanguageFolder): Promise<TLanguageFolder> => {
    const response = await apiClient.put<TLanguageFolder>(`${API_ENDPOINTS.languageFolders}/${id}`, folderData);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`${API_ENDPOINTS.languageFolders}/${id}`);
  },
};
