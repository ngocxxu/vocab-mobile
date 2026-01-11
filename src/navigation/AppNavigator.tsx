import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { SignInScreen, SignUpScreen } from '@/features/auth/components';
import { VocabListScreen } from '@/screens/VocabListScreen';
import { AddEditVocabScreen } from '@/screens/AddEditVocabScreen';
import { View, ActivityIndicator } from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  VocabList: undefined;
  AddEditVocab: { vocabId?: string };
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
          routes: [{ name: 'VocabList' }],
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
      initialRouteName={isAuthenticated ? 'VocabList' : 'SignIn'}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="VocabList" component={VocabListScreen} />
      <Stack.Screen
        name="AddEditVocab"
        component={AddEditVocabScreen}
        options={{ presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
};