import './global.css';
import React, { useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Linking from 'expo-linking';
import { queryClient } from './src/lib/query';
import { AppNavigator } from './src/navigation/AppNavigator';

const prefix = Linking.createURL('/');

const linking = {
  prefixes: [prefix],
  config: {
    screens: {
      SignIn: 'signin',
      SignUp: 'signup',
      VocabList: 'vocabs',
      AddEditVocab: 'vocabs/:vocabId?',
    },
  },
};

export default function App() {
  useEffect(() => {
    const handleDeepLink = async (url: string) => {
      const { path, queryParams } = Linking.parse(url);
      console.log('Deep link received:', { path, queryParams });
    };

    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });

    Linking.getInitialURL().then((url) => {
      if (url) {
        handleDeepLink(url);
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer linking={linking}>
          <AppNavigator />
        </NavigationContainer>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
