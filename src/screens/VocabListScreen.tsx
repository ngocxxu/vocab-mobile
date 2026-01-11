import { Layout } from '@/components/Layout';
import { Button, Input, Text } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { AddEditVocabModal } from '@/features/vocab/components/AddEditVocabModal';
import { VocabDetailModal } from '@/features/vocab/components/VocabDetailModal';
import { VocabList } from '@/features/vocab/components/VocabList';
import type { RootStackParamList } from '@/navigation/AppNavigator';
import type { TVocab } from '@/types/vocab';
import { NativeStackNavigationProp, RouteProp } from '@react-navigation/native-stack';
import { LogOut, Plus } from 'lucide-react-native';
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'VocabList'>;
type RoutePropType = RouteProp<RootStackParamList, 'VocabList'>;

interface VocabListScreenProps {
  route: RoutePropType;
  navigation: NavigationProp;
}

export const VocabListScreen: React.FC<VocabListScreenProps> = ({ route }) => {
  const { logout } = useAuth();
  const { languageFolderId, sourceLanguageCode, targetLanguageCode } = route.params || {};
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

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <Layout>
      <View className="flex-1 bg-gray-50">
        <View className="bg-white border-b border-gray-200 px-4 py-3">
          <View className="flex-row items-center justify-between mb-3">
            <Text variant="h2">Vocabulary List</Text>
            <TouchableOpacity onPress={handleLogout} className="p-2">
              <LogOut size={24} color="#6B7280" />
            </TouchableOpacity>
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
            languageFolderId={languageFolderId}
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
          languageFolderId={languageFolderId}
          sourceLanguageCode={sourceLanguageCode}
          targetLanguageCode={targetLanguageCode}
          onSuccess={() => {
            setIsAddModalVisible(false);
            setEditingVocab(null);
          }}
        />
      </View>
    </Layout>
  );
};
