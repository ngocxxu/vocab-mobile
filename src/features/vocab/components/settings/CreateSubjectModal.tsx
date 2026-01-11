import React from 'react';
import { View, Modal, TouchableOpacity } from 'react-native';
import { X } from 'lucide-react-native';
import { Card, CardHeader, CardContent, Text } from '@/components/ui';
import { SubjectForm } from './SubjectForm';
import { useCreateSubject } from '@/features/vocab/hooks/useSubject';
import type { TCreateSubject } from '@/types/subject';

interface CreateSubjectModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const CreateSubjectModal: React.FC<CreateSubjectModalProps> = ({ visible, onClose, onSuccess }) => {
  const createMutation = useCreateSubject();

  const handleSubmit = async (data: TCreateSubject) => {
    try {
      await createMutation.mutateAsync(data);
      onSuccess?.();
      onClose();
    } catch (error) {
      console.error('Error creating subject:', error);
      throw error;
    }
  };

  const handleClose = () => {
    if (!createMutation.isPending) {
      onClose();
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={handleClose}>
      <View className="flex-1 bg-black/50 justify-end">
        <Card className="bg-white rounded-t-3xl">
          <CardHeader className="flex-row items-center justify-between pb-4 border-b border-gray-200">
            <Text variant="h3">Create New Subject</Text>
            <TouchableOpacity onPress={handleClose} disabled={createMutation.isPending}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </CardHeader>
          <CardContent className="p-4">
            <SubjectForm
              onSubmit={handleSubmit}
              onCancel={handleClose}
              isLoading={createMutation.isPending}
            />
          </CardContent>
        </Card>
      </View>
    </Modal>
  );
};
