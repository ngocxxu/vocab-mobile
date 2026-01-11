import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { subjectService } from '@/services/subject';
import type { TSubject, TCreateSubject, TUpdateSubject } from '@/types/subject';

export const useSubjects = () => {
  return useQuery({
    queryKey: ['subjects'],
    queryFn: () => subjectService.getAll(),
    staleTime: 30000,
  });
};

export const useSubject = (id: string | undefined) => {
  return useQuery({
    queryKey: ['subjects', id],
    queryFn: () => {
      if (!id) throw new Error('Subject ID is required');
      return subjectService.getById(id);
    },
    enabled: !!id,
    staleTime: 30000,
  });
};

export const useCreateSubject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (subjectData: TCreateSubject) =>
      subjectService.create({ ...subjectData, order: 0 }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subjects'] });
    },
  });
};

export const useUpdateSubject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TUpdateSubject }) =>
      subjectService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['subjects'] });
      queryClient.invalidateQueries({ queryKey: ['subjects', variables.id] });
    },
  });
};

export const useDeleteSubject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => subjectService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subjects'] });
    },
  });
};

export const useReorderSubjects = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (subjects: { id: string; order: number }[]) => subjectService.reorder(subjects),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subjects'] });
    },
  });
};
