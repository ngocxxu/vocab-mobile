import React from 'react';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Layout } from '@/components/Layout';
import { AddEditVocabModal } from '@/features/vocab/components/AddEditVocabModal';
import { useVocabList } from '@/features/vocab/hooks/useVocabList';
import type { RootStackParamList } from '@/navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProp = {
  key: string;
  name: 'AddEditVocab';
  params?: { vocabId?: string };
};

export const AddEditVocabScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  const vocabId = route.params?.vocabId;

  const { data: vocabData } = useVocabList();
  const vocab = vocabId ? vocabData?.items.find((v) => v.id === vocabId) : null;

  return (
    <Layout>
      <AddEditVocabModal
        visible={true}
        onClose={() => navigation.goBack()}
        vocab={vocab || null}
        languageFolderId={vocab?.sourceLanguageCode ? undefined : undefined}
        sourceLanguageCode={vocab?.sourceLanguageCode}
        targetLanguageCode={vocab?.targetLanguageCode}
        onSuccess={() => navigation.goBack()}
      />
    </Layout>
  );
};
