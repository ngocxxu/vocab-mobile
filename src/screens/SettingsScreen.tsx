import React from 'react';
import { Layout } from '@/components/Layout';
import { Button, Text } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { LogOut } from 'lucide-react-native';
import { View, TouchableOpacity } from 'react-native';

export const SettingsScreen: React.FC = () => {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <Layout>
      <View className="flex-1 bg-gray-50 px-4 py-6">
        <Text variant="h1" className="mb-6">
          Settings
        </Text>
        <View className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <Text className="text-gray-600 mb-4">
            Settings content will be implemented here.
          </Text>
        </View>
        <Button onPress={handleLogout} variant="outline" className="flex-row items-center justify-center gap-2">
          <LogOut size={20} color="#6B7280" />
          <Text className="text-gray-900">Logout</Text>
        </Button>
      </View>
    </Layout>
  );
};
