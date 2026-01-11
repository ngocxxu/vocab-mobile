import { useQuery } from '@tanstack/react-query';
import { statisticsService } from '@/services/statistics';

export const useStatisticsSummary = () => {
  return useQuery({
    queryKey: ['statistics', 'summary'],
    queryFn: () => statisticsService.getSummary(),
    staleTime: 30000,
  });
};

export const useStatisticsBySubject = () => {
  return useQuery({
    queryKey: ['statistics', 'by-subject'],
    queryFn: () => statisticsService.getBySubject(),
    staleTime: 30000,
  });
};

export const useStatisticsProgress = (params?: { startDate?: string; endDate?: string }) => {
  return useQuery({
    queryKey: ['statistics', 'progress', params],
    queryFn: () => statisticsService.getProgress(params),
    staleTime: 30000,
  });
};

export const useStatisticsProblematic = (params?: { minIncorrect?: number; limit?: number }) => {
  return useQuery({
    queryKey: ['statistics', 'problematic', params],
    queryFn: () => statisticsService.getProblematic(params),
    staleTime: 30000,
  });
};

export const useStatisticsDistribution = () => {
  return useQuery({
    queryKey: ['statistics', 'distribution'],
    queryFn: () => statisticsService.getDistribution(),
    staleTime: 30000,
  });
};
