import { vocabService } from '@/services/vocab';
import type { TCreateVocab } from '@/types/vocab';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useVocabMutation = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (vocabData: TCreateVocab) => vocabService.create(vocabData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vocabs'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<TCreateVocab> }) =>
      vocabService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vocabs'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => vocabService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vocabs'] });
    },
  });

  const deleteBulkMutation = useMutation({
    mutationFn: (ids: string[]) => vocabService.deleteBulk(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vocabs'] });
    },
  });

  return {
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    delete: deleteMutation.mutateAsync,
    deleteBulk: deleteBulkMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isDeletingBulk: deleteBulkMutation.isPending,
  };
};
