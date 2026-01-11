import React, { useState } from 'react';
import { Layout } from '@/components/Layout';
import { Button, Input, Text } from '@/components/ui';
import { AddEditVocabModal } from '@/features/vocab/components/AddEditVocabModal';
import { VocabDetailModal } from '@/features/vocab/components/VocabDetailModal';
import { VocabList } from '@/features/vocab/components/VocabList';
import type { TVocab } from '@/types/vocab';
import { Plus } from 'lucide-react-native';
import { View, TouchableOpacity } from 'react-native';

export const LibraryScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVocab, setSelectedVocab] = useState<TVocab | null>(null);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [editingVocab, setEditingVocab] = useState<TVocab | null>(null);

  const handleViewVocab = (vocab: TVocab) => {
    setSelectedVocab(vocab);
    setIsDetailModalVisible(true);
  };

  const handleEditVocab = (vocab: TVocab) => {
    setEditingVocab(vocab);
    setIsAddModalVisible(true);
  };

  const handleAddVocab = () => {
    setEditingVocab(null);
    setIsAddModalVisible(true);
  };

  return (
    <Layout>
      <View className="flex-1 bg-gray-50">
        <View className="bg-white border-b border-gray-200 px-4 py-3">
          <View className="mb-3">
            <Text variant="h2">Library</Text>
          </View>

          <View className="flex-row gap-2">
            <View className="flex-1">
              <Input
                placeholder="Search vocabs..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                className="mb-0"
              />
            </View>
            <Button onPress={handleAddVocab} className="px-4">
              <View className="flex-row items-center gap-2">
                <Plus size={20} color="#fff" />
                <Text className="text-white">Add</Text>
              </View>
            </Button>
          </View>
        </View>

        <View className="flex-1">
          <VocabList
            onViewVocab={handleViewVocab}
            onEditVocab={handleEditVocab}
            searchQuery={searchQuery || undefined}
          />
        </View>

        <VocabDetailModal
          vocab={selectedVocab}
          visible={isDetailModalVisible}
          onClose={() => {
            setIsDetailModalVisible(false);
            setSelectedVocab(null);
          }}
        />

        <AddEditVocabModal
          visible={isAddModalVisible}
          onClose={() => {
            setIsAddModalVisible(false);
            setEditingVocab(null);
          }}
          vocab={editingVocab}
          onSuccess={() => {
            setIsAddModalVisible(false);
            setEditingVocab(null);
          }}
        />
      </View>
    </Layout>
  );
};
