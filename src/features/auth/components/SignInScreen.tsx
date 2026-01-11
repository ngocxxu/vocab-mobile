import React, { useState } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Input, Card, CardHeader, CardContent, Text } from '@/components/ui';
import { OAuthButton } from './OAuthButton';
import { useAuth } from '../hooks/useAuth';
import type { RootStackParamList } from '@/navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const SignInScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signin, isSigningIn } = useAuth();

  const handleSubmit = async () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setError('');
    try {
      await signin({ email, password });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to sign in';
      setError(message);
      Alert.alert('Error', message);
    }
  };

  const handleOAuthError = (error: Error) => {
    Alert.alert('OAuth Error', error.message);
  };

  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-purple-50 to-blue-50">
      <View className="flex-1 items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader className="space-y-1 px-4 pt-6 sm:px-6 sm:pt-6">
            <View className="mb-4 items-center justify-center">
              <View className="h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-blue-600">
                <Text className="text-xl font-bold text-white">V</Text>
              </View>
            </View>
            <Text variant="h2" className="text-center">
              Welcome back
            </Text>
            <Text className="text-center text-sm text-gray-600">
              Sign in to your account to continue
            </Text>
          </CardHeader>
          <CardContent className="px-4 pb-6 sm:px-6 sm:pb-6">
            {error && (
              <View className="mb-4 rounded-lg bg-red-50 p-3">
                <Text className="text-sm text-red-600">{error}</Text>
              </View>
            )}

            <View className="space-y-4">
              <Input
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />

              <Input
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
              />

              <Button
                onPress={handleSubmit}
                loading={isSigningIn}
                disabled={isSigningIn}
                className="w-full"
              >
                Sign In
              </Button>

              <View className="relative py-4">
                <View className="absolute inset-0 flex-row items-center">
                  <View className="flex-1 border-t border-gray-300" />
                </View>
                <View className="relative items-center">
                  <View className="bg-white px-2">
                    <Text className="text-xs uppercase text-gray-500">Or continue with</Text>
                  </View>
                </View>
              </View>

              <OAuthButton provider="google" onError={handleOAuthError} />

              <View className="items-center">
                <Text className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <Text
                    className="font-medium text-purple-600"
                    onPress={() => navigation.navigate('SignUp')}
                  >
                    Sign up
                  </Text>
                </Text>
              </View>
            </View>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  );
};
