import React, { useEffect } from 'react';
import { View, ScrollView, Modal, TouchableOpacity, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardHeader, CardContent, Text, Button, Input } from '@/components/ui';
import { X, Plus, Trash2 } from 'lucide-react-native';
import { useVocabMutation } from '../hooks/useVocabMutation';
import type { TVocab, TCreateVocab } from '@/types/vocab';

const exampleSchema = z.object({
  source: z.string().min(1, 'Source is required'),
  target: z.string().min(1, 'Target is required'),
});

const textTargetSchema = z.object({
  wordTypeId: z.string().optional(),
  textTarget: z.string().min(1, 'Target text is required'),
  grammar: z.string(),
  explanationSource: z.string(),
  explanationTarget: z.string(),
  subjectIds: z.array(z.string()).min(1, 'At least one subject must be selected'),
  vocabExamples: z.array(exampleSchema).min(0),
});

const formSchema = z.object({
  textSource: z.string().min(1, 'Source text is required'),
  sourceLanguageCode: z.string().min(1, 'Source language is required'),
  targetLanguageCode: z.string().min(1, 'Target language is required'),
  languageFolderId: z.string().min(1, 'Language folder is required'),
  textTargets: z.array(textTargetSchema).min(1, 'At least one text target is required'),
});

type FormData = z.infer<typeof formSchema>;

interface AddEditVocabModalProps {
  visible: boolean;
  onClose: () => void;
  vocab?: TVocab | null;
  languageFolderId?: string;
  sourceLanguageCode?: string;
  targetLanguageCode?: string;
  onSuccess?: () => void;
}

