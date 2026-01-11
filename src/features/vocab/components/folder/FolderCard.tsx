import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Folder, Edit, Trash2 } from 'lucide-react-native';
import { Card, CardContent, Text } from '@/components/ui';
import type { TLanguageFolder } from '@/types/language-folder';

interface FolderCardProps {
  folder: TLanguageFolder;
  onPress: (folder: TLanguageFolder) => void;
  onEdit: (folder: TLanguageFolder) => void;
  onDelete: (folder: TLanguageFolder) => void;
}

export const FolderCard: React.FC<FolderCardProps> = ({ folder, onPress, onEdit, onDelete }) => {
  return (
    <Card className="mb-3 bg-white shadow-sm">
      <TouchableOpacity onPress={() => onPress(folder)} activeOpacity={0.7}>
        <CardContent className="p-4">
          <View className="flex-row items-center">
            <View
              className="h-12 w-12 items-center justify-center rounded-lg mr-3"
              style={{ backgroundColor: folder.folderColor }}
            >
              <Folder size={24} color="#fff" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-semibold text-gray-900 mb-1" numberOfLines={1}>
                {folder.name}
              </Text>
              <Text className="text-sm text-gray-600">
                {folder.sourceLanguageCode.toUpperCase()} → {folder.targetLanguageCode.toUpperCase()}
              </Text>
            </View>
            <View className="flex-row items-center gap-2">
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation();
                  onEdit(folder);
                }}
                className="p-2 rounded-lg active:bg-gray-100"
              >
                <Edit size={18} color="#6B7280" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation();
                  onDelete(folder);
                }}
                className="p-2 rounded-lg active:bg-gray-100"
              >
                <Trash2 size={18} color="#EF4444" />
              </TouchableOpacity>
            </View>
          </View>
        </CardContent>
      </TouchableOpacity>
    </Card>
  );
};
