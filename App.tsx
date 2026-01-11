import './global.css';
import React, { useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as Linking from 'expo-linking';
import { queryClient } from './src/lib/query';
import { AppNavigator } from './src/navigation/AppNavigator';

const prefix = Linking.createURL('/');

const linking = {
  prefixes: [prefix],
  config: {
    screens: {
      SignIn: {
        path: 'signin',
      },
      SignUp: {
        path: 'signup',
      },
      MainTabs: {
        path: '',
        initialRouteName: 'Dashboard',
        screens: {
          Dashboard: {
            path: 'dashboard',
          },
          Library: {
            path: 'library',
          },
          VocabTrainer: {
            path: 'vocab-trainer',
          },
          Settings: {
            path: 'settings',
          },
        },
      },
      AddEditVocab: {
        path: 'vocabs/:vocabId?',
      },
    },
  },
};

export default function App() {
  useEffect(() => {
    const handleDeepLink = async (url: string) => {
      if (!url) return;

      try {
        const { path, queryParams } = Linking.parse(url);
        if (path) {
          console.log('Deep link received:', { path, queryParams });
        }
      } catch (error) {
        console.error('Error parsing deep link:', error);
      }
    };

    const subscription = Linking.addEventListener('url', ({ url }) => {
      if (url) {
        handleDeepLink(url);
      }
    });

    Linking.getInitialURL()
      .then((url) => {
        if (url) {
          handleDeepLink(url);
        }
      })
      .catch((error) => {
        console.error('Error getting initial URL:', error);
      });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer
            linking={linking}
            fallback={null}
          >
            <AppNavigator />
          </NavigationContainer>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
