import React from 'react';
import { View, ActivityIndicator, FlatList } from 'react-native';
import { Card, CardContent, CardHeader, Text } from '@/components/ui';
import type { TopProblematicVocab } from '@/types/statistics';

const getColor = (mastery: number): string => {
  if (mastery >= 8) return '#10b981';
  if (mastery >= 6) return '#3b82f6';
  if (mastery >= 4) return '#f59e0b';
  return '#ef4444';
};

interface ProblematicVocabsTableProps {
  data: TopProblematicVocab[] | undefined;
  isLoading?: boolean;
  error?: Error | null;
}

const ProblematicVocabItem: React.FC<{ item: TopProblematicVocab; maxIncorrect: number }> = ({
  item,
  maxIncorrect,
}) => {
  const percentage = maxIncorrect > 0 ? (item.incorrectCount / maxIncorrect) * 100 : 0;
  const masteryColor = getColor(item.masteryScore);

  return (
    <View className="p-4 border-b border-gray-200 bg-white">
      <View className="mb-3">
        <Text className="text-base font-semibold text-gray-900 mb-2" numberOfLines={2}>
          {item.vocab.textSource}
        </Text>
      </View>

      <View className="mb-3">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-sm text-gray-600">Incorrect</Text>
          <Text className="text-sm font-semibold text-gray-900">{item.incorrectCount}</Text>
        </View>
        <View className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <View
            className="h-full rounded-full"
            style={{
              width: `${percentage}%`,
              backgroundColor: '#ef4444',
            }}
          />
        </View>
      </View>

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Text className="text-sm text-gray-600 mr-4">Correct: </Text>
          <Text className="text-sm font-semibold text-gray-900">{item.correctCount}</Text>
        </View>
        <View className="flex-row items-center">
          <View
            className="h-3 w-3 rounded-full mr-2"
            style={{ backgroundColor: masteryColor }}
          />
          <Text className="text-sm font-semibold text-gray-900">
            Mastery: {item.masteryScore.toFixed(1)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export const ProblematicVocabsTable: React.FC<ProblematicVocabsTableProps> = ({
  data,
  isLoading,
  error,
}) => {
  if (isLoading) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Problematic Vocabs</Text>
          <Text className="text-sm text-gray-600">Vocabs with the most incorrect answers.</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center" style={{ height: 200 }}>
            <ActivityIndicator size="large" color="#9333EA" />
          </View>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Problematic Vocabs</Text>
          <Text className="text-sm text-gray-600">Vocabs with the most incorrect answers.</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center" style={{ height: 200 }}>
            <Text className="text-gray-500">Failed to load problematic vocabs</Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Problematic Vocabs</Text>
          <Text className="text-sm text-gray-600">Vocabs with the most incorrect answers.</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center" style={{ height: 200 }}>
            <Text className="text-gray-500">No problematic vocabs found</Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  const sortedData = [...data].sort((a, b) => b.incorrectCount - a.incorrectCount);
  const maxIncorrect = Math.max(...sortedData.map(item => item.incorrectCount));

  return (
    <Card className="mb-4 bg-white shadow-sm">
      <CardHeader className="pb-4 border-b border-gray-200">
        <Text variant="h3" className="mb-1">Problematic Vocabs</Text>
        <Text className="text-sm text-gray-600">Vocabs with the most incorrect answers.</Text>
      </CardHeader>
      <CardContent className="p-0">
        <FlatList
          data={sortedData}
          renderItem={({ item }) => <ProblematicVocabItem item={item} maxIncorrect={maxIncorrect} />}
          keyExtractor={(item) => item.vocabId}
          scrollEnabled={false}
          ListFooterComponent={<View className="h-4" />}
        />
      </CardContent>
    </Card>
  );
};
