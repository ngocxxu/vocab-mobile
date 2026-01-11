import React, { useState, useMemo, useEffect } from 'react';
import { View, ActivityIndicator, Alert } from 'react-native';
import { Plus } from 'lucide-react-native';
import DraggableFlatList, { RenderItemParams, ScaleDecorator } from 'react-native-draggable-flatlist';
import { Card, CardContent, Text, Button } from '@/components/ui';
import { useSubjects, useDeleteSubject, useReorderSubjects } from '@/features/vocab/hooks/useSubject';
import { SubjectItem } from './SubjectItem';
import { CreateSubjectModal } from './CreateSubjectModal';
import { EditSubjectModal } from './EditSubjectModal';
import type { TSubject } from '@/types/subject';

export const SubjectSection: React.FC = () => {
  const { data, isLoading, error, refetch } = useSubjects();
  const deleteMutation = useDeleteSubject();
  const reorderMutation = useReorderSubjects();
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [editingSubject, setEditingSubject] = useState<TSubject | null>(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [localSubjects, setLocalSubjects] = useState<TSubject[]>([]);

  const subjects = data?.items || [];
  const sortedSubjects = useMemo(() => {
    return [...subjects].sort((a, b) => a.order - b.order);
  }, [subjects]);

  useEffect(() => {
    if (sortedSubjects.length > 0) {
      setLocalSubjects(sortedSubjects);
    }
  }, [sortedSubjects]);

  const handleDelete = (id: string) => {
    const subject = subjects.find((s) => s.id === id);
    Alert.alert(
      'Delete Subject',
      `Are you sure you want to delete "${subject?.name}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteMutation.mutateAsync(id);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete subject. Please try again.');
              console.error('Error deleting subject:', error);
            }
          },
        },
      ]
    );
  };

  const handleEdit = (subject: TSubject) => {
    setEditingSubject(subject);
    setIsEditModalVisible(true);
  };

  const handleDragEnd = async ({ data }: { data: TSubject[] }) => {
    setLocalSubjects(data);
    
    const subjectsWithOrder = data.map((subject, index) => ({
      id: subject.id,
      order: index + 1,
    }));

    try {
      await reorderMutation.mutateAsync(subjectsWithOrder);
    } catch (error) {
      Alert.alert('Error', 'Failed to reorder subjects. Please try again.');
      console.error('Error reordering subjects:', error);
      refetch();
    }
  };

  const handleCreateSuccess = () => {
    refetch();
  };

  const handleEditSuccess = () => {
    setEditingSubject(null);
    refetch();
  };

  if (isLoading) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardContent className="p-6">
          <View className="items-center justify-center">
            <ActivityIndicator size="large" color="#9333EA" />
            <Text className="text-gray-600 mt-4">Loading subjects...</Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardContent className="p-6">
          <View className="items-center justify-center">
            <Text className="text-red-600 text-center mb-4">Failed to load subjects</Text>
            <Button onPress={() => refetch()} variant="outline">
              <Text>Retry</Text>
            </Button>
          </View>
        </CardContent>
      </Card>
    );
  }

  return (
    <View>
      <View className="flex-row items-center justify-between mb-4">
        <View>
          <Text variant="h3" className="mb-1">Subjects</Text>
          <Text className="text-sm text-gray-600">Manage your subjects and their order</Text>
        </View>
        <Button onPress={() => setIsCreateModalVisible(true)}>
          <View className="flex-row items-center gap-2">
            <Plus size={20} color="#fff" />
            <Text className="text-white">Add Subject</Text>
          </View>
        </Button>
      </View>

      {localSubjects.length === 0 ? (
        <Card className="mb-4 bg-white shadow-sm">
          <CardContent className="p-12">
            <View className="items-center justify-center">
              <Text className="text-lg font-medium text-gray-900 mb-2">No subjects yet</Text>
              <Text className="text-gray-600 text-center mb-4">
                Create your first subject to get started
              </Text>
              <Button onPress={() => setIsCreateModalVisible(true)}>
                <View className="flex-row items-center gap-2">
                  <Plus size={20} color="#fff" />
                  <Text className="text-white">Add Subject</Text>
                </View>
              </Button>
            </View>
          </CardContent>
        </Card>
      ) : (
        <DraggableFlatList
          data={localSubjects}
          onDragEnd={handleDragEnd}
          keyExtractor={(item) => item.id}
          renderItem={({ item, drag, isActive }: RenderItemParams<TSubject>) => (
            <ScaleDecorator>
              <SubjectItem
                subject={item}
                drag={drag}
                isActive={isActive}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </ScaleDecorator>
          )}
          scrollEnabled={false}
          ListFooterComponent={<View className="h-4" />}
        />
      )}

      <CreateSubjectModal
        visible={isCreateModalVisible}
        onClose={() => setIsCreateModalVisible(false)}
        onSuccess={handleCreateSuccess}
      />

      <EditSubjectModal
        visible={isEditModalVisible}
        onClose={() => {
          setIsEditModalVisible(false);
          setEditingSubject(null);
        }}
        subject={editingSubject}
        onSuccess={handleEditSuccess}
      />
    </View>
  );
};
