import { cn } from '@/lib/utils';
import { DashboardScreen } from '@/screens/DashboardScreen';
import { LibraryScreen } from '@/screens/LibraryScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { VocabTrainerScreen } from '@/screens/VocabTrainerScreen';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GraduationCap, LayoutDashboard, Library, Settings } from 'lucide-react-native';
import React from 'react';
import { Platform, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type BottomTabParamList = {
  Dashboard: undefined;
  Library: undefined;
  VocabTrainer: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const getTabBarIcon = (routeName: string, focused: boolean) => {
  const iconColor = focused ? '#9333EA' : '#9CA3AF';
  const iconSize = 24;

  switch (routeName) {
    case 'Dashboard':
      return <LayoutDashboard size={iconSize} color={iconColor} fill={focused ? iconColor : 'none'} />;
    case 'Library':
      return <Library size={iconSize} color={iconColor} fill={focused ? iconColor : 'none'} />;
    case 'VocabTrainer':
      return <GraduationCap size={iconSize} color={iconColor} fill={focused ? iconColor : 'none'} />;
    case 'Settings':
      return <Settings size={iconSize} color={iconColor} fill={focused ? iconColor : 'none'} />;
    default:
      return null;
  }
};

const getTabBarLabel = (routeName: string) => {
  return routeName === 'VocabTrainer' ? 'Vocab Trainer' : routeName;
};

const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="bg-white"
      style={{
        flexDirection: 'row',
        paddingTop: 8,
        paddingBottom: Math.max(insets.bottom, 8),
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        ...Platform.select({
          ios: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
          },
          android: {
            elevation: 8,
          },
        }),
      }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = getTabBarLabel(route.name);
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name as keyof BottomTabParamList);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            onLongPress={onLongPress}
            className="flex-1 items-center justify-center"
            style={{ paddingVertical: 0 }}
          >
            {getTabBarIcon(route.name, isFocused)}
            <Text
              className={cn('text-xs font-medium mt-1', isFocused ? 'text-purple-600' : 'text-gray-400')}
              style={{ color: isFocused ? '#9333EA' : '#9CA3AF' }}
            >
              {label}
            </Text>
            {isFocused && (
              <View
                className="absolute bottom-5 bg-purple-600"
                style={{
                  height: 2,
                  width: '60%',
                  marginBottom: Platform.OS === 'ios' ? Math.max(insets.bottom - 4, 0) : 0,
                }}
              />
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
      tabBar={(props: BottomTabBarProps) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Library" component={LibraryScreen} />
      <Tab.Screen name="VocabTrainer" component={VocabTrainerScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};
