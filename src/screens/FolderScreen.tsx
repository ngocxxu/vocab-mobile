import React, { useState } from 'react';
import { Layout } from '@/components/Layout';
import { Button, Input, Text } from '@/components/ui';
import { View, Alert } from 'react-native';
import { Plus } from 'lucide-react-native';
import { useLanguageFolders } from '@/features/vocab/hooks/useLanguageFolder';
import { useDeleteLanguageFolder } from '@/features/vocab/hooks/useLanguageFolder';
import { FolderList } from '@/features/vocab/components/folder/FolderList';
import { CreateFolderModal } from '@/features/vocab/components/folder/CreateFolderModal';
import { EditFolderModal } from '@/features/vocab/components/folder/EditFolderModal';
import type { TLanguageFolder } from '@/types/language-folder';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/AppNavigator';
import { useNavigation } from '@react-navigation/native';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const FolderScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [editingFolder, setEditingFolder] = useState<TLanguageFolder | null>(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);

  const { data, isLoading, error, refetch, isRefetching } = useLanguageFolders({
    page: 1,
    pageSize: 100,
  });
  const deleteMutation = useDeleteLanguageFolder();

  const folders = data?.items || [];

  const handleFolderPress = (folder: TLanguageFolder) => {
    navigation.navigate('VocabList', {
      languageFolderId: folder.id,
      sourceLanguageCode: folder.sourceLanguageCode,
      targetLanguageCode: folder.targetLanguageCode,
    });
  };

  const handleFolderEdit = (folder: TLanguageFolder) => {
    setEditingFolder(folder);
    setIsEditModalVisible(true);
  };

  const handleFolderDelete = (folder: TLanguageFolder) => {
    Alert.alert(
      'Delete Folder',
      `Are you sure you want to delete "${folder.name}"? This action cannot be undone. All vocabulary items in this folder will be permanently removed.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteMutation.mutateAsync(folder.id);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete folder. Please try again.');
              console.error('Error deleting folder:', error);
            }
          },
        },
      ]
    );
  };

  const handleCreateSuccess = () => {
    refetch();
  };

  const handleEditSuccess = () => {
    setEditingFolder(null);
    refetch();
  };

  return (
    <Layout>
      <View className="flex-1 bg-gray-50">
        <View className="bg-white border-b border-gray-200 px-4 py-3">
          <View className="mb-3">
            <Text variant="h2">Language Folders</Text>
          </View>

          <View className="flex-row gap-2">
            <View className="flex-1">
              <Input
                placeholder="Search folders..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                className="mb-0"
              />
            </View>
            <Button onPress={() => setIsCreateModalVisible(true)} className="px-4">
              <View className="flex-row items-center gap-2">
                <Plus size={20} color="#fff" />
                <Text className="text-white">Create</Text>
              </View>
            </Button>
          </View>
        </View>

        <View className="flex-1">
          <FolderList
            folders={folders}
            isLoading={isLoading}
            error={error}
            searchQuery={searchQuery || undefined}
            onRefresh={refetch}
            isRefetching={isRefetching}
            onFolderPress={handleFolderPress}
            onFolderEdit={handleFolderEdit}
            onFolderDelete={handleFolderDelete}
          />
        </View>

        <CreateFolderModal
          visible={isCreateModalVisible}
          onClose={() => setIsCreateModalVisible(false)}
          onSuccess={handleCreateSuccess}
        />

        <EditFolderModal
          visible={isEditModalVisible}
          onClose={() => {
            setIsEditModalVisible(false);
            setEditingFolder(null);
          }}
          folder={editingFolder}
          onSuccess={handleEditSuccess}
        />
      </View>
    </Layout>
  );
};
