import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { cn } from '@/lib/utils';

type ButtonVariant = 'default' | 'outline' | 'ghost' | 'destructive';

interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  style?: ViewStyle;
  textClassName?: string;
}

const variantStyles: Record<ButtonVariant, { container: string; text: string }> = {
  default: {
    container: 'bg-purple-600 active:bg-purple-700',
    text: 'text-white',
  },
  outline: {
    container: 'border border-gray-300 bg-transparent active:bg-gray-50',
    text: 'text-gray-900',
  },
  ghost: {
    container: 'bg-transparent active:bg-gray-100',
    text: 'text-gray-900',
  },
  destructive: {
    container: 'bg-red-600 active:bg-red-700',
    text: 'text-white',
  },
};

export const Button: React.FC<ButtonProps> = ({
  children,
  onPress,
  variant = 'default',
  disabled = false,
  loading = false,
  className,
  style,
  textClassName,
}) => {
  const isDisabled = disabled || loading;
  const styles = variantStyles[variant];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      className={cn(
        'px-4 py-3 rounded-lg items-center justify-center flex-row',
        styles.container,
        isDisabled && 'opacity-50',
        className
      )}
      style={style}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' || variant === 'ghost' ? '#000' : '#fff'}
        />
      ) : (
        <Text className={cn('font-semibold text-base', styles.text, textClassName)}>
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
};
