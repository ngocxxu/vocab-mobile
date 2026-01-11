import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { languageFolderService } from '@/services/languageFolder';
import type {
  TLanguageFolder,
  TCreateLanguageFolder,
  TUpdateLanguageFolder,
  LanguageFolderQueryParams,
} from '@/types/language-folder';

export const useLanguageFolders = (params?: LanguageFolderQueryParams) => {
  return useQuery({
    queryKey: ['languageFolders', 'my', params],
    queryFn: () => languageFolderService.getMy(params),
    staleTime: 30000,
  });
};

export const useLanguageFolder = (id: string | undefined) => {
  return useQuery({
    queryKey: ['languageFolders', id],
    queryFn: () => {
      if (!id) throw new Error('Folder ID is required');
      return languageFolderService.getById(id);
    },
    enabled: !!id,
    staleTime: 30000,
  });
};

export const useCreateLanguageFolder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (folderData: TCreateLanguageFolder) => languageFolderService.create(folderData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['languageFolders'] });
    },
  });
};

export const useUpdateLanguageFolder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TUpdateLanguageFolder }) =>
      languageFolderService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['languageFolders'] });
      queryClient.invalidateQueries({ queryKey: ['languageFolders', variables.id] });
    },
  });
};

export const useDeleteLanguageFolder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => languageFolderService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['languageFolders'] });
    },
  });
};
