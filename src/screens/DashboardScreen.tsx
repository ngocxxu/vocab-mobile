import React from 'react';
import { Layout } from '@/components/Layout';
import { Text } from '@/components/ui';
import { View, ScrollView } from 'react-native';
import {
  useStatisticsSummary,
  useStatisticsProgress,
  useStatisticsBySubject,
  useStatisticsDistribution,
  useStatisticsProblematic,
} from '@/features/vocab/hooks/useStatistics';
import { SummaryStatsCard } from '@/features/vocab/components/dashboard/SummaryStatsCard';
import { ProgressChart } from '@/features/vocab/components/dashboard/ProgressChart';
import { SubjectMasteryChart } from '@/features/vocab/components/dashboard/SubjectMasteryChart';
import { DistributionChart } from '@/features/vocab/components/dashboard/DistributionChart';
import { ProblematicVocabsTable } from '@/features/vocab/components/dashboard/ProblematicVocabsTable';

export const DashboardScreen: React.FC = () => {
  const { data: summaryData, isLoading: isSummaryLoading } = useStatisticsSummary();
  const { data: progressData, isLoading: isProgressLoading, error: progressError } = useStatisticsProgress();
  const { data: bySubjectData, isLoading: isBySubjectLoading, error: bySubjectError } = useStatisticsBySubject();
  const { data: distributionData, isLoading: isDistributionLoading, error: distributionError } =
    useStatisticsDistribution();
  const { data: problematicData, isLoading: isProblematicLoading, error: problematicError } =
    useStatisticsProblematic();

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

          <SummaryStatsCard data={summaryData} isLoading={isSummaryLoading} />

          <ProgressChart data={progressData} isLoading={isProgressLoading} error={progressError} />

          <SubjectMasteryChart data={bySubjectData} isLoading={isBySubjectLoading} error={bySubjectError} />

          <DistributionChart data={distributionData} isLoading={isDistributionLoading} error={distributionError} />

          <ProblematicVocabsTable
            data={problematicData}
            isLoading={isProblematicLoading}
            error={problematicError}
          />
        </View>
      </ScrollView>
    </Layout>
  );
};
