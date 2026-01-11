import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { SignInScreen, SignUpScreen } from '@/features/auth/components';
import { AddEditVocabScreen } from '@/screens/AddEditVocabScreen';
import { FolderScreen } from '@/screens/FolderScreen';
import { VocabListScreen } from '@/screens/VocabListScreen';
import { BottomTabNavigator } from './BottomTabNavigator';
import { View, ActivityIndicator } from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  MainTabs: undefined;
  AddEditVocab: { vocabId?: string };
  FolderScreen: undefined;
  VocabList: {
    languageFolderId?: string;
    sourceLanguageCode?: string;
    targetLanguageCode?: string;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'MainTabs' }],
        });
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: 'SignIn' }],
        });
      }
    }
  }, [isAuthenticated, isLoading, navigation]);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <ActivityIndicator size="large" color="#9333EA" />
      </View>
    );
  }

  return (
    <Stack.Navigator
      initialRouteName={isAuthenticated ? 'MainTabs' : 'SignIn'}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
      <Stack.Screen
        name="AddEditVocab"
        component={AddEditVocabScreen}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen name="FolderScreen" component={FolderScreen} />
      <Stack.Screen name="VocabList" component={VocabListScreen} />
    </Stack.Navigator>
  );
};