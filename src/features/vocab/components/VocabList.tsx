import React, { useState } from 'react';
import { View, RefreshControl, ActivityIndicator } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { VocabCard } from './VocabCard';
import { useVocabList } from '../hooks/useVocabList';
import { useVocabMutation } from '../hooks/useVocabMutation';
import type { TVocab } from '@/types/vocab';
import { Text } from '@/components/ui';

interface VocabListProps {
  onViewVocab: (vocab: TVocab) => void;
  onEditVocab: (vocab: TVocab) => void;
  searchQuery?: string;
  languageFolderId?: string;
}

export const VocabList: React.FC<VocabListProps> = ({
  onViewVocab,
  onEditVocab,
  searchQuery,
  languageFolderId,
}) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const { data, isLoading, error, refetch, isRefetching } = useVocabList({
    textSource: searchQuery,
    languageFolderId,
    page: 1,
    pageSize: 50,
  });
  const { delete: deleteVocab } = useVocabMutation();

  const handleSelect = (id: string, selected: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (selected) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteVocab(id);
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const handleDuplicate = (vocab: TVocab) => {
    // TODO: Implement duplicate functionality
    console.log('Duplicate vocab:', vocab.id);
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#9333EA" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-red-600">Error loading vocabs. Please try again.</Text>
      </View>
    );
  }

  const vocabs = data?.items || [];

  if (vocabs.length === 0) {
    return (
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-gray-500">No vocabs found</Text>
      </View>
    );
  }

  return (
    <FlashList
      data={vocabs}
      renderItem={({ item }) => (
        <VocabCard
          vocab={item}
          isSelected={selectedIds.has(item.id)}
          onSelect={handleSelect}
          onView={onViewVocab}
          onEdit={onEditVocab}
          onDelete={handleDelete}
          onDuplicate={handleDuplicate}
        />
      )}
      estimatedItemSize={200}
      keyExtractor={(item) => item.id}
      refreshControl={
        <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
      }
      contentContainerStyle={{ paddingVertical: 8 }}
    />
  );
};
