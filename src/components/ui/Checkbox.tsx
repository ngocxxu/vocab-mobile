import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { cn } from '@/lib/utils';

interface CheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onCheckedChange,
  disabled = false,
  className,
}) => {
  return (
    <TouchableOpacity
      onPress={() => !disabled && onCheckedChange(!checked)}
      disabled={disabled}
      className={cn(
        'w-5 h-5 border-2 rounded items-center justify-center',
        checked ? 'bg-purple-600 border-purple-600' : 'border-gray-300',
        disabled && 'opacity-50',
        className
      )}
    >
      {checked && <Check size={14} color="#fff" />}
    </TouchableOpacity>
  );
};
