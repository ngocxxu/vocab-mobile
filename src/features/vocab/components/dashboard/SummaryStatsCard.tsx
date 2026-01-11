import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { BookOpen, CheckCircle, XCircle, TrendingUp } from 'lucide-react-native';
import { Card, CardContent, Text } from '@/components/ui';
import { cn } from '@/lib/utils';
import type { MasterySummary } from '@/types/statistics';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  iconColor: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon, iconColor }) => (
  <Card className="mb-3 bg-white shadow-sm">
    <CardContent className="p-4">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View
            className={cn('h-12 w-12 items-center justify-center rounded-2xl mr-3', iconColor)}
            style={{ backgroundColor: iconColor }}
          >
            {icon}
          </View>
          <View className="flex-1">
            <Text className="text-xs font-semibold text-gray-500 uppercase mb-1">{title}</Text>
            <Text className="text-2xl font-bold text-gray-900">{value}</Text>
          </View>
        </View>
      </View>
    </CardContent>
  </Card>
);

const DonutChart: React.FC<{ correct: number; incorrect: number }> = ({ correct, incorrect }) => {
  const total = correct + incorrect;
  const correctPercentage = total > 0 ? ((correct / total) * 100).toFixed(1) : '0';
  const incorrectPercentage = total > 0 ? ((incorrect / total) * 100).toFixed(1) : '0';

  return (
    <View className="items-center">
      <View className="h-24 w-24 items-center justify-center mb-3">
        <View className="absolute h-24 w-24 rounded-full border-4 border-gray-200" />
        <View className="absolute h-20 w-20 rounded-full bg-white items-center justify-center">
          <Text className="text-xl font-bold text-gray-900">{correctPercentage}%</Text>
          <Text className="text-xs text-gray-500">Correct</Text>
        </View>
      </View>
      <View className="items-center">
        <View className="flex-row items-center mb-2">
          <View className="h-3 w-3 rounded-full bg-emerald-500 mr-2" />
          <Text className="text-sm text-gray-700">Correct: {correctPercentage}%</Text>
        </View>
        <View className="flex-row items-center">
          <View className="h-3 w-3 rounded-full bg-red-500 mr-2" />
          <Text className="text-sm text-gray-700">Incorrect: {incorrectPercentage}%</Text>
        </View>
      </View>
    </View>
  );
};

const MasteryProgress: React.FC<{ mastery: number }> = ({ mastery }) => {
  const percentage = (mastery / 10) * 100;
  
  const getColor = () => {
    if (mastery >= 8) return '#10b981';
    if (mastery >= 6) return '#3b82f6';
    if (mastery >= 4) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <View className="items-center">
      <View className="h-24 w-24 items-center justify-center mb-3">
        <View className="absolute h-24 w-24 rounded-full border-4 border-gray-200" />
        <View className="absolute h-20 w-20 rounded-full bg-white items-center justify-center">
          <Text className="text-xl font-bold text-gray-900">{mastery.toFixed(1)}</Text>
          <Text className="text-xs text-gray-500">/ 10</Text>
        </View>
      </View>
      <View className="w-full h-2 bg-gray-200 rounded-full mb-2">
        <View
          className="h-2 rounded-full"
          style={{
            width: `${percentage}%`,
            backgroundColor: getColor(),
          }}
        />
      </View>
      <Text className="text-sm font-medium text-gray-700">Average Mastery</Text>
    </View>
  );
};

interface SummaryStatsCardProps {
  data: MasterySummary | undefined;
  isLoading?: boolean;
}

export const SummaryStatsCard: React.FC<SummaryStatsCardProps> = ({ data, isLoading }) => {
  if (isLoading) {
    return (
      <View className="p-4">
        <ActivityIndicator size="large" color="#9333EA" />
      </View>
    );
  }

  if (!data) {
    return (
      <Card className="p-4">
        <Text className="text-gray-600 text-center">No statistics available</Text>
      </Card>
    );
  }

  const metrics = [
    {
      title: 'Total Vocabs',
      value: data.totalVocabs,
      icon: <BookOpen size={24} color="#fff" />,
      iconColor: '#6366f1',
    },
    {
      title: 'Total Correct',
      value: data.totalCorrect,
      icon: <CheckCircle size={24} color="#fff" />,
      iconColor: '#10b981',
    },
    {
      title: 'Total Incorrect',
      value: data.totalIncorrect,
      icon: <XCircle size={24} color="#fff" />,
      iconColor: '#ef4444',
    },
    {
      title: 'Average Mastery',
      value: data.averageMastery.toFixed(1),
      icon: <TrendingUp size={24} color="#fff" />,
      iconColor: '#f59e0b',
    },
  ];

  return (
    <View>
      <View className="mb-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </View>

      <View className="flex-row" style={{ gap: 16 }}>
        <Card className="flex-1 bg-white shadow-sm">
          <CardContent className="p-4">
            <Text className="mb-4 text-base font-semibold text-gray-900">Answer Distribution</Text>
            <DonutChart correct={data.totalCorrect} incorrect={data.totalIncorrect} />
          </CardContent>
        </Card>

        <Card className="flex-1 bg-white shadow-sm">
          <CardContent className="p-4">
            <Text className="mb-4 text-base font-semibold text-gray-900">Mastery Progress</Text>
            <MasteryProgress mastery={data.averageMastery} />
          </CardContent>
        </Card>
      </View>
    </View>
  );
};
