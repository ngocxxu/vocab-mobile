import React from 'react';
import { Layout } from '@/components/Layout';
import { Text } from '@/components/ui';
import { View, ScrollView } from 'react-native';
import { useStatisticsSummary } from '@/features/vocab/hooks/useStatistics';
import { SummaryStatsCard } from '@/features/vocab/components/dashboard/SummaryStatsCard';

export const DashboardScreen: React.FC = () => {
  const { data: summaryData, isLoading: isSummaryLoading, error: summaryError } = useStatisticsSummary();

  return (
    <Layout>
      <ScrollView className="flex-1 bg-gray-50">
        <View className="px-4 py-6">
          <View className="mb-6">
            <Text variant="h1" className="mb-2">
              Statistics Dashboard
            </Text>
            <Text className="text-sm text-gray-600">
              View your vocabulary learning statistics and track your progress over time.
            </Text>
          </View>

          {summaryError ? (
            <View className="bg-white rounded-lg p-4 shadow-sm mb-4">
              <Text className="text-red-600 text-center">
                Failed to load statistics. Please try again later.
              </Text>
            </View>
          ) : (
            <SummaryStatsCard data={summaryData} isLoading={isSummaryLoading} />
          )}
        </View>
      </ScrollView>
    </Layout>
  );
};