export const AddEditVocabModal: React.FC<AddEditVocabModalProps> = ({
  visible,
  onClose,
  vocab,
  languageFolderId: defaultLanguageFolderId,
  sourceLanguageCode: defaultSourceLanguageCode,
  targetLanguageCode: defaultTargetLanguageCode,
  onSuccess,
}) => {
  const { create, update, isCreating, isUpdating } = useVocabMutation();
  const isEditMode = !!vocab;

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      textSource: '',
      sourceLanguageCode: defaultSourceLanguageCode || '',
      targetLanguageCode: defaultTargetLanguageCode || '',
      languageFolderId: defaultLanguageFolderId || '',
      textTargets: [
        {
          wordTypeId: '',
          textTarget: '',
          grammar: '',
          explanationSource: '',
          explanationTarget: '',
          subjectIds: [],
          vocabExamples: [{ source: '', target: '' }],
        },
      ],
    },
  });

  useEffect(() => {
    if (vocab && visible) {
      reset({
        textSource: vocab.textSource,
        sourceLanguageCode: vocab.sourceLanguageCode,
        targetLanguageCode: vocab.targetLanguageCode,
        languageFolderId: defaultLanguageFolderId || '',
        textTargets: vocab.textTargets.map((target) => ({
          wordTypeId: target.wordType?.id || '',
          textTarget: target.textTarget,
          grammar: target.grammar || '',
          explanationSource: target.explanationSource || '',
          explanationTarget: target.explanationTarget || '',
          subjectIds: target.textTargetSubjects?.map((s) => s.subject.id) || [],
          vocabExamples: target.vocabExamples || [{ source: '', target: '' }],
        })),
      });
    } else if (!vocab && visible) {
      reset({
        textSource: '',
        sourceLanguageCode: defaultSourceLanguageCode || '',
        targetLanguageCode: defaultTargetLanguageCode || '',
        languageFolderId: defaultLanguageFolderId || '',
        textTargets: [
          {
            wordTypeId: '',
            textTarget: '',
            grammar: '',
            explanationSource: '',
            explanationTarget: '',
            subjectIds: [],
            vocabExamples: [{ source: '', target: '' }],
          },
        ],
      });
    }
  }, [vocab, visible, reset, defaultLanguageFolderId, defaultSourceLanguageCode, defaultTargetLanguageCode]);

  const onSubmit = async (data: FormData) => {
    try {
      const submitData: TCreateVocab = {
        ...data,
        textTargets: data.textTargets.map((target) => ({
          wordTypeId: target.wordTypeId || '',
          textTarget: target.textTarget,
          grammar: target.grammar,
          explanationSource: target.explanationSource,
          explanationTarget: target.explanationTarget,
          subjectIds: target.subjectIds,
          vocabExamples: target.vocabExamples,
        })) as TCreateVocab['textTargets'],
      };

      if (isEditMode && vocab) {
        await update({ id: vocab.id, data: submitData });
        Alert.alert('Success', 'Vocabulary updated successfully');
      } else {
        await create(submitData);
        Alert.alert('Success', 'Vocabulary created successfully');
      }

      onSuccess?.();
      onClose();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to save vocabulary';
      Alert.alert('Error', message);
    }
  };

  const textTargets = watch('textTargets');

  const addTextTarget = () => {
    const currentTargets = textTargets || [];
    setValue('textTargets', [
      ...currentTargets,
      {
        wordTypeId: '',
        textTarget: '',
        grammar: '',
        explanationSource: '',
        explanationTarget: '',
        subjectIds: [],
        vocabExamples: [{ source: '', target: '' }],
      },
    ]);
  };

  const removeTextTarget = (index: number) => {
    const currentTargets = textTargets || [];
    if (currentTargets.length > 1) {
      setValue('textTargets', currentTargets.filter((_, i) => i !== index));
    }
  };

  const addExample = (targetIndex: number) => {
    const currentTargets = textTargets || [];
    const updatedTargets = currentTargets.map((target, index) =>
      index === targetIndex
        ? {
            ...target,
            vocabExamples: [...(target.vocabExamples || []), { source: '', target: '' }],
          }
        : target
    );
    setValue('textTargets', updatedTargets);
  };

  const removeExample = (targetIndex: number, exampleIndex: number) => {
    const currentTargets = textTargets || [];
    const updatedTargets = currentTargets.map((target, index) =>
      index === targetIndex
        ? {
            ...target,
            vocabExamples: (target.vocabExamples || []).filter((_, exIndex) => exIndex !== exampleIndex),
          }
        : target
    );
    setValue('textTargets', updatedTargets);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 bg-black/50">
        <View className="flex-1 mt-12 bg-white rounded-t-3xl">
          <View className="flex-row items-center justify-between p-4 border-b border-gray-200">
            <Text variant="h3">{isEditMode ? 'Edit Vocab' : 'Add Vocab'}</Text>
            <TouchableOpacity onPress={onClose} className="p-2">
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <ScrollView className="flex-1 p-4">
            <Controller
              control={control}
              name="textSource"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Text Source *"
                  value={value}
                  onChangeText={onChange}
                  error={errors.textSource?.message}
                  className="mb-4"
                />
              )}
            />

            <Controller
              control={control}
              name="sourceLanguageCode"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Source Language Code *"
                  value={value}
                  onChangeText={onChange}
                  error={errors.sourceLanguageCode?.message}
                  className="mb-4"
                />
              )}
            />

            <Controller
              control={control}
              name="targetLanguageCode"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Target Language Code *"
                  value={value}
                  onChangeText={onChange}
                  error={errors.targetLanguageCode?.message}
                  className="mb-4"
                />
              )}
            />

            {textTargets?.map((target, targetIndex) => (
              <Card key={targetIndex} className="mb-4">
                <CardHeader className="flex-row items-center justify-between">
                  <Text variant="h4">Translation {targetIndex + 1}</Text>
                  {textTargets.length > 1 && (
                    <TouchableOpacity onPress={() => removeTextTarget(targetIndex)}>
                      <Trash2 size={20} color="#EF4444" />
                    </TouchableOpacity>
                  )}
                </CardHeader>
                <CardContent>
                  <Controller
                    control={control}
                    name={`textTargets.${targetIndex}.textTarget`}
                    render={({ field: { onChange, value } }) => (
                      <Input
                        label="Text Target *"
                        value={value}
                        onChangeText={onChange}
                        error={errors.textTargets?.[targetIndex]?.textTarget?.message}
                        className="mb-4"
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name={`textTargets.${targetIndex}.grammar`}
                    render={({ field: { onChange, value } }) => (
                      <Input
                        label="Grammar"
                        value={value || ''}
                        onChangeText={onChange}
                        className="mb-4"
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name={`textTargets.${targetIndex}.explanationSource`}
                    render={({ field: { onChange, value } }) => (
                      <Input
                        label="Explanation (Source)"
                        value={value || ''}
                        onChangeText={onChange}
                        multiline
                        numberOfLines={3}
                        className="mb-4"
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name={`textTargets.${targetIndex}.explanationTarget`}
                    render={({ field: { onChange, value } }) => (
                      <Input
                        label="Explanation (Target)"
                        value={value || ''}
                        onChangeText={onChange}
                        multiline
                        numberOfLines={3}
                        className="mb-4"
                      />
                    )}
                  />

                  <View className="mb-4">
                    <Text className="text-sm font-medium text-gray-700 mb-2">Examples</Text>
                    {target.vocabExamples?.map((example, exIndex) => (
                      <View key={exIndex} className="mb-2 flex-row gap-2">
                        <View className="flex-1">
                          <Controller
                            control={control}
                            name={`textTargets.${targetIndex}.vocabExamples.${exIndex}.source`}
                            render={({ field: { onChange, value } }) => (
                              <Input
                                label="Source"
                                value={value}
                                onChangeText={onChange}
                                placeholder="Example source"
                              />
                            )}
                          />
                        </View>
                        <View className="flex-1">
                          <Controller
                            control={control}
                            name={`textTargets.${targetIndex}.vocabExamples.${exIndex}.target`}
                            render={({ field: { onChange, value } }) => (
                              <Input
                                label="Target"
                                value={value}
                                onChangeText={onChange}
                                placeholder="Example target"
                              />
                            )}
                          />
                        </View>
                        {target.vocabExamples && target.vocabExamples.length > 1 && (
                          <TouchableOpacity
                            onPress={() => removeExample(targetIndex, exIndex)}
                            className="pt-6"
                          >
                            <Trash2 size={18} color="#EF4444" />
                          </TouchableOpacity>
                        )}
                      </View>
                    ))}
                    <Button
                      variant="outline"
                      onPress={() => addExample(targetIndex)}
                      className="mt-2"
                    >
                      <View className="flex-row items-center gap-2">
                        <Plus size={16} color="#6B7280" />
                        <Text>Add Example</Text>
                      </View>
                    </Button>
                  </View>

                  {errors.textTargets?.[targetIndex] && (
                    <Text className="text-sm text-red-500 mb-2">
                      {errors.textTargets[targetIndex]?.message}
                    </Text>
                  )}
                </CardContent>
              </Card>
            ))}

            <Button variant="outline" onPress={addTextTarget} className="mb-4">
              <View className="flex-row items-center gap-2">
                <Plus size={16} color="#6B7280" />
                <Text>Add Translation</Text>
              </View>
            </Button>
          </ScrollView>

          <View className="p-4 border-t border-gray-200 flex-row gap-3">
            <Button variant="outline" onPress={onClose} className="flex-1">
              Cancel
            </Button>
            <Button
              onPress={handleSubmit(onSubmit)}
              loading={isCreating || isUpdating}
              disabled={isCreating || isUpdating}
              className="flex-1"
            >
              {isEditMode ? 'Update' : 'Create'}
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
};
