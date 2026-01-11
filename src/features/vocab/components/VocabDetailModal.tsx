import React from 'react';
import { View, ScrollView, Modal, TouchableOpacity } from 'react-native';
import { Card, CardHeader, CardContent, Text, Button } from '@/components/ui';
import { X } from 'lucide-react-native';
import type { TVocab } from '@/types/vocab';

interface VocabDetailModalProps {
  vocab: TVocab | null;
  visible: boolean;
  onClose: () => void;
}

export const VocabDetailModal: React.FC<VocabDetailModalProps> = ({
  vocab,
  visible,
  onClose,
}) => {
  if (!vocab) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 bg-black/50">
        <View className="flex-1 mt-20 bg-white rounded-t-3xl">
          <View className="flex-row items-center justify-between p-4 border-b border-gray-200">
            <Text variant="h3">Vocab Details</Text>
            <TouchableOpacity onPress={onClose} className="p-2">
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <ScrollView className="flex-1 p-4">
            <Card className="mb-4">
              <CardHeader>
                <Text variant="h4">Basic Information</Text>
              </CardHeader>
              <CardContent className="space-y-3">
                <View>
                  <Text className="text-sm font-medium text-gray-500 mb-1">Text Source</Text>
                  <Text className="text-base text-gray-900">{vocab.textSource}</Text>
                </View>
                <View>
                  <Text className="text-sm font-medium text-gray-500 mb-1">Source Language</Text>
                  <Text className="text-base text-gray-900">
                    {vocab.sourceLanguageCode.toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text className="text-sm font-medium text-gray-500 mb-1">Target Language</Text>
                  <Text className="text-base text-gray-900">
                    {vocab.targetLanguageCode.toUpperCase()}
                  </Text>
                </View>
              </CardContent>
            </Card>

            {vocab.textTargets.map((target, index) => (
              <Card key={index} className="mb-4">
                <CardHeader>
                  <Text variant="h4">Translation {index + 1}</Text>
                </CardHeader>
                <CardContent className="space-y-3">
                  <View>
                    <Text className="text-sm font-medium text-gray-500 mb-1">Text Target</Text>
                    <Text className="text-base text-gray-900">{target.textTarget}</Text>
                  </View>
                  {target.wordType && (
                    <View>
                      <Text className="text-sm font-medium text-gray-500 mb-1">Word Type</Text>
                      <Text className="text-base text-gray-900">{target.wordType.name}</Text>
                    </View>
                  )}
                  {target.grammar && (
                    <View>
                      <Text className="text-sm font-medium text-gray-500 mb-1">Grammar</Text>
                      <Text className="text-base text-gray-900">{target.grammar}</Text>
                    </View>
                  )}
                  {target.explanationSource && (
                    <View>
                      <Text className="text-sm font-medium text-gray-500 mb-1">
                        Explanation (Source)
                      </Text>
                      <Text className="text-base text-gray-900">
                        {target.explanationSource}
                      </Text>
                    </View>
                  )}
                  {target.explanationTarget && (
                    <View>
                      <Text className="text-sm font-medium text-gray-500 mb-1">
                        Explanation (Target)
                      </Text>
                      <Text className="text-base text-gray-900">
                        {target.explanationTarget}
                      </Text>
                    </View>
                  )}
                  {target.vocabExamples && target.vocabExamples.length > 0 && (
                    <View>
                      <Text className="text-sm font-medium text-gray-500 mb-2">Examples</Text>
                      {target.vocabExamples.map((example, exIndex) => (
                        <View key={exIndex} className="mb-2 p-3 bg-gray-50 rounded-lg">
                          <Text className="text-sm text-gray-700">
                            <Text className="font-semibold">Source:</Text> {example.source}
                          </Text>
                          <Text className="text-sm text-gray-700 mt-1">
                            <Text className="font-semibold">Target:</Text> {example.target}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
                  {target.textTargetSubjects && target.textTargetSubjects.length > 0 && (
                    <View>
                      <Text className="text-sm font-medium text-gray-500 mb-2">Subjects</Text>
                      <View className="flex-row flex-wrap gap-2">
                        {target.textTargetSubjects.map((subjectItem) => (
                          <View
                            key={subjectItem.id}
                            className="px-3 py-1.5 rounded-full bg-blue-100"
                          >
                            <Text className="text-sm font-medium text-blue-800">
                              {subjectItem.subject.name}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  )}
                </CardContent>
              </Card>
            ))}
          </ScrollView>

          <View className="p-4 border-t border-gray-200">
            <Button onPress={onClose} className="w-full">
              Close
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
};
