import React, { useState } from 'react';
import { View, ScrollView, Alert } from 'react-native'; // Xóa TouchableOpacity thừa
import { Layout } from '@/components/Layout';
import { Button, Text } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { LogOut } from 'lucide-react-native';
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
        onPress: () => {
          logout().catch((error) => {
            Alert.alert('Error', 'Failed to logout. Please try again.');
            console.error('Error logging out:', error);
          });
        },
      },
    ]);
  };

  // Component phụ để render nút Logout (Tránh lặp code)
  const LogoutButtonSection = () => (
    <View className="mt-8 pt-6 border-t border-gray-200 mb-8">
      <Button onPress={handleLogout} variant="outline" className="flex-row items-center justify-center">
        <LogOut size={20} color="#6B7280" />
        <Text className="text-gray-900 ml-2">Logout</Text>
      </Button>
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'account':
        // ✅ Tab Account cần cuộn -> Bọc trong ScrollView
        return (
          <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
            <ProfileSection />
            <LogoutButtonSection />
          </ScrollView>
        );

      case 'subjects':
        // ✅ Tab Subjects đã có DraggableFlatList bên trong -> KHÔNG bọc ScrollView
        // Wrapper View flex-1 là bắt buộc để List bung hết chiều cao
        return (
          <View className="flex-1">
            <SubjectSection />
          </View>
        );

      case 'notifications':
        // ✅ Tab Notifications cần cuộn -> Bọc trong ScrollView
        return (
          <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
            <View className="bg-white rounded-lg p-12 items-center justify-center">
              <Text className="text-lg font-medium text-gray-900 mb-2">Notifications Settings</Text>
              <Text className="text-gray-600 text-center">
                Notification preferences will be available here.
              </Text>
            </View>
            <LogoutButtonSection />
          </ScrollView>
        );

      default:
        return null;
    }
  };

  return (
    <Layout>
      {/* 1. Thay ScrollView tổng thành View flex-1 */}
      <View className="flex-1 bg-gray-50 px-4 pt-6">
        {/* Header giữ cố định ở trên */}
        <View className="mb-6">
          <Text variant="h1" className="mb-2">
            Settings
          </Text>
          <Text className="text-sm text-gray-600">
            Manage your account settings and preferences
          </Text>
        </View>

        {/* 2. SettingsTabs bọc content. Lưu ý component SettingsTabs của bạn 
               cũng không được là ScrollView, nó chỉ nên là View wrapper */}
        <SettingsTabs activeTab={activeTab} onTabChange={setActiveTab}>
          {/* Content sẽ fill phần còn lại của màn hình */}
          <View className="flex-1">
            {renderTabContent()}
          </View>
        </SettingsTabs>
        
        {/* Nút Logout đã được chuyển vào trong từng tab Account/Notification 
            để tránh xung đột layout với tab Subject */}
      </View>
    </Layout>
  );
};