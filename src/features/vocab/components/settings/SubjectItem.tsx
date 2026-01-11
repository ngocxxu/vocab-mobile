import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Edit2, Trash2, GripVertical } from 'lucide-react-native';
import { Card, CardContent, Text } from '@/components/ui';
import type { TSubject } from '@/types/subject';

interface SubjectItemProps {
  subject: TSubject;
  drag: () => void;
  isActive: boolean;
  onEdit: (subject: TSubject) => void;
  onDelete: (id: string) => void;
}

export const SubjectItem: React.FC<SubjectItemProps> = ({
  subject,
  drag,
  isActive,
  onEdit,
  onDelete,
}) => {
  return (
    <Card className={`mb-2 bg-white shadow-sm ${isActive ? 'opacity-50' : ''}`}>
      <CardContent className="p-4">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onLongPress={drag}
            className="mr-3 p-2"
            activeOpacity={0.7}
          >
            <GripVertical size={20} color="#9CA3AF" />
          </TouchableOpacity>
          <View className="flex-1 mr-3">
            <Text className="text-base font-semibold text-gray-900 mb-1">{subject.name}</Text>
            <Text className="text-xs text-gray-500">
              Created: {new Date(subject.createdAt).toLocaleDateString()}
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            <TouchableOpacity
              onPress={() => onEdit(subject)}
              className="p-2 rounded-lg active:bg-gray-100"
            >
              <Edit2 size={18} color="#6B7280" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onDelete(subject.id)}
              className="p-2 rounded-lg active:bg-gray-100"
            >
              <Trash2 size={18} color="#EF4444" />
            </TouchableOpacity>
          </View>
        </View>
      </CardContent>
    </Card>
  );
};
