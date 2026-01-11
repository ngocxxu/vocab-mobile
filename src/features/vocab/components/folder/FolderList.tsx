import React, { useMemo } from 'react';
import { View, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { FolderCard } from './FolderCard';
import { Text } from '@/components/ui';
import type { TLanguageFolder } from '@/types/language-folder';

interface FolderListProps {
  folders: TLanguageFolder[] | undefined;
  isLoading: boolean;
  error: Error | null;
  searchQuery?: string;
  onRefresh?: () => void;
  isRefetching?: boolean;
  onFolderPress: (folder: TLanguageFolder) => void;
  onFolderEdit: (folder: TLanguageFolder) => void;
  onFolderDelete: (folder: TLanguageFolder) => void;
}

export const FolderList: React.FC<FolderListProps> = ({
  folders,
  isLoading,
  error,
  searchQuery,
  onRefresh,
  isRefetching,
  onFolderPress,
  onFolderEdit,
  onFolderDelete,
}) => {
  const filteredFolders = useMemo(() => {
    if (!folders) return [];
    if (!searchQuery) return folders;

    const query = searchQuery.toLowerCase();
    return folders.filter(
      (folder) =>
        folder.name.toLowerCase().includes(query) ||
        folder.sourceLanguageCode.toLowerCase().includes(query) ||
        folder.targetLanguageCode.toLowerCase().includes(query)
    );
  }, [folders, searchQuery]);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center p-8">
        <ActivityIndicator size="large" color="#9333EA" />
        <Text className="text-gray-600 mt-4">Loading folders...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center p-8">
        <Text className="text-red-600 text-center mb-4">Failed to load folders</Text>
        {onRefresh && (
          <Text className="text-gray-600 text-center">Pull down to refresh</Text>
        )}
      </View>
    );
  }

  if (!filteredFolders || filteredFolders.length === 0) {
    return (
      <View className="flex-1 items-center justify-center p-8">
        <Text className="text-gray-600 text-center text-lg mb-2">
          {searchQuery ? 'No folders found' : 'No folders yet'}
        </Text>
        <Text className="text-gray-500 text-center">
          {searchQuery ? 'Try a different search term' : 'Create your first language folder to get started'}
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={filteredFolders}
      renderItem={({ item }) => (
        <FolderCard folder={item} onPress={onFolderPress} onEdit={onFolderEdit} onDelete={onFolderDelete} />
      )}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 16 }}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={isRefetching || false} onRefresh={onRefresh} tintColor="#9333EA" />
        ) : undefined
      }
    />
  );
};
