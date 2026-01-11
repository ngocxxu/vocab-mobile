import React from 'react';
import { Text as RNText, TextProps as RNTextProps, TextStyle } from 'react-native';
import { cn } from '@/lib/utils';

interface TextProps extends RNTextProps {
  variant?: 'default' | 'h1' | 'h2' | 'h3' | 'h4' | 'small' | 'large';
  className?: string;
  style?: TextStyle;
}

const variantStyles: Record<TextProps['variant'], string> = {
  default: 'text-base text-gray-900',
  h1: 'text-3xl font-bold text-gray-900',
  h2: 'text-2xl font-bold text-gray-900',
  h3: 'text-xl font-semibold text-gray-900',
  h4: 'text-lg font-semibold text-gray-900',
  small: 'text-sm text-gray-600',
  large: 'text-lg text-gray-900',
};

export const Text: React.FC<TextProps> = ({
  children,
  variant = 'default',
  className,
  style,
  ...props
}) => {
  return (
    <RNText className={cn(variantStyles[variant], className)} style={style} {...props}>
      {children}
    </RNText>
  );
};
