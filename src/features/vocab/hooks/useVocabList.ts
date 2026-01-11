import { useQuery } from '@tanstack/react-query';
import { vocabService } from '@/services/vocab';
import type { VocabQueryParams } from '@/types/vocab';

export const useVocabList = (params?: VocabQueryParams) => {
  return useQuery({
    queryKey: ['vocabs', params],
    queryFn: () => vocabService.getAll(params),
    staleTime: 30000,
  });
};
