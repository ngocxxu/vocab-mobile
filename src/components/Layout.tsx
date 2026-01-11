import React from 'react';
import { View, ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { cn } from '@/lib/utils';

interface LayoutProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
  safeAreaClassName?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  className,
  safeAreaClassName,
  ...props
}) => {
  return (
    <SafeAreaView className={cn('flex-1 bg-gray-50', safeAreaClassName)}>
      <StatusBar style="auto" />
      <View className={cn('flex-1', className)} {...props}>
        {children}
      </View>
    </SafeAreaView>
  );
};
