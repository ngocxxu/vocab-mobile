import React, { useState } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Input, Card, CardHeader, CardContent, Text } from '@/components/ui';
import { OAuthButton } from './OAuthButton';
import { useAuth } from '../hooks/useAuth';
import { UserRole } from '@/constants/auth';
import type { RootStackParamList } from '@/navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const SignUpScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { signup, isSigningUp } = useAuth();

  const handleSubmit = async () => {
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError('Please fill in all required fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setError('');
    try {
      await signup({
        email,
        password,
        firstName,
        lastName,
        phone: phone || '',
        avatar: '',
        role: UserRole.STAFF,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create account';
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
              Create Account
            </Text>
            <Text className="text-center text-sm text-gray-600">
              Sign up to get started with your vocabulary management
            </Text>
          </CardHeader>
          <CardContent className="px-4 pb-6 sm:px-6 sm:pb-6">
            {error && (
              <View className="mb-4 rounded-lg bg-red-50 p-3">
                <Text className="text-sm text-red-600">{error}</Text>
              </View>
            )}

            <View className="space-y-4">
              <View className="flex-row gap-4">
                <View className="flex-1">
                  <Input
                    label="First Name"
                    placeholder="John"
                    value={firstName}
                    onChangeText={setFirstName}
                    autoCapitalize="words"
                  />
                </View>
                <View className="flex-1">
                  <Input
                    label="Last Name"
                    placeholder="Doe"
                    value={lastName}
                    onChangeText={setLastName}
                    autoCapitalize="words"
                  />
                </View>
              </View>

              <Input
                label="Email"
                placeholder="john@example.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />

              <Input
                label="Phone (Optional)"
                placeholder="+1 (555) 123-4567"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />

              <Input
                label="Password"
                placeholder="Create a strong password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
              />

              <Input
                label="Confirm Password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                autoCapitalize="none"
              />

              <Button
                onPress={handleSubmit}
                loading={isSigningUp}
                disabled={isSigningUp}
                className="w-full"
              >
                Create Account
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
                  Already have an account?{' '}
                  <Text
                    className="font-medium text-purple-600"
                    onPress={() => navigation.navigate('SignIn')}
                  >
                    Sign in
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
