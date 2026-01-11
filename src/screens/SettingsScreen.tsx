import React, { useState } from 'react';
import { Layout } from '@/components/Layout';
import { Button, Text } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { LogOut } from 'lucide-react-native';
import { View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SettingsTabs } from '@/features/vocab/components/settings/SettingsTabs';
import { ProfileSection } from '@/features/vocab/components/settings/ProfileSection';
import { SubjectSection } from '@/features/vocab/components/settings/SubjectSection';
import type { TSettingsTab } from '@/types/settings';

export const SettingsScreen: React.FC = () => {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState<TSettingsTab>('account');

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await logout();
          } catch (error) {
            console.error('Logout error:', error);
            Alert.alert('Error', 'Failed to logout. Please try again.');
          }
        },
      },
    ]);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'account':
        return <ProfileSection />;
      case 'subjects':
        return <SubjectSection />;
      case 'notifications':
        return (
          <View className="bg-white rounded-lg p-12 items-center justify-center">
            <Text className="text-lg font-medium text-gray-900 mb-2">Notifications Settings</Text>
            <Text className="text-gray-600 text-center">
              Notification preferences will be available here.
            </Text>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <Layout>
      <ScrollView className="flex-1 bg-gray-50">
        <View className="px-4 py-6">
          <View className="mb-6">
            <Text variant="h1" className="mb-2">
              Settings
            </Text>
            <Text className="text-sm text-gray-600">
              Manage your account settings and preferences
            </Text>
          </View>

          <SettingsTabs activeTab={activeTab} onTabChange={setActiveTab}>
            {renderTabContent()}
          </SettingsTabs>

          <View className="mt-8 pt-6 border-t border-gray-200">
            <Button onPress={handleLogout} variant="outline" className="flex-row items-center justify-center">
              <LogOut size={20} color="#6B7280" />
              <Text className="text-gray-900 ml-2">Logout</Text>
            </Button>
          </View>
        </View>
      </ScrollView>
    </Layout>
  );
};
