import React from 'react';
import { View, ActivityIndicator, ScrollView } from 'react-native';
import { Card, CardContent, CardHeader, Text } from '@/components/ui';
import type { MasteryBySubject } from '@/types/statistics';

const getColor = (mastery: number): string => {
  if (mastery >= 8) return '#10b981';
  if (mastery >= 6) return '#3b82f6';
  if (mastery >= 4) return '#f59e0b';
  return '#ef4444';
};

interface SubjectMasteryChartProps {
  data: MasteryBySubject[] | undefined;
  isLoading?: boolean;
  error?: Error | null;
}

export const SubjectMasteryChart: React.FC<SubjectMasteryChartProps> = ({ data, isLoading, error }) => {
  if (isLoading) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Mastery by Subject</Text>
          <Text className="text-sm text-gray-600">Average mastery scores grouped by subject.</Text>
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
          <Text variant="h3" className="mb-1">Mastery by Subject</Text>
          <Text className="text-sm text-gray-600">Average mastery scores grouped by subject.</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center" style={{ height: 200 }}>
            <Text className="text-gray-500">Failed to load subject mastery data</Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Mastery by Subject</Text>
          <Text className="text-sm text-gray-600">Average mastery scores grouped by subject.</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center" style={{ height: 200 }}>
            <Text className="text-gray-500">No data available</Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  const sortedData = [...data].sort((a, b) => b.averageMastery - a.averageMastery);
  const maxMastery = 10;

  return (
    <Card className="mb-4 bg-white shadow-sm">
      <CardHeader className="pb-4 border-b border-gray-200">
        <Text variant="h3" className="mb-1">Mastery by Subject</Text>
        <Text className="text-sm text-gray-600">Average mastery scores grouped by subject.</Text>
      </CardHeader>
      <CardContent className="p-4">
        <ScrollView>
          {sortedData.map((item, index) => {
            const percentage = (item.averageMastery / maxMastery) * 100;
            const color = getColor(item.averageMastery);

            return (
              <View key={item.subjectId} className={index < sortedData.length - 1 ? 'mb-4' : ''}>
                <View className="flex-row items-center justify-between mb-2">
                  <View className="flex-1 mr-2">
                    <Text className="text-sm font-semibold text-gray-900" numberOfLines={1}>
                      {item.subjectName}
                    </Text>
                    <Text className="text-xs text-gray-600">
                      {item.vocabCount} vocabs
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-sm font-bold text-gray-900">
                      {item.averageMastery.toFixed(1)}
                    </Text>
                    <Text className="text-xs text-gray-500">/ 10</Text>
                  </View>
                </View>
                <View className="h-6 bg-gray-200 rounded-full overflow-hidden">
                  <View
                    className="h-full rounded-full"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: color,
                    }}
                  />
                </View>
              </View>
            );
          })}
        </ScrollView>
      </CardContent>
    </Card>
  );
};
