import React from 'react';
import { Layout } from '@/components/Layout';
import { Text } from '@/components/ui';
import { View } from 'react-native';

export const DashboardScreen: React.FC = () => {
  return (
    <Layout>
      <View className="flex-1 bg-gray-50 px-4 py-6">
        <Text variant="h1" className="mb-4">
          Dashboard
        </Text>
        <View className="bg-white rounded-lg p-4 shadow-sm">
          <Text className="text-gray-600">
            Dashboard content will be implemented here.
          </Text>
        </View>
      </View>
    </Layout>
  );
};
