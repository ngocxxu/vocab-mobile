import React from 'react';
import { Button } from '@/components/ui/Button';
import { useSupabaseAuth } from '../hooks/useSupabaseAuth';

interface OAuthButtonProps {
  provider: 'google' | 'apple';
  onError?: (error: Error) => void;
}

export const OAuthButton: React.FC<OAuthButtonProps> = ({ provider, onError }) => {
  const { handleOAuth, isLoading } = useSupabaseAuth();

  const handlePress = async () => {
    try {
      await handleOAuth(provider);
    } catch (error) {
      onError?.(error instanceof Error ? error : new Error('OAuth failed'));
    }
  };

  const getProviderName = () => {
    return provider.charAt(0).toUpperCase() + provider.slice(1);
  };

  return (
    <Button
      variant="outline"
      onPress={handlePress}
      loading={isLoading}
      disabled={isLoading}
    >
      Sign In with {getProviderName()}
    </Button>
  );
};
