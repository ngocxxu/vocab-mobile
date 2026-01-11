import { cn } from '@/lib/utils';
import { DashboardScreen } from '@/screens/DashboardScreen';
import { LibraryScreen } from '@/screens/LibraryScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { VocabTrainerScreen } from '@/screens/VocabTrainerScreen';
import { BottomTabBarProps, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GraduationCap, LayoutDashboard, Library, Settings, LucideIcon } from 'lucide-react-native';
import React, { useMemo } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type BottomTabParamList = {
  Dashboard: undefined;
  Library: undefined;
  VocabTrainer: undefined;
  Settings: undefined;
};

type TabConfig = {
  label: string;
  icon: LucideIcon;
};

const TAB_CONFIG: Record<keyof BottomTabParamList, TabConfig> = {
  Dashboard: { label: 'Dashboard', icon: LayoutDashboard },
  Library: { label: 'Library', icon: Library },
  VocabTrainer: { label: 'Vocab Trainer', icon: GraduationCap },
  Settings: { label: 'Settings', icon: Settings },
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const insets = useSafeAreaInsets();

  const containerStyle = useMemo(() => ({
    paddingBottom: Math.max(insets.bottom, 12),
    height: 60 + Math.max(insets.bottom, 0), // Fix height to ensure UI stability
  }), [insets.bottom]);

  return (
    <View 
      className="flex-row bg-white pt-3 border-t border-gray-100"
      style={[styles.shadow, containerStyle]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const routeName = route.name as keyof BottomTabParamList;
        const config = TAB_CONFIG[routeName];

        // Fallback if config is not found (safe)
        if (!config) return null;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(routeName);
          }
        };

        const onLongPress = () => {
          navigation.emit({ type: 'tabLongPress', target: route.key });
        };

        const IconComponent = config.icon;
        const activeColor = '#9333EA'; // purple-600
        const inactiveColor = '#9CA3AF'; // gray-400

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            onLongPress={onLongPress}
            className="flex-1 items-center justify-between" 
            activeOpacity={0.7}
          >
            {/* Icon & Text Group */}
            <View className="items-center">
              <IconComponent 
                size={24} 
                color={isFocused ? activeColor : inactiveColor} 
                strokeWidth={isFocused ? 2.5 : 2} 
              />
              <Text
                className={cn(
                  'text-[10px] font-medium mt-1', 
                  isFocused ? 'text-purple-600' : 'text-gray-400'
                )}
              >
                {config.label}
              </Text>
            </View>

            {isFocused && (
               <View className="h-1 w-12 bg-purple-600 rounded-full mt-1" />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Library" component={LibraryScreen} />
      <Tab.Screen name="VocabTrainer" component={VocabTrainerScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

// Extract Shadow to StyleSheet for performance optimization and cross-platform standardization
const styles = StyleSheet.create({
  shadow: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
      },
      android: {
        elevation: 10,
        backgroundColor: 'white',
      },
    }),
  },
});