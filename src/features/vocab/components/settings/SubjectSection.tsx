import React, { useState, useMemo, useEffect, useCallback } from 'react';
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

  // Sort subjects by order
  const sortedSubjects = useMemo(() => {
    return [...subjects].sort((a, b) => a.order - b.order);
  }, [subjects]);

  // Sync local state with server state
  useEffect(() => {
    if (sortedSubjects.length > 0) {
      const isDataChanged = JSON.stringify(sortedSubjects) !== JSON.stringify(localSubjects);
      
      if (isDataChanged) {
        setLocalSubjects(sortedSubjects);
      }
    } else if (subjects.length === 0 && localSubjects.length > 0) {
       setLocalSubjects([]);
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
          onPress: () => {
            deleteMutation.mutateAsync(id).catch((error) => {
              Alert.alert('Error', 'Failed to delete subject. Please try again.');
              console.error('Error deleting subject:', error);
            });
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
    // Optimistic update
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
      refetch(); // Revert on error
    }
  };

  const handleCreateSuccess = () => refetch();
  const handleEditSuccess = () => {
    setEditingSubject(null);
    refetch();
  };

  const renderHeader = useCallback(() => (
    <View className="flex-row items-center justify-between mb-4 pt-2">
      <View>
        <Text variant="h3" className="mb-1">Subjects</Text>
        <Text className="text-sm text-gray-600">Manage your subjects</Text>
      </View>
      <Button onPress={() => setIsCreateModalVisible(true)}>
        <View className="flex-row items-center gap-2">
          <Plus size={20} color="#fff" />
          <Text className="text-white">Add Subject</Text>
        </View>
      </Button>
    </View>
  ), []);

  const renderEmptyComponent = useCallback(() => (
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
  ), []);

  // Loading State
  if (isLoading) {
    return (
      <View className="flex-1 p-4 justify-center">
        <ActivityIndicator size="large" color="#9333EA" />
        <Text className="text-center text-gray-600 mt-4">Loading subjects...</Text>
      </View>
    );
  }

  // Error State
  if (error) {
    return (
      <View className="flex-1 p-4 justify-center">
        <Text className="text-red-600 text-center mb-4">Failed to load subjects</Text>
        <Button onPress={() => refetch()} variant="outline">
          <Text>Retry</Text>
        </Button>
      </View>
    );
  }

  return (
    // ADD: flex-1 to ensure the parent View takes up the full height
    <View className="flex-1"> 
      <DraggableFlatList
        data={localSubjects}
        onDragEnd={handleDragEnd}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyComponent}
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
        contentContainerStyle={{ paddingBottom: 40, paddingHorizontal: 4 }} 
        // Activation distance to avoid drag mistakes when lightly touching
        activationDistance={20} 
      />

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