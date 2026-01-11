import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Card, CardContent, CardHeader, Text } from '@/components/ui';
import type { ProgressOverTime } from '@/types/statistics';

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const getColor = (mastery: number): string => {
  if (mastery >= 8) return '#10b981';
  if (mastery >= 6) return '#3b82f6';
  if (mastery >= 4) return '#f59e0b';
  return '#ef4444';
};

interface ProgressChartProps {
  data: ProgressOverTime[] | undefined;
  isLoading?: boolean;
  error?: Error | null;
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ data, isLoading, error }) => {
  if (isLoading) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Mastery Progress</Text>
          <Text className="text-sm text-gray-600">Average mastery score over time.</Text>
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
          <Text variant="h3" className="mb-1">Mastery Progress</Text>
          <Text className="text-sm text-gray-600">Average mastery score over time.</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center" style={{ height: 200 }}>
            <Text className="text-gray-500">Failed to load progress data</Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Mastery Progress</Text>
          <Text className="text-sm text-gray-600">Average mastery score over time.</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center" style={{ height: 200 }}>
            <Text className="text-gray-500">No data available</Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  const maxMastery = Math.max(...data.map(item => item.averageMastery), 10);
  const minMastery = Math.min(...data.map(item => item.averageMastery), 0);
  const range = maxMastery - minMastery || 1;

  return (
    <Card className="mb-4 bg-white shadow-sm mt-4">
      <CardHeader className="pb-4 border-b border-gray-200">
        <Text variant="h3" className="mb-1">Mastery Progress</Text>
        <Text className="text-sm text-gray-600">Average mastery score over time.</Text>
      </CardHeader>
      <CardContent className="p-4">
        <View style={{ height: 200 }}>
          <View className="flex-row items-end justify-between" style={{ height: 180 }}>
            {data.map((item, index) => {
              const heightPercentage = ((item.averageMastery - minMastery) / range) * 100;
              const barHeight = Math.max((heightPercentage / 100) * 180, 4);
              const color = getColor(item.averageMastery);

              return (
                <View key={index} className="items-center flex-1">
                  <View className="relative w-full items-center" style={{ height: 180 }}>
                    <View
                      className="absolute bottom-0 rounded-t"
                      style={{
                        width: '80%',
                        height: barHeight,
                        backgroundColor: color,
                        minHeight: 4,
                      }}
                    />
                    {index === data.length - 1 && (
                      <View className="absolute" style={{ bottom: barHeight + 4 }}>
                        <View
                          className="rounded-full"
                          style={{
                            width: 8,
                            height: 8,
                            backgroundColor: color,
                            borderWidth: 2,
                            borderColor: '#fff',
                          }}
                        />
                      </View>
                    )}
                  </View>
                  <View className="mt-2">
                    <Text className="text-xs text-gray-600 text-center" numberOfLines={1}>
                      {formatDate(item.date)}
                    </Text>
                    <Text className="text-xs font-semibold text-gray-900 text-center">
                      {item.averageMastery.toFixed(1)}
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
