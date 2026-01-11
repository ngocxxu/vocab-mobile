import type { VocabQueryParams } from '@/types/vocab';

export const buildQueryString = (params: Record<string, unknown>): string => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        value.forEach((item) => searchParams.append(key, String(item)));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });

  return searchParams.toString();
};

export const API_ENDPOINTS = {
  auth: {
    signin: '/auth/signin',
    signup: '/auth/signup',
    refresh: '/auth/refresh',
    signout: '/auth/signout',
    resetPassword: '/auth/reset-password',
    verify: '/auth/verify',
    oauthSync: '/auth/oauth/sync',
  },
  vocabs: '/vocabs',
  statistics: {
    summary: '/vocabs/statistics/summary',
    bySubject: '/vocabs/statistics/by-subject',
    progress: '/vocabs/statistics/progress',
    problematic: '/vocabs/statistics/problematic',
    distribution: '/vocabs/statistics/distribution',
  },
  languageFolders: '/language-folders',
  subjects: '/subjects',
} as const;
