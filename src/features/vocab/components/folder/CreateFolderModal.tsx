import React, { useState } from 'react';
import { View, Modal, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { X } from 'lucide-react-native';
import { Card, CardHeader, CardContent, Text, Button, Input } from '@/components/ui';
import { useCreateLanguageFolder } from '@/features/vocab/hooks/useLanguageFolder';
import type { TCreateLanguageFolder } from '@/types/language-folder';

const PREDEFINED_COLORS = [
  '#3b82f6',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
  '#84cc16',
];

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'vi', name: 'Vietnamese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'es', name: 'Spanish' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
];

interface CreateFolderModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const CreateFolderModal: React.FC<CreateFolderModalProps> = ({ visible, onClose, onSuccess }) => {
  const createMutation = useCreateLanguageFolder();
  const [formData, setFormData] = useState<TCreateLanguageFolder>({
    name: '',
    folderColor: PREDEFINED_COLORS[0],
    sourceLanguageCode: '',
    targetLanguageCode: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof TCreateLanguageFolder, string>>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof TCreateLanguageFolder, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Folder name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Folder name must be at least 2 characters';
    }

    if (!formData.sourceLanguageCode) {
      newErrors.sourceLanguageCode = 'Source language is required';
    }

    if (!formData.targetLanguageCode) {
      newErrors.targetLanguageCode = 'Target language is required';
    }

    if (formData.sourceLanguageCode === formData.targetLanguageCode) {
      newErrors.targetLanguageCode = 'Target language must be different from source language';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      await createMutation.mutateAsync(formData);
      setFormData({
        name: '',
        folderColor: PREDEFINED_COLORS[0],
        sourceLanguageCode: '',
        targetLanguageCode: '',
      });
      setErrors({});
      onSuccess?.();
      onClose();
    } catch (error) {
      Alert.alert('Error', 'Failed to create folder. Please try again.');
      console.error('Error creating folder:', error);
    }
  };

  const handleClose = () => {
    if (!createMutation.isPending) {
      setFormData({
        name: '',
        folderColor: PREDEFINED_COLORS[0],
        sourceLanguageCode: '',
        targetLanguageCode: '',
      });
      setErrors({});
      onClose();
    }
  };

  const availableTargetLanguages = LANGUAGES.filter((lang) => lang.code !== formData.sourceLanguageCode);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={handleClose}>
      <View className="flex-1 bg-black/50 justify-end">
        <Card className="bg-white rounded-t-3xl max-h-[90%]">
          <CardHeader className="flex-row items-center justify-between pb-4 border-b border-gray-200">
            <Text variant="h3">Create Language Folder</Text>
            <TouchableOpacity onPress={handleClose} disabled={createMutation.isPending}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </CardHeader>
          <ScrollView className="flex-1">
            <CardContent className="p-4">
              <View className="space-y-4">
                <Input
                  label="Folder Name"
                  placeholder="Enter folder name"
                  value={formData.name}
                  onChangeText={(text) => {
                    setFormData((prev) => ({ ...prev, name: text }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  error={errors.name}
                />

                <View>
                  <Text className="text-sm font-medium text-gray-700 mb-2">Source Language</Text>
                  <View className="flex-row flex-wrap gap-2">
                    {LANGUAGES.map((lang) => (
                      <TouchableOpacity
                        key={lang.code}
                        onPress={() => {
                          setFormData((prev) => ({ ...prev, sourceLanguageCode: lang.code }));
                          if (errors.sourceLanguageCode) setErrors((prev) => ({ ...prev, sourceLanguageCode: undefined }));
                        }}
                        className={`px-4 py-2 rounded-lg border ${
                          formData.sourceLanguageCode === lang.code
                            ? 'bg-purple-600 border-purple-600'
                            : 'bg-white border-gray-300'
                        }`}
                      >
                        <Text
                          className={formData.sourceLanguageCode === lang.code ? 'text-white font-semibold' : 'text-gray-900'}
                        >
                          {lang.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  {errors.sourceLanguageCode && (
                    <Text className="text-sm text-red-500 mt-1">{errors.sourceLanguageCode}</Text>
                  )}
                </View>

                <View>
                  <Text className="text-sm font-medium text-gray-700 mb-2">Target Language</Text>
                  <View className="flex-row flex-wrap gap-2">
                    {availableTargetLanguages.map((lang) => (
                      <TouchableOpacity
                        key={lang.code}
                        onPress={() => {
                          setFormData((prev) => ({ ...prev, targetLanguageCode: lang.code }));
                          if (errors.targetLanguageCode) setErrors((prev) => ({ ...prev, targetLanguageCode: undefined }));
                        }}
                        className={`px-4 py-2 rounded-lg border ${
                          formData.targetLanguageCode === lang.code
                            ? 'bg-purple-600 border-purple-600'
                            : 'bg-white border-gray-300'
                        }`}
                      >
                        <Text
                          className={formData.targetLanguageCode === lang.code ? 'text-white font-semibold' : 'text-gray-900'}
                        >
                          {lang.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  {errors.targetLanguageCode && (
                    <Text className="text-sm text-red-500 mt-1">{errors.targetLanguageCode}</Text>
                  )}
                </View>

                <View>
                  <Text className="text-sm font-medium text-gray-700 mb-2">Folder Color</Text>
                  <View className="flex-row flex-wrap gap-3">
                    {PREDEFINED_COLORS.map((color) => (
                      <TouchableOpacity
                        key={color}
                        onPress={() => setFormData((prev) => ({ ...prev, folderColor: color }))}
                        className="w-12 h-12 rounded-lg border-2"
                        style={{
                          backgroundColor: color,
                          borderColor: formData.folderColor === color ? '#9333EA' : '#E5E7EB',
                          borderWidth: formData.folderColor === color ? 3 : 2,
                        }}
                      />
                    ))}
                  </View>
                </View>

                <View className="flex-row gap-3 pt-4">
                  <Button variant="outline" onPress={handleClose} disabled={createMutation.isPending} className="flex-1">
                    Cancel
                  </Button>
                  <Button
                    onPress={handleSubmit}
                    disabled={createMutation.isPending}
                    loading={createMutation.isPending}
                    className="flex-1"
                  >
                    Create Folder
                  </Button>
                </View>
              </View>
            </CardContent>
          </ScrollView>
        </Card>
      </View>
    </Modal>
  );
};
