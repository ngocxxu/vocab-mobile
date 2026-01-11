import apiClient from '@/lib/axios';
import { API_ENDPOINTS, buildQueryString } from './api';
import type {
  MasterySummary,
  MasteryBySubject,
  ProgressOverTime,
  TopProblematicVocab,
  MasteryDistribution,
} from '@/types/statistics';

export const statisticsService = {
  getSummary: async (): Promise<MasterySummary> => {
    const response = await apiClient.get<MasterySummary>(API_ENDPOINTS.statistics.summary);
    return response.data;
  },

  getBySubject: async (): Promise<MasteryBySubject[]> => {
    const response = await apiClient.get<MasteryBySubject[]>(API_ENDPOINTS.statistics.bySubject);
    return response.data;
  },

  getProgress: async (params?: { startDate?: string; endDate?: string }): Promise<ProgressOverTime[]> => {
    if (!params || (!params.startDate && !params.endDate)) {
      const response = await apiClient.get<ProgressOverTime[]>(API_ENDPOINTS.statistics.progress);
      return response.data;
    }
    const queryString = buildQueryString(params);
    const endpoint = `${API_ENDPOINTS.statistics.progress}?${queryString}`;
    const response = await apiClient.get<ProgressOverTime[]>(endpoint);
    return response.data;
  },

  getProblematic: async (params?: { minIncorrect?: number; limit?: number }): Promise<TopProblematicVocab[]> => {
    if (!params || (!params.minIncorrect && !params.limit)) {
      const response = await apiClient.get<TopProblematicVocab[]>(API_ENDPOINTS.statistics.problematic);
      return response.data;
    }
    const queryString = buildQueryString(params);
    const endpoint = `${API_ENDPOINTS.statistics.problematic}?${queryString}`;
    const response = await apiClient.get<TopProblematicVocab[]>(endpoint);
    return response.data;
  },

  getDistribution: async (): Promise<MasteryDistribution[]> => {
    const response = await apiClient.get<MasteryDistribution[]>(API_ENDPOINTS.statistics.distribution);
    return response.data;
  },
};
