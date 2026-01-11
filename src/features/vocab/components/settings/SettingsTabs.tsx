import { Text } from '@/components/ui';
import { cn } from '@/lib/utils';
import type { TSettingsTab } from '@/types/settings';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

interface SettingsTabsProps {
  activeTab: TSettingsTab;
  onTabChange: (tab: TSettingsTab) => void;
  children: React.ReactNode;
}

const tabs: { id: TSettingsTab; label: string }[] = [
  { id: 'account', label: 'Account' },
  { id: 'subjects', label: 'Subjects' },
  { id: 'notifications', label: 'Notifications' },
];

export const SettingsTabs: React.FC<SettingsTabsProps> = ({ activeTab, onTabChange, children }) => {
  return (
    <View className="flex-1">
      <View className="flex-row mb-6 border-b border-gray-200">
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => onTabChange(tab.id)}
            className={cn(
              'flex-1 items-center justify-center pb-3 border-b-2',
              activeTab === tab.id ? 'border-purple-600' : 'border-transparent'
            )}
          >
            <Text
              className={cn(
                'text-sm font-medium',
                activeTab === tab.id ? 'text-purple-600' : 'text-gray-600'
              )}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View className="flex-1">{children}</View>
    </View>
  );
};
