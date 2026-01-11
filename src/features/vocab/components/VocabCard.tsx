import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Card, Checkbox, Text } from '@/components/ui';
import { Eye, Copy, Trash2, Edit } from 'lucide-react-native';
import { cn } from '@/lib/utils';
import type { TVocab } from '@/types/vocab';

interface VocabCardProps {
  vocab: TVocab;
  isSelected: boolean;
  onSelect: (id: string, selected: boolean) => void;
  onView: (vocab: TVocab) => void;
  onEdit: (vocab: TVocab) => void;
  onDelete: (id: string) => void;
  onDuplicate?: (vocab: TVocab) => void;
}

export const VocabCard: React.FC<VocabCardProps> = ({
  vocab,
  isSelected,
  onSelect,
  onView,
  onEdit,
  onDelete,
  onDuplicate,
}) => {
  const vocabId = `V${vocab.id.slice(0, 3).toUpperCase()}`;

  return (
    <Card className="mb-3 mx-4 bg-white">
      <View className="flex-row items-center justify-between p-4 border-b border-gray-200">
        <View className="flex-row items-center flex-1">
          <Checkbox
            checked={isSelected}
            onCheckedChange={(checked) => onSelect(vocab.id, checked)}
            className="mr-3"
          />
          <Text className="font-semibold text-gray-900">{vocabId}</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <TouchableOpacity
            onPress={() => onView(vocab)}
            className="p-2 rounded-lg active:bg-gray-100"
          >
            <Eye size={18} color="#6B7280" />
          </TouchableOpacity>
          {onDuplicate && (
            <TouchableOpacity
              onPress={() => onDuplicate(vocab)}
              className="p-2 rounded-lg active:bg-gray-100"
            >
              <Copy size={18} color="#6B7280" />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={() => onDelete(vocab.id)}
            className="p-2 rounded-lg active:bg-gray-100"
          >
            <Trash2 size={18} color="#EF4444" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => onEdit(vocab)}
            className="p-2 rounded-lg active:bg-gray-100"
          >
            <Edit size={18} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>

      <View className="p-4 space-y-3">
        <View className="flex-row justify-between">
          <Text className="text-sm font-medium text-gray-500">Text Source:</Text>
          <Text className="text-sm font-semibold text-gray-900 flex-1 text-right">
            {vocab.textSource}
          </Text>
        </View>

        {vocab.textTargets && vocab.textTargets.length > 0 && (
          <View>
            <Text className="text-sm font-medium text-gray-500 mb-2">Text Targets:</Text>
            <View className="flex-row flex-wrap gap-2">
              {vocab.textTargets.map((target, index) => (
                <View
                  key={index}
                  className="px-2.5 py-1 rounded-full bg-gray-100"
                >
                  <Text className="text-xs font-medium text-gray-800">
                    {target.textTarget}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View className="flex-row justify-between">
          <Text className="text-sm font-medium text-gray-500">Source Language:</Text>
          <Text className="text-sm text-gray-900">{vocab.sourceLanguageCode.toUpperCase()}</Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-sm font-medium text-gray-500">Target Language:</Text>
          <Text className="text-sm text-gray-900">{vocab.targetLanguageCode.toUpperCase()}</Text>
        </View>

        {vocab.textTargets?.[0]?.textTargetSubjects &&
          vocab.textTargets[0].textTargetSubjects.length > 0 && (
            <View>
              <Text className="text-sm font-medium text-gray-500 mb-2">Subjects:</Text>
              <View className="flex-row flex-wrap gap-2">
                {vocab.textTargets[0].textTargetSubjects.map((subjectItem) => (
                  <View
                    key={subjectItem.id}
                    className="px-2.5 py-1 rounded-full bg-blue-100"
                  >
                    <Text className="text-xs font-medium text-blue-800">
                      {subjectItem.subject.name}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}
      </View>
    </Card>
  );
};
