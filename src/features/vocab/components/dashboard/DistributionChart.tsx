import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Card, CardContent, CardHeader, Text } from '@/components/ui';
import type { MasteryDistribution } from '@/types/statistics';

const getColor = (scoreRange: string): string => {
  const range = scoreRange.split('-');
  const min = Number.parseInt(range[0] || '0', 10);

  if (min >= 9) return '#10b981';
  if (min >= 7) return '#3b82f6';
  if (min >= 5) return '#f59e0b';
  if (min >= 3) return '#f97316';
  return '#ef4444';
};

interface DistributionChartProps {
  data: MasteryDistribution[] | undefined;
  isLoading?: boolean;
  error?: Error | null;
}

export const DistributionChart: React.FC<DistributionChartProps> = ({ data, isLoading, error }) => {
  if (isLoading) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Mastery Distribution</Text>
          <Text className="text-sm text-gray-600">Distribution of mastery scores across all vocabs.</Text>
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
          <Text variant="h3" className="mb-1">Mastery Distribution</Text>
          <Text className="text-sm text-gray-600">Distribution of mastery scores across all vocabs.</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center" style={{ height: 200 }}>
            <Text className="text-gray-500">Failed to load distribution data</Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Mastery Distribution</Text>
          <Text className="text-sm text-gray-600">Distribution of mastery scores across all vocabs.</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center" style={{ height: 200 }}>
            <Text className="text-gray-500">No data available</Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  const total = data.reduce((sum, item) => sum + item.count, 0);
  const scoreOrder = ['0', '1-2', '3-4', '5-6', '7-8', '9-10'];
  const sortedData = [...data].sort((a, b) => {
    const indexA = scoreOrder.indexOf(a.scoreRange);
    const indexB = scoreOrder.indexOf(b.scoreRange);
    if (indexA === -1 && indexB === -1) return 0;
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });

  const maxCount = Math.max(...sortedData.map(item => item.count), 1);

  return (
    <Card className="mb-4 bg-white shadow-sm">
      <CardHeader className="pb-4 border-b border-gray-200">
        <Text variant="h3" className="mb-1">Mastery Distribution</Text>
        <Text className="text-sm text-gray-600">Distribution of mastery scores across all vocabs.</Text>
      </CardHeader>
      <CardContent className="p-4">
        <View style={{ height: 250 }}>
          <View className="flex-row items-end justify-between" style={{ height: 250 }}>
            {sortedData.map((item) => {
              const heightPercentage = (item.count / maxCount) * 100;
              const barHeight = Math.max((heightPercentage / 100) * 200, 4);
              const color = getColor(item.scoreRange);
              const percentage = total > 0 ? ((item.count / total) * 100).toFixed(1) : '0';

              return (
                <View key={item.scoreRange} className="items-center flex-1">
                  <View className="relative w-full items-center" style={{ height: 250 }}>
                    <View
                      className="absolute bottom-0 rounded-t"
                      style={{
                        width: '80%',
                        height: barHeight,
                        backgroundColor: color,
                        minHeight: 4,
                      }}
                    />
                  </View>
                  <View className="mt-2 items-center">
                    <Text className="text-xs font-semibold text-gray-900 text-center">
                      {item.count}
                    </Text>
                    <Text className="text-xs text-gray-600 text-center">
                      {percentage}%
                    </Text>
                    <Text className="text-xs text-gray-500 text-center mt-1" numberOfLines={1}>
                      {item.scoreRange}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </CardContent>
    </Card>
  );
};
