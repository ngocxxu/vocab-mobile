import React from 'react';
import { View, Modal, TouchableOpacity } from 'react-native';
import { X } from 'lucide-react-native';
import { Card, CardHeader, CardContent, Text } from '@/components/ui';
import { SubjectForm } from './SubjectForm';
import { useUpdateSubject } from '@/features/vocab/hooks/useSubject';
import type { TSubject, TCreateSubject } from '@/types/subject';

interface EditSubjectModalProps {
  visible: boolean;
  onClose: () => void;
  subject: TSubject | null;
  onSuccess?: () => void;
}

export const EditSubjectModal: React.FC<EditSubjectModalProps> = ({ visible, onClose, subject, onSuccess }) => {
  const updateMutation = useUpdateSubject();

  const handleSubmit = async (data: TCreateSubject) => {
    if (!subject) return;

    try {
      await updateMutation.mutateAsync({
        id: subject.id,
        data: { name: data.name, order: subject.order },
      });
      onSuccess?.();
      onClose();
    } catch (error) {
      console.error('Error updating subject:', error);
      throw error;
    }
  };

  const handleClose = () => {
    if (!updateMutation.isPending) {
      onClose();
    }
  };

  if (!subject) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={handleClose}>
      <View className="flex-1 bg-black/50 justify-end">
        <Card className="bg-white rounded-t-3xl">
          <CardHeader className="flex-row items-center justify-between pb-4 border-b border-gray-200">
            <Text variant="h3">Edit Subject</Text>
            <TouchableOpacity onPress={handleClose} disabled={updateMutation.isPending}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </CardHeader>
          <CardContent className="p-4">
            <SubjectForm
              subject={subject}
              onSubmit={handleSubmit}
              onCancel={handleClose}
              isLoading={updateMutation.isPending}
            />
          </CardContent>
        </Card>
      </View>
    </Modal>
  );
};
