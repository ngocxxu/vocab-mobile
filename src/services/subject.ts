import apiClient from '@/lib/axios';
import { API_ENDPOINTS } from './api';
import type { TSubject, TCreateSubject, TUpdateSubject, TSubjectResponse } from '@/types/subject';

export const subjectService = {
  getAll: async (): Promise<TSubjectResponse> => {
    const response = await apiClient.get<TSubjectResponse>(API_ENDPOINTS.subjects);
    return response.data;
  },

  getById: async (id: string): Promise<TSubject> => {
    const response = await apiClient.get<TSubject>(`${API_ENDPOINTS.subjects}/${id}`);
    return response.data;
  },

  create: async (subjectData: TCreateSubject & { order: number }): Promise<TSubject> => {
    const response = await apiClient.post<TSubject>(API_ENDPOINTS.subjects, subjectData);
    return response.data;
  },

  update: async (id: string, subjectData: TUpdateSubject): Promise<TSubject> => {
    const response = await apiClient.put<TSubject>(`${API_ENDPOINTS.subjects}/${id}`, subjectData);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`${API_ENDPOINTS.subjects}/${id}`);
  },

  reorder: async (subjects: { id: string; order: number }[]): Promise<void> => {
    await apiClient.patch(`${API_ENDPOINTS.subjects}/reorder`, { subjectIds: subjects });
  },
};
