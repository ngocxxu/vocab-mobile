import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { Input, Button, Text } from '@/components/ui';
import type { TSubject, TCreateSubject } from '@/types/subject';

interface SubjectFormProps {
  subject?: TSubject | null;
  onSubmit: (data: TCreateSubject) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
}

export const SubjectForm: React.FC<SubjectFormProps> = ({ subject, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({ name: subject?.name || '' });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (subject) {
      setFormData({ name: subject.name });
    } else {
      setFormData({ name: '' });
    }
    setError(null);
  }, [subject]);

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      setError('Subject name is required');
      return;
    }

    try {
      await onSubmit(formData);
      setError(null);
    } catch (err) {
      setError('Failed to save subject. Please try again.');
    }
  };

  return (
    <View className="space-y-4">
      <View>
        <Text className="text-sm font-medium text-gray-700 mb-2">Subject Name</Text>
        <Input
          value={formData.name}
          onChangeText={(text) => {
            setFormData({ name: text });
            if (error) setError(null);
          }}
          placeholder="Enter subject name"
          error={error || undefined}
        />
      </View>
      <View className="flex-row justify-end gap-2 pt-4">
        <Button variant="outline" onPress={onCancel} disabled={isLoading}>
          <Text className="text-gray-700">Cancel</Text>
        </Button>
        <Button onPress={handleSubmit} disabled={isLoading} loading={isLoading}>
          <Text className="text-white">{subject ? 'Update' : 'Create'}</Text>
        </Button>
      </View>
    </View>
  );
};
